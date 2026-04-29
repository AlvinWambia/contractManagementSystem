import uuid
import datetime
from fastapi import FastAPI, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from sqlalchemy import text
from fastapi.middleware.cors import CORSMiddleware
from middleware.auth import verify_jwt
from dynamic_db import get_db, fetch_table
from pydantic import BaseModel, EmailStr
from typing import Optional, Literal
from fastapi.responses import StreamingResponse
from io import BytesIO
from reportlab.pdfgen import canvas

app = FastAPI()

origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"], 
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "Backend running 🚀"}

@app.get("/tables/{table_name}")
def get_table(table_name: str, db: Session = Depends(get_db)):
    try:
        data = fetch_table(db, table_name)
        return {"table": table_name, "data": data}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/test-db")
def test_db(db: Session = Depends(get_db)):
    try:
        db.execute(text("SELECT 1"))
        return {"status": "connected", "message": "Database is reachable"}
    except Exception as e:
        return {"status": "error", "message": str(e)}

@app.get("/dashboard-data")
async def dashboard_data(request: Request, user=Depends(verify_jwt)):
    return {
        "message": "Welcome, authenticated user 🎉",
        "user": request.state.user
    }

class OrganizationForm(BaseModel):
    orgStructure: Literal['soleProprietorship', 'partnership', 'ltdCompany']
    companyName: str
    registrationNumber: Optional[str] = None
    officialEmail: EmailStr
    industry: str
    jurisdiction: str
    companyAddress: str
    postalCode: str
    yearOfEstablishment: int
    companyLogo: Optional[str] = None
    companyDescription: Optional[str] = None
    companyWebsite: Optional[str] = None
    defaultLanguage: Optional[str] = "English"
    defaultDateFormat: Optional[str] = "DD/MM/YYYY"
    adminName: Optional[str] = "N/A"

@app.post("/create-organization/")
def create_organization(
    form: OrganizationForm, 
    db: Session = Depends(get_db), 
    user=Depends(verify_jwt)
):
    user_id = user.get("sub")
    if not user_id:
        raise HTTPException(status_code=401, detail="User identification missing from token")

    try:
        org_query = text("""
            INSERT INTO organizations (
                name, registration_number, official_email, industry, 
                year_established, org_structure, jurisdiction, address, 
                postal_code, logo_url, description, website, created_by
            ) VALUES (
                :name, :reg_num, :email, :industry, 
                :year_est, :structure, :jurisdiction, :address, 
                :postal_code, :logo_url, :description, :website, :user_id
            ) RETURNING id
        """)
        
        org_result = db.execute(org_query, {
            "name": form.companyName, "reg_num": form.registrationNumber, "email": form.officialEmail,
            "industry": form.industry, "year_est": form.yearOfEstablishment, "structure": form.orgStructure,
            "jurisdiction": form.jurisdiction, "address": form.companyAddress, "postal_code": form.postalCode,
            "logo_url": form.companyLogo, "description": form.companyDescription, "website": form.companyWebsite,
            "user_id": user_id
        })
        org_id = org_result.fetchone()[0]

        db.execute(text("""
            INSERT INTO organization_members (user_id, organization_id, role)
            VALUES (:user_id, :org_id, 'admin')
            ON CONFLICT (user_id, organization_id) DO NOTHING
        """), {"user_id": user_id, "org_id": org_id})

        db.execute(text("""
            INSERT INTO organization_settings (organization_id, default_language, default_date_format)
            VALUES (:org_id, :lang, :date_fmt)
        """), {"org_id": org_id, "lang": form.defaultLanguage, "date_fmt": form.defaultDateFormat})

        profile_query = text("SELECT full_name FROM profiles WHERE id = :user_id")
        profile_result = db.execute(profile_query, {"user_id": user_id}).fetchone()
        admin_name = profile_result[0] if profile_result else "Unknown Admin"
        
        # Seed Default Permissions for Admin
        default_perms = [
            'contracts:view', 'contracts:create', 'contracts:edit', 'contracts:delete', 'contracts:approve',
            'users:invite', 'users:manage_roles', 'org:settings'
        ]
        for p in default_perms:
            db.execute(text("INSERT INTO organization_role_permissions (organization_id, role, permission) VALUES (:o, 'admin', :p)"), 
                        {"o": org_id, "p": p})

        db.commit()
        return generate_org_pdf(org_id, form, admin_name, user_id)

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

