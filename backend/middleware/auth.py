from fastapi import Request, HTTPException
import urllib.request
import json
import os
from dotenv import load_dotenv

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_ANON_KEY = os.getenv("SUPABASE_ANON_KEY")

async def verify_jwt(request: Request):
    token = None
    auth_header = request.headers.get("Authorization")
    
    if auth_header:
        if auth_header.startswith("Bearer "):
            token = auth_header.split(" ")[1]
        else:
            token = auth_header
    
    # Fallback to httpOnly cookie if header is not present
    if not token:
        token = request.cookies.get("sb-access-token")

    if not token:
        raise HTTPException(status_code=401, detail="No token provided")

    try:
        req = urllib.request.Request(
            f"{SUPABASE_URL}/auth/v1/user",
            headers={
                "Authorization": f"Bearer {token}",
                "apikey": SUPABASE_ANON_KEY
            }
        )
        response = urllib.request.urlopen(req)
        user_data = json.loads(response.read())
        
        # Structure the payload similarly so main.py's user.get("sub") still works
        payload = {
            "sub": user_data.get("id"),
            "email": user_data.get("email"),
            "user_metadata": user_data.get("user_metadata", {})
        }

        request.state.user = payload
        return payload

    except urllib.error.HTTPError as e:
        error_body = e.read().decode('utf-8') if e.read else str(e)
        raise HTTPException(status_code=401, detail=f"Invalid token: Supabase rejected it (HTTP {e.code}) - {error_body}")
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Invalid token: {str(e)}")