def generate_org_pdf(org_id, form, admin_name, user_id, is_draft=False):
    buffer = BytesIO()
    pdf = canvas.Canvas(buffer)
    title_suffix = "DRAFT" if is_draft else str(org_id)
    pdf.setTitle(f"Organization_Registration_{title_suffix}")
    header = "DRAFT: ORGANIZATION REGISTRATION PREVIEW" if is_draft else "ORGANIZATION REGISTRATION CONFIRMATION"
    pdf.drawString(100, 800, header)
    pdf.line(100, 795, 500, 795)
    y_pos = 770
    data_to_print = [
        ("Organization ID", str(org_id) if not is_draft else "DRAFT_PENDING"),
        ("Company Name", form.companyName), ("Structure", form.orgStructure),
        ("Registration No", form.registrationNumber or "N/A"),
        ("Official Email", form.officialEmail), ("Industry", form.industry),
        ("Jurisdiction", form.jurisdiction), ("Year Established", str(form.yearOfEstablishment)),
        ("Admin Name", admin_name), ("Corporate Role", "Admin"), ("Admin (Creator) ID", user_id)
    ]
    for label, val in data_to_print:
        pdf.drawString(100, y_pos, f"{label}: {val}")
        y_pos -= 20
    pdf.showPage()
    pdf.save()
    buffer.seek(0)
    filename = f"Draft_Organization_Registration.pdf" if is_draft else f"Organization_Registration_{org_id}.pdf"
    return StreamingResponse(buffer, media_type="application/pdf", headers={"Content-Disposition": f"attachment; filename={filename}"})

@app.post("/preview-organization/")
def preview_organization(form: OrganizationForm, db: Session = Depends(get_db), user=Depends(verify_jwt)):
    user_id = user.get("sub")
    if not user_id: raise HTTPException(status_code=401, detail="User identification missing")
    profile_result = db.execute(text("SELECT full_name FROM profiles WHERE id = :user_id"), {"user_id": user_id}).fetchone()
    admin_name = profile_result[0] if profile_result else "Unknown Admin"
    return generate_org_pdf(None, form, admin_name, user_id, is_draft=True)

@app.get("/organization-users")
def get_organization_users(db: Session = Depends(get_db), user=Depends(verify_jwt)):
    user_id = user.get("sub")
    org_result = db.execute(text("SELECT organization_id FROM organization_members WHERE user_id = :user_id"), {"user_id": user_id}).fetchone()
    if not org_result: raise HTTPException(status_code=404, detail="Organization not found")
    org_id = org_result[0]

    users_result = db.execute(text("""
        SELECT p.id, p.full_name, p.email, p.avatar_url, om.role
        FROM organization_members om
        JOIN profiles p ON om.user_id = p.id
        WHERE om.organization_id = :org_id
    """), {"org_id": org_id}).fetchall()

    users_list = []
    for row in users_result:
        users_list.append({"id": str(row[0]), "name": row[1] or "Unknown User", "email": row[2] or "No Email", "avatar": row[3] or "https://github.com/shadcn.png", "role": row[4], "status": "Active"})
    
    return {"organization_id": str(org_id), "users": users_list}

class InviteForm(BaseModel):
    email: EmailStr
    role: Literal['admin', 'manager', 'member', 'legalreviewer', 'client']

@app.post("/invite-user")
def invite_user(form: InviteForm, db: Session = Depends(get_db), user=Depends(verify_jwt)):
    user_id = user.get("sub")
    org_result = db.execute(text("SELECT organization_id FROM organization_members WHERE user_id = :user_id AND role = 'admin'"), {"user_id": user_id}).fetchone()
    if not org_result: raise HTTPException(status_code=403, detail="Not authorized")
    org_id = org_result[0]

    if db.execute(text("SELECT 1 FROM organization_members om JOIN profiles p ON om.user_id = p.id WHERE p.email = :email AND om.organization_id = :org_id"), {"email": form.email, "org_id": org_id}).fetchone():
        raise HTTPException(status_code=400, detail="User is already a member")

    if db.execute(text("SELECT 1 FROM invitations WHERE email = :email AND organization_id = :org_id AND status = 'pending' AND expires_at > NOW()"), {"email": form.email, "org_id": org_id}).fetchone():
        raise HTTPException(status_code=400, detail="Active invitation already exists")

    token = str(uuid.uuid4())
    expires_at = datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(days=7)
    db.execute(text("""
        INSERT INTO invitations (organization_id, email, role, token, status, expires_at)
        VALUES (:org_id, :email, :role, :token, 'pending', :expires_at)
    """), {"org_id": org_id, "email": form.email, "role": form.role, "token": token, "expires_at": expires_at})
    db.commit()
    return {"message": f"Invitation sent to {form.email}", "token": token}

@app.get("/organization-invitations")
def get_organization_invitations(db: Session = Depends(get_db), user=Depends(verify_jwt)):
    user_id = user.get("sub")
    org_result = db.execute(text("SELECT organization_id FROM organization_members WHERE user_id = :user_id"), {"user_id": user_id}).fetchone()
    if not org_result: raise HTTPException(status_code=404, detail="Organization not found")
    
    invites = db.execute(text("""
        SELECT id, email, role, status, created_at, expires_at, token
        FROM invitations WHERE organization_id = :org_id AND status = 'pending'
    """), {"org_id": org_result[0]}).fetchall()

    return {"invitations": [{"id": str(r[0]), "email": r[1], "role": r[2], "status": r[3], "created_at": r[4].isoformat() if r[4] else None, "expires_at": r[5].isoformat() if r[5] else None, "token": r[6]} for r in invites]}

@app.post("/cancel-invitation/{invitation_id}")
def cancel_invitation(invitation_id: str, db: Session = Depends(get_db), user=Depends(verify_jwt)):
    user_id = user.get("sub")
    org_result = db.execute(text("SELECT organization_id FROM organization_members WHERE user_id = :user_id AND role = 'admin'"), {"user_id": user_id}).fetchone()
    if not org_result: raise HTTPException(status_code=403, detail="Not authorized")
    db.execute(text("DELETE FROM invitations WHERE id = :id AND organization_id = :org_id"), {"id": invitation_id, "org_id": org_result[0]})
    db.commit()
    return {"message": "Invitation cancelled"}

class AcceptInvitationRequest(BaseModel):
    token: str

@app.post("/accept-invitation")
def accept_invitation(req: AcceptInvitationRequest, db: Session = Depends(get_db), user=Depends(verify_jwt)):
    token = req.token.strip()
    user_id = user.get("sub")
    
    # Check if exists at all - Echoing token for debugging
    check = db.execute(text("SELECT status, expires_at, id FROM invitations WHERE (token = :token OR id::text = :token)"), {"token": token}).fetchone()
    
    if not check:
        # We include the token in the message so we can see what was actually sent
        raise HTTPException(status_code=400, detail=f"Invalid token: Invitation record not found for value: [{token}]")
    
    status, expires_at, invitation_id = check
    
    if status != 'pending':
        raise HTTPException(status_code=400, detail=f"Invitation has already been {status}.")
        
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=datetime.timezone.utc)
        
    if expires_at < datetime.datetime.now(datetime.timezone.utc):
        raise HTTPException(status_code=400, detail="This invitation link has expired.")

    # Re-fetch full details now that we know it's valid
    invite = db.execute(text("SELECT organization_id, role, email FROM invitations WHERE id = :id"), {"id": invitation_id}).fetchone()
    
    org_id, role, email = invite

    # Create membership (using INSERT ... ON CONFLICT to avoid duplicates)
    try:
        db.execute(text("""
            INSERT INTO organization_members (user_id, organization_id, role)
            VALUES (:user_id, :org_id, :role)
            ON CONFLICT (user_id, organization_id) DO UPDATE SET role = :role
        """), {"user_id": user_id, "org_id": org_id, "role": role})

        # Update invitation
        db.execute(text("UPDATE invitations SET status = 'accepted' WHERE id = :id"), {"id": invitation_id})
        
        db.commit()
        return {"message": "Joined organization successfully"}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/invitation-details/{token}")
def get_invitation_details(token: str, db: Session = Depends(get_db)):
    # Check both token and id
    result = db.execute(text("""
        SELECT o.name, i.role, p.full_name as inviter_name
        FROM invitations i
        JOIN organizations o ON i.organization_id = o.id
        JOIN organization_members om ON om.organization_id = o.id AND om.role = 'admin'
        JOIN profiles p ON om.user_id = p.id
        WHERE (i.token = :token OR i.id::text = :token) AND i.status = 'pending' AND i.expires_at > NOW()
        LIMIT 1
    """), {"token": token}).fetchone()

    if not result:
        raise HTTPException(status_code=404, detail="Invitation not found or expired")
    
    return {
        "organization_name": result[0],
        "role": result[1],
        "invited_by": result[2]
    }

class UpdateRoleRequest(BaseModel):
    user_id: str
    role: str

@app.post("/update-member-role")
def update_member_role(req: UpdateRoleRequest, db: Session = Depends(get_db), user=Depends(verify_jwt)):
    admin_id = user.get("sub")
    
    # Ensure current user is admin
    admin_check = db.execute(text("SELECT organization_id FROM organization_members WHERE user_id = :u AND role = 'admin'"), {"u": admin_id}).fetchone()
    if not admin_check:
        raise HTTPException(status_code=403, detail="Only admins can change roles")
    
    org_id = admin_check[0]

    # Extract admin data
    admin_id = user.get("sub")
    
    valid_roles = ["admin", "manager", "member", "legalreviewer", "client"]
    if req.role not in valid_roles:
        raise HTTPException(status_code=400, detail=f"Invalid role. Must be one of {valid_roles}")

    # Update role
    db.execute(text("""
        UPDATE organization_members 
        SET role = :role 
        WHERE user_id = :target_user_id AND organization_id = :org_id
    """), {"role": req.role, "target_user_id": req.user_id, "org_id": org_id})
    
    db.commit()
    return {"message": "Role updated successfully"}

@app.get("/role-permissions/{role}")
def get_role_permissions(role: str, db: Session = Depends(get_db), user=Depends(verify_jwt)):
    user_id = user.get("sub")
    # Get user's org
    org_result = db.execute(text("SELECT organization_id FROM organization_members WHERE user_id = :u"), {"u": user_id}).fetchone()
    if not org_result: raise HTTPException(status_code=403, detail="No organization found")
    
    org_id = org_result[0]
    perms = db.execute(text("SELECT permission FROM organization_role_permissions WHERE organization_id = :o AND role = :r"), {"o": org_id, "r": role}).fetchall()
    return {"role": role, "permissions": [p[0] for p in perms]}

class TogglePermissionRequest(BaseModel):
    role: str
    permission: str

@app.post("/toggle-permission")
def toggle_permission(req: TogglePermissionRequest, db: Session = Depends(get_db), user=Depends(verify_jwt)):
    user_id = user.get("sub")
    # Verify Admin status
    admin_check = db.execute(text("SELECT organization_id FROM organization_members WHERE user_id = :u AND role = 'admin'"), {"u": user_id}).fetchone()
    if not admin_check: raise HTTPException(status_code=403, detail="Only admins can manage permissions")
    
    org_id = admin_check[0]
    
    # Safeguard: Prevent removing permissions from the 'admin' role
    if req.role == 'admin':
        raise HTTPException(status_code=400, detail="Administrator permissions are fixed and cannot be modified.")
    
    # Check if exists
    exists = db.execute(text("SELECT id FROM organization_role_permissions WHERE organization_id = :o AND role = :r AND permission = :p"), 
                        {"o": org_id, "r": req.role, "p": req.permission}).fetchone()
    
    if exists:
        db.execute(text("DELETE FROM organization_role_permissions WHERE id = :id"), {"id": exists[0]})
        action = "removed"
    else:
        db.execute(text("INSERT INTO organization_role_permissions (organization_id, role, permission) VALUES (:o, :r, :p)"), 
                        {"o": org_id, "r": req.role, "p": req.permission})
        action = "added"
    
    db.commit()
    return {"message": f"Permission {action}", "action": action}

@app.get("/my-permissions")
def get_my_permissions(db: Session = Depends(get_db), user=Depends(verify_jwt)):
    user_id = user.get("sub")
    perms = db.execute(text("""
        SELECT orp.permission 
        FROM organization_role_permissions orp
        JOIN organization_members om ON orp.organization_id = om.organization_id AND orp.role = om.role
        WHERE om.user_id = :u
    """), {"u": user_id}).fetchall()
    return {"permissions": [p[0] for p in perms]}

@app.get("/contract-templates")
def get_templates(db: Session = Depends(get_db), user=Depends(verify_jwt)):
    user_id = user.get("sub")
    org_result = db.execute(text("SELECT organization_id FROM organization_members WHERE user_id = :u"), {"u": user_id}).fetchone()
    if not org_result: return {"templates": []}
    
    org_id = org_result[0]
    templates = db.execute(text("SELECT id, name, category FROM contract_templates WHERE organization_id = :o"), {"o": org_id}).fetchall()
    return {"templates": [{"id": str(t[0]), "name": t[1], "category": t[2]} for t in templates]}

@app.get("/workflow/{template_id}")
def get_template_workflow(template_id: str, db: Session = Depends(get_db), user=Depends(verify_jwt)):
    user_id = user.get("sub")
    org_result = db.execute(text("SELECT organization_id FROM organization_members WHERE user_id = :u"), {"u": user_id}).fetchone()
    if not org_result: raise HTTPException(status_code=403, detail="Not authorized")
    
    org_id = org_result[0]
    workflow = db.execute(text("SELECT id FROM approval_workflows WHERE organization_id = :o AND template_id = :t"), 
                          {"o": org_id, "t": template_id}).fetchone()
    
    if not workflow:
        return {"steps": []}
    
    steps = db.execute(text("SELECT role, step_order FROM approval_steps WHERE workflow_id = :w ORDER BY step_order ASC"), 
                       {"w": workflow[0]}).fetchall()
    return {"steps": [{"role": s[0], "step_order": s[1]} for s in steps]}

class WorkflowStep(BaseModel):
    role: str
    step_order: int

class SaveWorkflowRequest(BaseModel):
    template_id: str
    steps: list[WorkflowStep]

@app.post("/save-workflow")
def save_workflow(req: SaveWorkflowRequest, db: Session = Depends(get_db), user=Depends(verify_jwt)):
    user_id = user.get("sub")
    admin_check = db.execute(text("SELECT organization_id FROM organization_members WHERE user_id = :u AND role = 'admin'"), {"u": user_id}).fetchone()
    if not admin_check: raise HTTPException(status_code=403, detail="Only admins can save governance rules")
    
    org_id = admin_check[0]
    
    # 1. Ensure workflow exists or create it
    workflow = db.execute(text("SELECT id FROM approval_workflows WHERE organization_id = :o AND template_id = :t"), 
                          {"o": org_id, "t": req.template_id}).fetchone()
    
    if not workflow:
        workflow_id_res = db.execute(text("INSERT INTO approval_workflows (organization_id, template_id, name) VALUES (:o, :t, 'Template Workflow') RETURNING id"),
                                {"o": org_id, "t": req.template_id})
        workflow_id = workflow_id_res.fetchone()[0]
    else:
        workflow_id = workflow[0]
        # Clear existing steps to overwrite
        db.execute(text("DELETE FROM approval_steps WHERE workflow_id = :w"), {"w": workflow_id})
    
    # 2. Insert new steps
    for step in req.steps:
        db.execute(text("INSERT INTO approval_steps (workflow_id, role, step_order) VALUES (:w, :r, :s)"),
                    {"w": workflow_id, "r": step.role, "s": step.step_order})
    
    db.commit()
    return {"message": "Governance workflow updated successfully"}

@app.get("/search-users")
def search_users(query: str, db: Session = Depends(get_db), user=Depends(verify_jwt)):
    if not query or len(query) < 2: return {"users": []}
    results = db.execute(text("SELECT id, full_name, email, avatar_url FROM profiles WHERE email ILIKE :q OR full_name ILIKE :q LIMIT 5"), {"q": f"%{query}%"}).fetchall()
    return {"users": [{"id": str(r[0]), "name": r[1] or "Unknown", "email": r[2] or "No email", "avatar": r[3] or "https://github.com/shadcn.png"} for r in results]}

class ExternalSignatory(BaseModel):
    name: str
    email: str
    role: Optional[str] = ""

class ContractForm(BaseModel):
    title: str
    category: str
    description: Optional[str] = None
    effectiveDate: Optional[str] = None
    expiryDate: Optional[str] = None
    internalSignatory: Optional[str] = None
    externalSignatory: Optional[ExternalSignatory] = None

@app.post("/create-contract/")
def create_contract(form: ContractForm, db: Session = Depends(get_db), user=Depends(verify_jwt)):
    user_id = user.get("sub")
    org_result = db.execute(text("SELECT organization_id FROM organization_members WHERE user_id = :user_id LIMIT 1"), {"user_id": user_id}).fetchone()
    if not org_result: raise HTTPException(status_code=403, detail="No organization found")
    org_id = org_result[0]

    try:
        eff_date = datetime.datetime.strptime(form.effectiveDate, "%Y-%m-%d").date() if form.effectiveDate else None
        exp_date = datetime.datetime.strptime(form.expiryDate, "%Y-%m-%d").date() if form.expiryDate else None
        contract_id = db.execute(text("""
            INSERT INTO contracts (organization_id, title, description, category, status, effective_date, expiry_date, created_by)
            VALUES (:org_id, :title, :description, :category, 'draft', :eff, :exp, :uid) RETURNING id
        """), {"org_id": org_id, "title": form.title, "description": form.description, "category": form.category, "eff": eff_date, "exp": exp_date, "uid": user_id}).fetchone()[0]
        db.commit()
        return {"message": "Contract created", "contract_id": str(contract_id)}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
