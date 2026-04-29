"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectScrollDownButton,
    SelectScrollUpButton,
    SelectSeparator,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator"
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Input } from "@/components/ui/input"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Dialog,
    DialogContent,
    DialogTrigger,
    DialogTitle,
} from "@/components/ui/dialog"
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    Bell,
    BookUser,
    CheckCircle2,
    ChevronRight,
    ChevronDown,
    ClipboardCheck,
    Mail,
    MoreVertical,
    Search,
    User,
    Users2,
    Building2,
    ShieldCheck,
    ClipboardList,
    Download,
    Briefcase,
    Eye,
    Trash,
    Link as LinkIcon,
    X
} from "lucide-react";
import { cn } from "@/lib/utils";


// Sample Data
const profileInfo = [
    { label: "Full Name", value: "Alvin Wambia", icon: User },
    { label: "Phone", value: "+254 790321900", icon: Mail },
    { label: "Gender", value: "Male", icon: User },
    { label: "Organization Email", value: "wambiaAlvin@gmail.com", icon: Mail },
    { label: "Current Organization", value: "Alvin Agencies", icon: Building2 },
    { label: "Date of Birth", value: "14.02.2005", icon: CheckCircle2 },
];
const stats = [
    { title: "Drafted Contracts", value: 90, icon: <ClipboardList className="w-10 h-10 text-green-500" /> },
    { title: "Contract Templates", value: 20, icon: <BookUser className="w-10 h-10 text-amber-500" /> },
    { title: "Approved Contracts", value: 35, icon: <ClipboardCheck className="w-10 h-10 text-blue-500" /> },
];

const contractInfo = [
    { label: "Legal Entity", value: "Alvin Agencies", icon: Building2 },
    { label: "Registration No.", value: "+254 790321900", icon: ShieldCheck },
    { label: "Type", value: "Ltd Company", icon: Building2 },
    { label: "Official Email", value: "alvinagencies@gmail.com", icon: Mail },
    { label: "Status", value: "Active", icon: ShieldCheck },
    { label: "Founded", value: "14.02.2005", icon: CheckCircle2 },
];

const sidebarLinks = [
    { label: "Personal Information", href: "#" },
    { label: "Organisation Identity", href: "#", },
    { label: "User and Access Management", href: "#" },
    { label: "Contract Governance", href: "#" },
    { label: "Notifications and Alerts", href: "#", },
    { label: "Security and Compliance", href: "#", },
    { label: "Billing and Subscription", href: "#", },
];

const activities = [
    { type: "Approval", title: "Contract Approved by Legal Team", time: "5m ago", icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" /> },
    { type: "Draft", title: "Contract Sent to Client", time: "12m ago", icon: <Mail className="w-4 h-4 text-blue-500" /> },
    { type: "Notification", title: "User Requesting Access", time: "30m ago", icon: <BookUser className="w-4 h-4 text-neutral-500" /> },
];

const dummyUsers = [
    { id: 1, name: "Alvin Wambia", email: "alvin@agencies.com", role: "Super Admin", status: "Active", avatar: "https://i.pravatar.cc/150?u=1" },
    { id: 2, name: "Jane Doe", email: "jane@agencies.com", role: "Contract Manager", status: "Active", avatar: "https://i.pravatar.cc/150?u=2" },
    { id: 3, name: "John Smith", email: "john@agencies.com", role: "Legal Reviewer", status: "Inactive", avatar: "https://i.pravatar.cc/150?u=3" },
    { id: 4, name: "Sarah Wilson", email: "sarah@agencies.com", role: "Viewer", status: "Active", avatar: "https://i.pravatar.cc/150?u=4" },
];

const roles = [
    { title: "admin", displayName: "Administrator", desc: "Full control over all organization settings, users, and contracts.", icon: ShieldCheck },
    { title: "manager", displayName: "Manager", desc: "Can manage contracts and approve documents, but cannot manage users.", icon: Briefcase },
    { title: "member", displayName: "Member", desc: "Can create and view contracts, but cannot approve or delete them.", icon: Users2 },
    { title: "legalreviewer", displayName: "Legal Reviewer", desc: "Specific access to review and approve contracts from a legal perspective.", icon: BookUser },
    { title: "client", displayName: "Client", desc: "Limited access to view specifically shared contracts and templates.", icon: User },
];

const permissionControls = [
    { id: "contracts:view", label: "View Contracts", desc: "Allow viewing and searching of organization contracts." },
    { id: "contracts:create", label: "Create Contracts", desc: "Allow creating and drafting new contracts." },
    { id: "contracts:edit", label: "Edit Contracts", desc: "Allow modifying existing contract drafts." },
    { id: "contracts:delete", label: "Delete Contracts", desc: "Allow permanent removal of contract records." },
    { id: "contracts:approve", label: "Approve Contracts", desc: "Allow signing and official approval of documents." },
    { id: "users:invite", label: "Invite Users", desc: "Allow adding new members to the organization." },
    { id: "users:manage_roles", label: "Manage Roles", desc: "Power to change user roles and organization settings." },
    { id: "contracts:clauses", label: "Manage Clauses", desc: "Power to add, edit, and delete contract clauses." },
];

const flowStages = [
    { id: "draft", label: "Draft", icon: User },
    { id: "legal", label: "Legal Review", icon: ShieldCheck },
    { id: "finance", label: "Finance", icon: Mail },
    { id: "approval", label: "Final Approval", icon: CheckCircle2 },
    { id: "signed", label: "Signed", icon: ClipboardCheck },
];

export default function SettingsPage() {
    return (
        <Suspense fallback={<div className="flex h-screen items-center justify-center bg-neutral-50 text-neutral-400">Loading settings...</div>}>
            <SettingsContent />
        </Suspense>
    );
}

function SettingsContent() {
    const searchParams = useSearchParams();
    const sectionParam = searchParams.get("section");

    const router = useRouter();
    const [activeSection, setActiveSection] = useState("Organisation Identity");
    const [userId, setUserId] = useState<string | null>(null);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [gender, setGender] = useState("");
    const [avatarUrl, setAvatarUrl] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // Organization state
    const [orgId, setOrgId] = useState<string | null>(null);
    const [orgName, setOrgName] = useState("");
    const [orgIndustry, setOrgIndustry] = useState("");
    const [orgYearEstablished, setOrgYearEstablished] = useState("");
    const [orgJurisdiction, setOrgJurisdiction] = useState("");
    const [orgRegistrationNumber, setOrgRegistrationNumber] = useState("");
    const [orgWebsite, setOrgWebsite] = useState("");
    const [orgOfficialEmail, setOrgOfficialEmail] = useState("");
    const [orgPostalCode, setOrgPostalCode] = useState("");
    const [orgLogoUrl, setOrgLogoUrl] = useState("");
    const [isSavingOrg, setIsSavingOrg] = useState(false);
    const [orgUsers, setOrgUsers] = useState<any[]>([]);
    const [availableTemplates, setAvailableTemplates] = useState<{ id: string, name: string }[]>([]);
    const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);
    const [isSavingGovernance, setIsSavingGovernance] = useState(false);
    const [orgInvitations, setOrgInvitations] = useState<any[]>([]);
    const [isLoadingUsers, setIsLoadingUsers] = useState(false);

    // Invite Dialog State
    const [inviteEmail, setInviteEmail] = useState("");
    const [inviteRole, setInviteRole] = useState("member");
    const [inviteLoading, setInviteLoading] = useState(false);
    const [searchResults, setSearchResults] = useState<any[]>([]);
    const [isSearching, setIsSearching] = useState(false);

    useEffect(() => {
        const searchTimer = setTimeout(async () => {
            if (inviteEmail.length >= 2) {
                setIsSearching(true);
                try {
                    const res = await fetch(`http://localhost:8000/search-users?query=${encodeURIComponent(inviteEmail)}`, {
                        credentials: 'include'
                    });
                    if (res.ok) {
                        const data = await res.json();
                        setSearchResults(data.users || []);
                    }
                } catch (error) {
                    console.error("Search error:", error);
                } finally {
                    setIsSearching(false);
                }
            } else {
                setSearchResults([]);
            }
        }, 300);

        return () => clearTimeout(searchTimer);
    }, [inviteEmail]);

    const handleInviteUser = async () => {
        if (!inviteEmail) return;
        setInviteLoading(true);
        try {
            const res = await fetch("http://localhost:8000/invite-user", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: 'include',
                body: JSON.stringify({ email: inviteEmail, role: inviteRole })
            });

            if (res.ok) {
                toast.success("Invitation sent successfully!");
                setInviteEmail("");
                // Refresh invitations
                fetchInvitations();
            } else {
                const errorData = await res.json();
                const errorMessage = typeof errorData.detail === 'string'
                    ? errorData.detail
                    : Array.isArray(errorData.detail)
                        ? errorData.detail[0]?.msg || "Invalid input data"
                        : "Failed to invite user.";
                toast.error(errorMessage);
            }
        } catch (error) {
            console.error("Invite error:", error);
            toast.error("Failed to send invitation.");
        } finally {
            setInviteLoading(false);
        }
    };

    const handleUpdateRole = async (targetUserId: string, newRole: string) => {
        try {
            const res = await fetch("http://localhost:8000/update-member-role", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: 'include',
                body: JSON.stringify({ user_id: targetUserId, role: newRole })
            });

            if (res.ok) {
                toast.success("Role updated successfully");
                // The realtime listener will refresh the table automatically
            } else {
                const errorData = await res.json();
                toast.error(errorData.detail || "Failed to update role");
            }
        } catch (error) {
            console.error("Update role error:", error);
            toast.error("An error occurred while updating role");
        }
    };

    const fetchTemplates = async () => {
        try {
            const res = await fetch("http://localhost:8000/contract-templates", {
                credentials: 'include'
            });
            if (res.ok) {
                const data = await res.json();
                setAvailableTemplates(data.templates || []);
                if (data.templates?.length > 0 && !selectedTemplateId) {
                    setSelectedTemplateId(data.templates[0].id);
                }
            }
        } catch (error) {
            console.error("Error fetching templates:", error);
        }
    };

    const fetchTemplateWorkflow = async (templateId: string) => {
        try {
            const res = await fetch(`http://localhost:8000/workflow/${templateId}`, {
                credentials: 'include'
            });
            if (res.ok) {
                const data = await res.json();
                if (data.steps.length > 0) {
                    setCustomFlowSteps(data.steps.map((s: any, i: number) => ({
                        id: Math.random().toString(),
                        role: s.role
                    })));
                } else {
                    setCustomFlowSteps([{ id: "1", role: "legalreviewer" }]);
                }
            }
        } catch (error) {
            console.error("Error fetching workflow:", error);
        }
    };

    const handleSaveWorkflow = async () => {
        if (!selectedTemplateId) return;
        setIsSavingGovernance(true);
        try {
            const payload = {
                template_id: selectedTemplateId,
                steps: customFlowSteps.map((step, index) => ({
                    role: step.role,
                    step_order: index + 1
                }))
            };

            const res = await fetch("http://localhost:8000/save-workflow", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: 'include',
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                toast.success("Governance workflow saved");
            } else {
                toast.error("Failed to save workflow");
            }
        } catch (error) {
            toast.error("An error occurred");
        } finally {
            setIsSavingGovernance(false);
        }
    };

    useEffect(() => {
        if (selectedTemplateId) {
            fetchTemplateWorkflow(selectedTemplateId);
        }
    }, [selectedTemplateId]);

    useEffect(() => {
        if (activeSection === "Contract Governance") {
            fetchTemplates();
        }
    }, [activeSection]);

    const refreshOrgData = async () => {
        try {
            setIsLoadingUsers(true);
            const [usersRes, invitesRes] = await Promise.all([
                fetch("http://localhost:8000/organization-users", {
                    credentials: 'include'
                }),
                fetch("http://localhost:8000/organization-invitations", {
                    credentials: 'include'
                })
            ]);

            if (usersRes.ok) {
                const data = await usersRes.json();
                setOrgUsers(data.users || []);
            }
            if (invitesRes.ok) {
                const data = await invitesRes.json();
                setOrgInvitations(data.invitations || []);
            }
        } catch (err) {
            console.error("Error refreshing org data:", err);
        } finally {
            setIsLoadingUsers(false);
        }
    };

    const fetchInvitations = () => refreshOrgData();

    const handleCancelInvitation = async (id: string) => {
        try {
            const res = await fetch(`http://localhost:8000/cancel-invitation/${id}`, {
                method: "POST",
                credentials: 'include'
            });
            if (res.ok) {
                toast.success("Invitation cancelled");
                fetchInvitations();
            }
        } catch (err) {
            toast.error("Failed to cancel invitation");
        }
    };

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const response = await fetch('/api/auth/me');
                if (!response.ok) {
                    router.push('/auth');
                    return;
                }

                const data = await response.json();
                const user = data.user;
                const org = data.organization;

                setUserId(user.id);
                setEmail(user.email || "");
                setFullName(user.full_name || "");
                setPhoneNumber(user.phoneNumber?.toString() || "");
                setGender(user.gender || "");
                setAvatarUrl(user.avatar_url || "");

                if (org) {
                    setOrgId(org.id);
                    setOrgName(org.name || "");
                    setOrgIndustry(org.industry || "");
                    setOrgYearEstablished(org.year_established || "");
                    setOrgJurisdiction(org.jurisdiction || "");
                    setOrgRegistrationNumber(org.registration_number || "");
                    setOrgWebsite(org.website || "");
                    setOrgOfficialEmail(org.official_email || "");
                    setOrgPostalCode(org.postal_code || "");
                    setOrgLogoUrl(org.logo_url || "");

                    // Initial fetch for members/invitations
                    await refreshOrgData();

                    // --- REALTIME SUBSCRIPTION ---
                    const membersChannel = supabase
                        .channel(`org-updates-${org.id}`)
                        .on(
                            'postgres_changes',
                            { event: '*', schema: 'public', table: 'organization_members', filter: `organization_id=eq.${org.id}` },
                            () => {
                                console.log("Realtime: Member update detected");
                                refreshOrgData();
                            }
                        )
                        .on(
                            'postgres_changes',
                            { event: '*', schema: 'public', table: 'invitations', filter: `organization_id=eq.${org.id}` },
                            () => {
                                console.log("Realtime: Invitation update detected");
                                refreshOrgData();
                            }
                        );

                    membersChannel.subscribe();
                }
            } catch (err) {
                console.error("Error in settings load:", err);
            }
        };

        fetchUserData();

        return () => {
            supabase.removeAllChannels();
        };
    }, [router]); // Added router to dependency array

    useEffect(() => {
        if (sectionParam) {
            setActiveSection(sectionParam);
        }
    }, [sectionParam]);

    const [selectedRole, setSelectedRole] = useState(roles[0].title);
    const [rolePermissions, setRolePermissions] = useState<Record<string, string[]>>({
        "Contract Creator": ["create"],
        "Approver": ["create", "approve"],
        "Legal Reviewer": ["create", "approve", "delete"],
        "Finance Reviewer": ["finance"],
    });

    const [selectedTemplate, setSelectedTemplate] = useState("NDA");
    const [customFlowSteps, setCustomFlowSteps] = useState([
        { id: "1", role: "Admin" },
        { id: "2", role: "Legal Reviewer" },
        { id: "3", role: "Approver" },
    ]);

    const addStep = () => {
        setCustomFlowSteps([...customFlowSteps, { id: Math.random().toString(), role: "Contract Creator" }]);
    };

    const removeStep = (id: string) => {
        setCustomFlowSteps(customFlowSteps.filter((s) => s.id !== id));
    };

    const updateStepRole = (id: string, role: string) => {
        setCustomFlowSteps(customFlowSteps.map((s) => (s.id === id ? { ...s, role } : s)));
    };

    const togglePermission = async (role: string, permId: string) => {
        try {
            const res = await fetch("http://localhost:8000/toggle-permission", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: 'include',
                body: JSON.stringify({ role, permission: permId })
            });

            if (res.ok) {
                // Optimistically update or just refetch
                await fetchRolePermissions(role);
                toast.success("Permission updated");
            }
        } catch (error) {
            toast.error("Failed to update permission");
        }
    };

    const fetchRolePermissions = async (role: string) => {
        try {
            const res = await fetch(`http://localhost:8000/role-permissions/${role}`, {
                credentials: 'include'
            });
            if (res.ok) {
                const data = await res.json();
                setRolePermissions(prev => ({ ...prev, [role]: data.permissions || [] }));
            }
        } catch (error) {
            console.error("Fetch permissions error:", error);
        }
    };

    useEffect(() => {
        if (selectedRole) {
            fetchRolePermissions(selectedRole);
        }
    }, [selectedRole]);
    const handleSave = async () => {
        if (!userId) return;
        setIsSaving(true);
        try {
            const numPhone = parseInt(phoneNumber, 10);

            const { error: profileError } = await supabase
                .from("profiles")
                .upsert({
                    id: userId,
                    full_name: fullName,
                    phoneNumber: isNaN(numPhone) ? null : numPhone,
                    gender: gender,
                    avatar_url: avatarUrl,
                    email: email,
                });

            if (profileError) throw profileError;

            toast.success("Profile updated successfully!");
            setIsEditing(false);
        } catch (error: any) {
            console.error("Error saving profile:", error);
            toast.error(error.message || "Failed to update profile.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleSaveOrg = async () => {
        if (!orgId) {
            toast.error("No organization found to update.");
            return;
        }
        setIsSavingOrg(true);
        try {
            const { error } = await supabase
                .from("organizations")
                .update({
                    name: orgName,
                    industry: orgIndustry,
                    year_established: orgYearEstablished,
                    jurisdiction: orgJurisdiction,
                    registration_number: orgRegistrationNumber,
                    website: orgWebsite,
                    official_email: orgOfficialEmail,
                    postal_code: orgPostalCode,
                })
                .eq("id", orgId);

            if (error) throw error;

            toast.success("Organisation updated successfully!");
            setIsEditing(false);
        } catch (error: any) {
            console.error("Error saving organisation:", error);
            toast.error(error.message || "Failed to update organisation.");
        } finally {
            setIsSavingOrg(false);
        }
    };

    return (
        <div className="flex h-screen  font-sans antialiased text-neutral-900 overflow-auto">

            <Sidebar />

            <main className="flex-1 flex flex-col min-w-0 h-full">
                {/* --- Shared Global Header --- */}
                <Header title="User Profile & Settings" />

                {/* --- Scrollable Content --- */}
                <div className="flex ">


                    <div className="flex gap-10">
                        {/* Sidebar */}
                        <aside className="w-56 shrink-0 space-y-1 mt-8 ml-8 sticky top-20 self-start h-fit">
                            {sidebarLinks.map(({ label, href }) => {
                                const isActive = activeSection === label;
                                return (
                                    <button
                                        key={label}
                                        onClick={() => setActiveSection(label)}
                                        className={cn(
                                            "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs transition-all duration-200 group relative",
                                            isActive

                                        )}
                                    >
                                        {isActive && (
                                            <motion.div
                                                layoutId="active-pill"
                                                className="absolute left-0 w-1 h-5 bg-blue-600 rounded-r-full"
                                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                            />
                                        )}
                                        <span className={cn("transition-transform duration-200", isActive && "scale-110")}>
                                            {label}
                                        </span>
                                    </button>
                                );
                            })}
                        </aside>

                        {/* Main Content */}

                    </div>

                    {/* Main Content Area */}
                    <div className="flex-1 px-10 py-8 overflow-y-auto">
                        <div className="max-w-4xl mx-auto space-y-8">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold text-neutral-900 tracking-tight">{activeSection}</h2>
                                    <p className="text-sm text-neutral-500 mt-1">
                                        Manage and view your {activeSection.toLowerCase()} details.
                                    </p>
                                </div>

                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeSection}
                                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                                    transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                                >


                                    {activeSection === "Personal Information" && (
                                        <div className="space-y-8">
                                            {/* Header with Edit Action */}
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <h3 className="text-lg font-bold text-neutral-900">Edit Information</h3>
                                                    <p className="text-sm text-neutral-500">Edit your personal identification and details.</p>
                                                </div>
                                                <Button
                                                    onClick={() => setIsEditing(!isEditing)}
                                                    variant="outline"
                                                    className={cn(
                                                        "rounded-xl px-4 h-8 font-semibold transition-all",
                                                        isEditing ? "bg-amber-50 text-amber-600 border-amber-200" : "bg-white hover:bg-neutral-50"
                                                    )}
                                                >
                                                    {isEditing ? "Cancel" : "Edit Details"}
                                                </Button>
                                            </div>

                                            {/* General Information */}
                                            <div className="space-y-1">
                                                <span className="text-md font-bold text-neutral-900">Edit Information</span>
                                                <div className="grid grid-cols-[280px_1fr] items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Full Name</p>
                                                    <Input
                                                        disabled={!isEditing}
                                                        placeholder="Alvin Agencies"
                                                        className="max-w-md h-11 bg-white border-neutral-200 rounded-xl disabled:bg-neutral-50/50 disabled:border-transparent transition-all"
                                                        value={fullName}
                                                        onChange={(e) => setFullName(e.target.value)}
                                                    />
                                                </div>
                                                <div className="grid grid-cols-[280px_1fr] items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Phone Number</p>
                                                    <Input
                                                        disabled={!isEditing}
                                                        placeholder="0700002999"
                                                        className="max-w-md h-11 bg-white border-neutral-200 rounded-xl disabled:bg-neutral-50/50 disabled:border-transparent transition-all"
                                                        value={phoneNumber}
                                                        onChange={(e) => setPhoneNumber(e.target.value)}
                                                    />
                                                </div>
                                                <div className="grid grid-cols-[280px_1fr] items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Gender</p>
                                                    <Select
                                                        disabled={!isEditing}
                                                        value={gender}
                                                        onValueChange={setGender}
                                                    >
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Male " /> {/*Display user's gender as placeholder*/}
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="male">Male</SelectItem>
                                                            <SelectItem value="female">Female</SelectItem>
                                                            <SelectItem value="other">Other</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </div>

                                                <div className="grid grid-cols-[280px_1fr] items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Department</p>
                                                    <Input disabled placeholder="Administration" className="max-w-md h-11 bg-white border-neutral-200 rounded-xl disabled:bg-neutral-50/50 disabled:border-transparent transition-all" />
                                                </div>

                                            </div>

                                            <Separator className="mt-10 text-black " />

                                            <div className="space-y-1 mt-3">
                                                <span className="text-md font-bold text-neutral-900 pt-5">Personal Photo</span>
                                                <div className="grid grid-cols-[280px_1fr] items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Profile Picture</p>
                                                    <div className="flex items-center gap-2">
                                                        <Avatar>
                                                            <AvatarImage
                                                                src={avatarUrl || "https://github.com/shadcn.png"}
                                                                alt="@user"
                                                                className=""
                                                            />
                                                            <AvatarFallback>{fullName ? fullName.substring(0, 2).toUpperCase() : "US"}</AvatarFallback>


                                                        </Avatar>
                                                        <Button disabled={!isEditing} className="bg-white hover:bg-blue-100  text-xs text-blue-500 disabled:opacity-0 transition-all">
                                                            Upload
                                                        </Button>
                                                        <Button disabled={!isEditing} className="bg-white hover:bg-red-100 text-xs text-red-500 disabled:opacity-0 transition-all">
                                                            Remove
                                                        </Button>
                                                    </div>
                                                </div>
                                                <div className="grid grid-cols-[280px_1fr] items-center py-3">
                                                    <p className="text-sm font-medium text-neutral-600">Personal Signature</p>
                                                    <Input disabled={!isEditing} placeholder="Upload Signature" className="max-w-md h-11 bg-white border-neutral-200 rounded-xl disabled:bg-neutral-50/50 disabled:border-transparent transition-all" />
                                                </div>
                                            </div>

                                            <Separator className="mt-10 text-black " />



                                            {isEditing && (
                                                <div className="flex justify-end pt-10">
                                                    <Button disabled={isSaving} onClick={handleSave} className="bg-black hover:bg-neutral-800 text-white rounded-xl px-12 py-3 text-sm font-bold shadow-xl shadow-black/10 active:scale-95 transition-all">
                                                        {isSaving ? "Saving..." : "Save Changes"}
                                                    </Button>
                                                </div>
                                            )}

                                            <Separator className="mt-10 text-black " />
                                        </div>
                                    )}


                                    {activeSection === "Organisation Identity" && (
                                        <div className="space-y-8">
                                            {/* Header with Edit Action */}
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <h3 className="text-lg font-bold text-neutral-900">Organisation Details</h3>
                                                    <p className="text-sm text-neutral-500">Manage your company's core identification and branding.</p>
                                                </div>
                                                <Button
                                                    onClick={() => setIsEditing(!isEditing)}
                                                    variant="outline"
                                                    className={cn(
                                                        "rounded-xl px-4 h-8 font-semibold transition-all",
                                                        isEditing ? "bg-amber-50 text-amber-600 border-amber-200" : "bg-white hover:bg-neutral-50"
                                                    )}
                                                >
                                                    {isEditing ? "Cancel" : "Edit Details"}
                                                </Button>
                                            </div>

                                            {/* General Information */}
                                            <div className="space-y-1">
                                                <span className="text-md font-bold text-neutral-900">General Information</span>
                                                <div className="grid grid-cols-[280px_1fr] items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Organisation Legal Name</p>
                                                    <Input disabled={!isEditing} value={orgName} onChange={(e) => setOrgName(e.target.value)} placeholder="Enter organisation name" className="max-w-md h-11 bg-white border-neutral-200 rounded-xl disabled:bg-neutral-50/50 disabled:border-transparent transition-all" />
                                                </div>
                                                <div className="grid grid-cols-[280px_1fr] items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Organisation Industry</p>
                                                    <Input disabled={!isEditing} value={orgIndustry} onChange={(e) => setOrgIndustry(e.target.value)} placeholder="Enter industry" className="max-w-md h-11 bg-white border-neutral-200 rounded-xl disabled:bg-neutral-50/50 disabled:border-transparent transition-all" />
                                                </div>
                                                <div className="grid grid-cols-[280px_1fr] items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Organisation Year of Establishment</p>
                                                    <Input disabled={!isEditing} value={orgYearEstablished} onChange={(e) => setOrgYearEstablished(e.target.value)} placeholder="e.g. 2012" className="max-w-md h-11 bg-white border-neutral-200 rounded-xl disabled:bg-neutral-50/50 disabled:border-transparent transition-all" />
                                                </div>
                                                <div className="grid grid-cols-[280px_1fr] items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Organisation Jurisdiction</p>
                                                    <Input disabled={!isEditing} value={orgJurisdiction} onChange={(e) => setOrgJurisdiction(e.target.value)} placeholder="e.g. Kenya" className="max-w-md h-11 bg-white border-neutral-200 rounded-xl disabled:bg-neutral-50/50 disabled:border-transparent transition-all" />
                                                </div>
                                                <div className="grid grid-cols-[280px_1fr] items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Company Registration Number</p>
                                                    <Input disabled={!isEditing} value={orgRegistrationNumber} onChange={(e) => setOrgRegistrationNumber(e.target.value)} placeholder="e.g. 01234567" className="max-w-md h-11 bg-white border-neutral-200 rounded-xl disabled:bg-neutral-50/50 disabled:border-transparent transition-all" />
                                                </div>
                                                <div className="grid grid-cols-[280px_1fr] items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Official Email</p>
                                                    <Input disabled={!isEditing} value={orgOfficialEmail} onChange={(e) => setOrgOfficialEmail(e.target.value)} placeholder="e.g. info@company.com" className="max-w-md h-11 bg-white border-neutral-200 rounded-xl disabled:bg-neutral-50/50 disabled:border-transparent transition-all" />
                                                </div>
                                                <div className="grid grid-cols-[280px_1fr] items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Postal Code</p>
                                                    <Input disabled={!isEditing} value={orgPostalCode} onChange={(e) => setOrgPostalCode(e.target.value)} placeholder="e.g. 00100" className="max-w-md h-11 bg-white border-neutral-200 rounded-xl disabled:bg-neutral-50/50 disabled:border-transparent transition-all" />
                                                </div>
                                                <div className="grid grid-cols-[280px_1fr] items-center py-3">
                                                    <p className="text-sm font-medium text-neutral-600">Company Website</p>
                                                    <Input disabled={!isEditing} value={orgWebsite} onChange={(e) => setOrgWebsite(e.target.value)} placeholder="e.g. https://company.com" className="max-w-md h-11 bg-white border-neutral-200 rounded-xl disabled:bg-neutral-50/50 disabled:border-transparent transition-all" />
                                                </div>
                                            </div>

                                            <Separator className="mt-10 text-black " />

                                            <div className="space-y-1 mt-3">
                                                <span className="text-md font-bold text-neutral-900 pt-5">Branding</span>
                                                <div className="grid grid-cols-[280px_1fr] items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Organisation Logo</p>
                                                    <div className="flex items-center gap-2">
                                                        <Avatar>
                                                            <AvatarImage
                                                                src={orgLogoUrl || "https://github.com/shadcn.png"}
                                                                alt="Organisation Logo"
                                                            />
                                                            <AvatarFallback>{orgName?.substring(0, 2).toUpperCase() || "ORG"}</AvatarFallback>
                                                        </Avatar>
                                                        <Button disabled={!isEditing} className="bg-white hover:bg-blue-100  text-xs text-blue-500 disabled:opacity-0 transition-all">
                                                            Upload
                                                        </Button>
                                                        <Button disabled={!isEditing} className="bg-white hover:bg-red-100 text-xs text-red-500 disabled:opacity-0 transition-all">
                                                            Remove
                                                        </Button>
                                                    </div>
                                                </div>
                                                <div className="grid grid-cols-[280px_1fr] items-center py-3">
                                                    <p className="text-sm font-medium text-neutral-600">Organisation Signature</p>
                                                    <Input disabled={!isEditing} placeholder="Upload Signature" className="max-w-md h-11 bg-white border-neutral-200 rounded-xl disabled:bg-neutral-50/50 disabled:border-transparent transition-all" />
                                                </div>
                                            </div>

                                            <Separator className="mt-10 text-black " />

                                            <div className="space-y-1 mt-3">
                                                <span className="text-md font-bold text-neutral-900 pt-5"> Localization</span>
                                                <div className="grid grid-cols-[280px_1fr] items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Organisation Timezone</p>
                                                    <Input disabled={!isEditing} placeholder="GMT+5:30" className="max-w-md h-11 bg-white border-neutral-200 rounded-xl disabled:bg-neutral-50/50 disabled:border-transparent transition-all" />
                                                </div>
                                                <div className="grid grid-cols-[280px_1fr] items-center py-3">
                                                    <p className="text-sm font-medium text-neutral-600">Date Format</p>
                                                    <Input disabled={!isEditing} placeholder="dd/mm/yyyy" className="max-w-md h-11 bg-white border-neutral-200 rounded-xl disabled:bg-neutral-50/50 disabled:border-transparent transition-all" />
                                                </div>
                                                <div className="grid grid-cols-[280px_1fr] items-center py-3">
                                                    <p className="text-sm font-medium text-neutral-600">Default Language</p>
                                                    <Input disabled={!isEditing} placeholder="English" className="max-w-md h-11 bg-white border-neutral-200 rounded-xl disabled:bg-neutral-50/50 disabled:border-transparent transition-all" />
                                                </div>
                                            </div>

                                            {isEditing && (
                                                <div className="flex justify-end pt-10">
                                                    <Button disabled={isSavingOrg} onClick={handleSaveOrg} className="bg-black hover:bg-neutral-800 text-white rounded-xl px-12 py-3 text-sm font-bold shadow-xl shadow-black/10 active:scale-95 transition-all">
                                                        {isSavingOrg ? "Saving..." : "Save Changes"}
                                                    </Button>
                                                </div>
                                            )}

                                            <Separator className="mt-10 text-black " />
                                        </div>
                                    )}

                                    {activeSection === "User and Access Management" && (
                                        <div className="space-y-6">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <h3 className="text-lg font-bold text-neutral-900">User Management</h3>
                                                    <p className="text-sm text-neutral-500">Manage your team members and their access levels.</p>
                                                </div>
                                                <Dialog>
                                                    <DialogTrigger asChild>
                                                        <Button className="bg-[#1a1a1a] hover:bg-neutral-800 text-white rounded-xl px-6 font-semibold shadow-md active:scale-95 transition-all">
                                                            Add User
                                                        </Button>
                                                    </DialogTrigger>
                                                    <DialogContent className="sm:max-w-[425px] p-0 overflow-hidden rounded-[24px] bg-white border-0 shadow-2xl">
                                                        <DialogTitle className="pl-5 pt-5">Invite User</DialogTitle>
                                                        {/* Top Invite Search Bar */}
                                                        <div className="p-4 flex items-center justify-between gap-3 bg-white">
                                                            <div className="flex-1 bg-white border border-neutral-200 rounded-xl px-3 py-2 flex items-center shadow-sm focus-within:border-neutral-300 transition-colors">
                                                                <input
                                                                    type="text"
                                                                    placeholder="Email, name..."
                                                                    className="w-full text-sm outline-none bg-transparent placeholder:text-neutral-400 font-medium"
                                                                    value={inviteEmail}
                                                                    onChange={(e) => setInviteEmail(e.target.value)}
                                                                />
                                                            </div>
                                                            <Select value={inviteRole} onValueChange={setInviteRole}>
                                                                <SelectTrigger className="w-[110px] h-[38px] border-neutral-200 rounded-xl bg-white shadow-sm font-semibold text-[13px] border-0 focus:ring-0">
                                                                    <SelectValue placeholder="Select Role" />
                                                                </SelectTrigger>
                                                                <SelectContent className="rounded-xl">
                                                                    <SelectItem value="admin">Admin</SelectItem>
                                                                    <SelectItem value="manager">Manager</SelectItem>
                                                                    <SelectItem value="member">Member</SelectItem>
                                                                    <SelectItem value="legalreviewer">Legal Reviewer</SelectItem>
                                                                    <SelectItem value="client">Client</SelectItem>
                                                                </SelectContent>
                                                            </Select>

                                                        </div>

                                                        {/* Emails displays section */}
                                                        <div className="p-5 border-t border-neutral-100/60 bg-white max-h-[300px] overflow-y-auto">
                                                            <h4 className="text-[12px] font-medium text-blac mb-4">Search results</h4>
                                                            {isSearching ? (
                                                                <div className="flex justify-center py-4">
                                                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-neutral-900"></div>
                                                                </div>
                                                            ) : searchResults.length > 0 ? (
                                                                <div className="space-y-4">
                                                                    {searchResults.map((user) => (
                                                                        <div
                                                                            key={user.id}
                                                                            className="flex items-center justify-between group cursor-pointer hover:bg-neutral-50 p-2 rounded-xl transition-all"
                                                                            onClick={() => setInviteEmail(user.email)}
                                                                        >
                                                                            <div className="flex items-center gap-3">
                                                                                <Avatar className="w-[38px] h-[38px] shadow-sm">
                                                                                    <AvatarImage src={user.avatar} />
                                                                                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                                                                </Avatar>
                                                                                <div>
                                                                                    <p className="text-[14px] font-bold text-neutral-900 leading-snug">{user.name}</p>
                                                                                    <p className="text-[13px] text-neutral-400 font-medium">{user.email}</p>
                                                                                </div>
                                                                            </div>
                                                                            <Button variant="ghost" size="sm" className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:bg-blue-50">Select</Button>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            ) : inviteEmail.length >= 2 ? (
                                                                <p className="text-center py-4 text-sm text-neutral-500">No users found.</p>
                                                            ) : (
                                                                <p className="text-center py-4 text-sm text-neutral-500">Start typing to search users...</p>
                                                            )}

                                                            <div className="flex justify-center pt-5">
                                                                <Button
                                                                    onClick={handleInviteUser}
                                                                    disabled={inviteLoading || !inviteEmail}
                                                                    className="bg-[#242424] hover:bg-black text-white h-[38px] px-5 rounded-xl text-[13px] w-40 transition-all shrink-0"
                                                                >
                                                                    {inviteLoading ? "..." : "Invite"}
                                                                </Button>
                                                            </div>
                                                        </div>







                                                    </DialogContent>
                                                </Dialog>
                                            </div>

                                            <div className="bg-white border border-neutral-100 rounded-lg overflow-hidden  shadow-xs">
                                                <table className="w-full text-left border-collapse">
                                                    <thead>
                                                        <tr className=" border-b border-neutral-100">
                                                            <th className="px-6 py-4 text-xs font-bold ">User</th>
                                                            <th className="px-6 py-4 text-xs font-bold ">Role</th>
                                                            <th className="px-6 py-4 text-xs font-bold ">Status</th>
                                                            <th className="px-6 py-4 text-xs font-bold text-right">Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-neutral-50">
                                                        {orgUsers.length === 0 && orgInvitations.length === 0 && dummyUsers.map((user) => (
                                                            <tr key={user.id} className="group hover:bg-neutral-50/30 transition-colors">
                                                                <td className="px-6 py-4">
                                                                    <div className="flex items-center gap-3">
                                                                        <Avatar className="h-9 w-9 border border-neutral-100">
                                                                            <AvatarImage src={user.avatar} />
                                                                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                                                        </Avatar>
                                                                        <div>
                                                                            <p className="text-sm font-semibold text-neutral-900">{user.name}</p>
                                                                            <p className="text-xs text-neutral-400">{user.email}</p>
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td className="px-6 py-4">
                                                                    <span className="text-xs font-medium text-neutral-600 bg-neutral-100 px-2.5 py-1 rounded-lg">
                                                                        {user.role}
                                                                    </span>
                                                                </td>
                                                                <td className="px-6 py-4">
                                                                    <div className="flex items-center gap-2">
                                                                        <div className={cn(
                                                                            "h-1.5 w-1.5 rounded-full",
                                                                            user.status === "Active" ? "bg-emerald-500" : "bg-neutral-300"
                                                                        )} />
                                                                        <span className={cn(
                                                                            "text-xs font-semibold",
                                                                            user.status === "Active" ? "text-emerald-600" : "text-neutral-400"
                                                                        )}>{user.status}</span>
                                                                    </div>
                                                                </td>
                                                                <td className="px-6 py-4 text-right"></td>
                                                            </tr>
                                                        ))}
                                                        {orgUsers.map((user) => (
                                                            <tr key={user.id} className="group hover:bg-neutral-50/30 transition-colors">
                                                                <td className="px-6 py-4">
                                                                    <div className="flex items-center gap-3">
                                                                        <Avatar className="h-9 w-9 border border-neutral-100">
                                                                            <AvatarImage src={user.avatar} />
                                                                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                                                        </Avatar>
                                                                        <div>
                                                                            <p className="text-sm font-semibold text-neutral-900">{user.name}</p>
                                                                            <p className="text-xs text-neutral-400">{user.email}</p>
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td className="px-6 py-4">
                                                                    <span className="text-xs font-medium text-neutral-600 bg-neutral-100 px-2.5 py-1 rounded-lg uppercase">
                                                                        {user.role}
                                                                    </span>
                                                                </td>
                                                                <td className="px-6 py-4">
                                                                    <div className="flex items-center gap-2">
                                                                        <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                                                        <span className="text-xs font-semibold text-emerald-600">Active</span>
                                                                    </div>
                                                                </td>
                                                                <td className="px-6 py-4 text-right">
                                                                    <DropdownMenu>
                                                                        <DropdownMenuTrigger asChild>
                                                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-400 hover:text-neutral-900 rounded-lg">
                                                                                <MoreVertical size={16} />
                                                                            </Button>
                                                                        </DropdownMenuTrigger>
                                                                        <DropdownMenuContent align="end" className="w-48 rounded-xl shadow-xl border-neutral-100">
                                                                            <DropdownMenuGroup>
                                                                                <DropdownMenuItem className="gap-2 py-2.5 cursor-pointer">
                                                                                    <Search size={14} className="text-neutral-400" />
                                                                                    <span>View details</span>
                                                                                </DropdownMenuItem>
                                                                            </DropdownMenuGroup>
                                                                            <DropdownMenuSeparator />
                                                                            <DropdownMenuItem className="gap-2 py-2.5 cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50">
                                                                                <Trash size={14} className="text-red-500" />
                                                                                <span>Remove Member</span>
                                                                            </DropdownMenuItem>
                                                                        </DropdownMenuContent>
                                                                    </DropdownMenu>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                        {orgInvitations.map((invite) => (
                                                            <tr key={invite.id} className="group hover:bg-neutral-50/30 transition-colors">
                                                                <td className="px-6 py-4">
                                                                    <div className="flex items-center gap-3">
                                                                        <Avatar className="h-9 w-9 border border-neutral-100 opacity-50">
                                                                            <AvatarFallback>{invite.email.charAt(0).toUpperCase()}</AvatarFallback>
                                                                        </Avatar>
                                                                        <div>
                                                                            <p className="text-sm font-semibold text-neutral-400 italic">Pending Invitation</p>
                                                                            <p className="text-xs text-neutral-400">{invite.email}</p>
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td className="px-6 py-4">
                                                                    <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg uppercase">
                                                                        {invite.role}
                                                                    </span>
                                                                </td>
                                                                <td className="px-6 py-4">
                                                                    <div className="flex items-center gap-2">
                                                                        <div className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                                                                        <span className="text-xs font-semibold text-amber-600">Invited</span>
                                                                    </div>
                                                                </td>
                                                                <td className="px-6 py-4 text-right">
                                                                    <div className="flex items-center justify-end gap-2">
                                                                        <Button
                                                                            variant="ghost"
                                                                            size="sm"
                                                                            className="text-xs text-blue-500 hover:text-blue-600 hover:bg-blue-50 font-bold"
                                                                            onClick={() => {
                                                                                const link = `${window.location.origin}/form?token=${invite.id}`; // using ID as placeholder or token if available
                                                                                // Note: In our current main.py, invitation_id is used for cancellation
                                                                                // but tokens are used for acceptance. I'll use a better approach:
                                                                                // I'll ensure the backend returns the token in the list if needed,
                                                                                // but for this UI I'll use the ID which we are using as a reference.
                                                                                navigator.clipboard.writeText(`${window.location.origin}/form?token=${invite.token || invite.id}`);
                                                                                toast.success("Invite link copied!");
                                                                            }}
                                                                        >
                                                                            Copy Link
                                                                        </Button>
                                                                        <Button
                                                                            variant="ghost"
                                                                            size="sm"
                                                                            className="text-xs text-red-500 hover:text-red-600 hover:bg-red-50 font-bold"
                                                                            onClick={() => handleCancelInvitation(invite.id)}
                                                                        >
                                                                            Cancel
                                                                        </Button>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>

                                            <Separator className="mt-10" />


                                            <div className="space-y-4 mt-6">
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <h4 className="text-md font-bold text-neutral-900">Custom Roles</h4>
                                                        <p className="text-sm text-neutral-500">Define standard role profiles for your organization.</p>
                                                    </div>
                                                    <Button variant="outline" className="rounded-xl border-neutral-200">
                                                        Create Role
                                                    </Button>
                                                </div>

                                                <div className="grid sm:grid-cols-2 gap-4">
                                                    {roles.map((role) => {
                                                        const isActive = selectedRole === role.title;
                                                        return (
                                                            <button
                                                                key={role.title}
                                                                onClick={() => setSelectedRole(role.title)}
                                                                className={cn(
                                                                    "p-4 rounded-2xl border text-left transition-all group",
                                                                    isActive
                                                                        ? "border-black bg-white border"
                                                                        : "border-neutral-100 bg-white hover:border-blue-200 hover:shadow-sm"
                                                                )}
                                                            >
                                                                <div className="flex items-center gap-3 mb-2">
                                                                    <div className={cn(
                                                                        "h-8 w-8 rounded-xl flex items-center justify-center transition-colors",
                                                                        isActive ? "bg-black text-white" : "bg-neutral-50 group-hover:bg-neutral-100 text-neutral-400 group-hover:text-blue-600"
                                                                    )}>
                                                                        <role.icon size={16} />
                                                                    </div>
                                                                    <span className={cn(
                                                                        "font-semibold text-sm transition-colors",
                                                                        isActive ? "text-black" : "text-neutral-900"
                                                                    )}>{role.displayName}</span>
                                                                </div>
                                                                <p className={cn(
                                                                    "text-xs transition-colors leading-relaxed",
                                                                    isActive ? "text-black" : "text-neutral-500"
                                                                )}>{role.desc}</p>
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                            </div>

                                            <Separator className="mt-10" />

                                            <div className="space-y-6 mt-6 pb-20">
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <h4 className="text-md font-bold text-neutral-900 flex items-center gap-2">
                                                            <ShieldCheck className="h-5 w-5 text-blue-600" />
                                                            Permission Controls
                                                        </h4>
                                                        <p className="text-sm text-neutral-500 mt-1">Configuring permissions for <span className="text-blue-600 font-semibold">{selectedRole}</span>.</p>
                                                    </div>
                                                    <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                                                        Reset to Defaults
                                                    </Button>
                                                </div>

                                                <div className="space-y-1 bg-white border border-neutral-100 rounded-3xl p-6 shadow-sm shadow-neutral-100/50">
                                                    {permissionControls.map((perm) => (
                                                        <div key={perm.id} className="flex items-center justify-between py-4 border-b border-neutral-50 last:border-0 group">
                                                            <div className="space-y-0.5">
                                                                <label htmlFor={perm.id} className="text-sm font-semibold text-neutral-900 group-hover:text-blue-600 transition-colors cursor-pointer">{perm.label}</label>
                                                                <p className="text-xs text-neutral-400">{perm.desc}</p>
                                                            </div>
                                                            <div className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full bg-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 has-[:checked]:bg-blue-600 group">
                                                                <input
                                                                    type="checkbox"
                                                                    id={perm.id}
                                                                    className="peer sr-only"
                                                                    checked={selectedRole === 'admin' ? true : (rolePermissions[selectedRole] || []).includes(perm.id)}
                                                                    disabled={selectedRole === 'admin'}
                                                                    onChange={() => togglePermission(selectedRole, perm.id)}
                                                                />
                                                                <span className="pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform peer-checked:translate-x-5 ml-0.5" />
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>


                                        </div>
                                    )}

                                    {activeSection === "Contract Governance" && (
                                        <div className="space-y-10">
                                            {/* Approval Workflows */}
                                            <div className="space-y-6">
                                                <div>
                                                    <h3 className="text-lg font-bold text-neutral-900">Approval Workflows</h3>
                                                    <p className="text-sm text-neutral-500">Configure how contracts move through your organization.</p>
                                                </div>

                                                <div className="relative flex items-center justify-between p-8 bg-neutral-50/50 rounded-[32px] border border-neutral-100/50 overflow-x-auto scrollbar-hide">
                                                    {flowStages.map((stage, idx) => (
                                                        <div key={stage.id} className="flex items-center group shrink-0">
                                                            <div className="flex flex-col items-center gap-3">
                                                                <div className="h-12 w-12 rounded-2xl bg-white border border-neutral-100 flex items-center justify-center shadow-sm group-hover:border-blue-200 transition-all">
                                                                    <stage.icon size={20} className="text-neutral-400 group-hover:text-blue-500 transition-colors" />
                                                                </div>
                                                                <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-widest">{stage.label}</span>
                                                            </div>
                                                            {idx < flowStages.length - 1 && (
                                                                <div className="mx-6 text-neutral-200">
                                                                    <ChevronRight size={20} className="opacity-50" />
                                                                </div>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>

                                                <div className="space-y-0 text-sm">
                                                    {[
                                                        { id: "multi-step", label: "Multi-step approvals", desc: "Require sequences of approvals from multiple departments.", checked: true },
                                                        { id: "parallel", label: "Parallel approvals", desc: "Allow multiple reviewers to approve contracts simultaneously.", checked: false },
                                                        { id: "auto-approval", label: "Auto-approval rules", desc: "Automatically approve contracts that meet specific low-risk criteria.", checked: false },
                                                    ].map((config) => (
                                                        <div key={config.id} className="grid grid-cols-[280px_1fr] items-center py-5 border-b border-neutral-50 last:border-0 group">
                                                            <div className="space-y-0.5">
                                                                <p className="font-semibold text-neutral-900 group-hover:text-blue-600 transition-colors">{config.label}</p>
                                                                <p className="text-xs text-neutral-400 leading-relaxed max-w-[240px]">{config.desc}</p>
                                                            </div>
                                                            <div className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full bg-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 has-[:checked]:bg-blue-600">
                                                                <input
                                                                    type="checkbox"
                                                                    className="peer sr-only"
                                                                    defaultChecked={config.checked}
                                                                />
                                                                <span className="pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform peer-checked:translate-x-5 ml-0.5" />
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <Separator className="mt-10" />

                                            {/* Contract Lifecycle Rules */}
                                            <div className="space-y-6">
                                                <div>
                                                    <h3 className="text-lg font-bold text-neutral-900">Contract Lifecycle Rules</h3>
                                                    <p className="text-sm text-neutral-500">Define how contracts should be handled as they approach key dates.</p>
                                                </div>

                                                <div className="space-y-0 border border-neutral-100 rounded-3xl bg-white p-6 shadow-sm shadow-neutral-100/50">
                                                    <div className="grid grid-cols-[280px_1fr] items-center py-5 border-b border-neutral-50">
                                                        <div className="space-y-0.5">
                                                            <p className="text-sm font-semibold text-neutral-900">Auto reminders</p>
                                                            <p className="text-xs text-neutral-400">Send alerts for upcoming expiries or renewals.</p>
                                                        </div>
                                                        <div className="flex items-center gap-6">
                                                            <div className="flex items-center gap-2">
                                                                <input type="checkbox" id="expiry-rem" className="h-4 w-4 accent-blue-600 border-neutral-200 rounded" defaultChecked />
                                                                <label htmlFor="expiry-rem" className="text-xs text-neutral-600 font-medium cursor-pointer">Expiry</label>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <input type="checkbox" id="renewal-rem" className="h-4 w-4 accent-blue-600 border-neutral-200 rounded" defaultChecked />
                                                                <label htmlFor="renewal-rem" className="text-xs text-neutral-600 font-medium cursor-pointer">Renewal</label>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="grid grid-cols-[280px_1fr] items-center py-5 border-b border-neutral-50">
                                                        <p className="text-sm font-semibold text-neutral-900">Renewal type</p>
                                                        <Select defaultValue="manual">
                                                            <SelectTrigger className="w-48 h-10 rounded-xl border-neutral-200 bg-neutral-50/50">
                                                                <SelectValue placeholder="Renewal type" />
                                                            </SelectTrigger>
                                                            <SelectContent className="rounded-xl border-neutral-100 shadow-xl">
                                                                <SelectItem value="manual" className="text-xs cursor-pointer">Manual Renewal</SelectItem>
                                                                <SelectItem value="auto" className="text-xs cursor-pointer">Auto-Renew</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                    </div>

                                                    <div className="grid grid-cols-[280px_1fr] items-center py-5">
                                                        <p className="text-sm font-semibold text-neutral-900">Grace periods</p>
                                                        <div className="flex items-center gap-3">
                                                            <Input type="number" defaultValue="30" className="w-[80px] h-10 rounded-xl border-neutral-200 bg-neutral-50/50 pl-4 pr-1 text-sm font-semibold" />
                                                            <span className="text-xs font-semibold text-neutral-400 uppercase tracking-widest pt-1">Days</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <Separator className="mt-10" />

                                            {/* Custom Flow Builder */}
                                            <div className="space-y-6 pb-20">
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <h3 className="text-lg font-bold text-neutral-900">Step-by-Step Approval Builder</h3>
                                                        <p className="text-sm text-neutral-500">Define bespoke approval sequences for specific projects.</p>
                                                    </div>
                                                    <Button onClick={addStep} className="bg-white hover:bg-blue-50 text-blue-600 border border-blue-100 rounded-xl px-4 py-2 text-xs font-bold">
                                                        + Add Approval Stage
                                                    </Button>
                                                </div>

                                                <div className="bg-neutral-50/30 border border-neutral-100/50 rounded-[32px] p-8 space-y-8">
                                                    <div className="flex items-center gap-4">
                                                        <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Apply to Context:</p>
                                                        <Select value={selectedTemplateId || ""} onValueChange={setSelectedTemplateId}>
                                                            <SelectTrigger className="w-64 h-10 rounded-xl border-neutral-200 bg-white shadow-sm">
                                                                <SelectValue placeholder="Select Template" />
                                                            </SelectTrigger>
                                                            <SelectContent className="rounded-xl border-neutral-100 shadow-xl">
                                                                {availableTemplates.map((t) => (
                                                                    <SelectItem key={t.id} value={t.id} className="text-xs">{t.name}</SelectItem>
                                                                ))}
                                                            </SelectContent>
                                                        </Select>
                                                    </div>

                                                    <div className="relative space-y-4">
                                                        {customFlowSteps.length > 1 && (
                                                            <div className="absolute left-[23px] top-4 bottom-4 w-0.5 bg-dashed border-l-2 border-dashed border-neutral-200" />
                                                        )}
                                                        <AnimatePresence mode="popLayout">
                                                            {customFlowSteps.map((step, index) => (
                                                                <motion.div
                                                                    key={step.id}
                                                                    layout
                                                                    initial={{ opacity: 0, x: -20 }}
                                                                    animate={{ opacity: 1, x: 0 }}
                                                                    exit={{ opacity: 0, scale: 0.95 }}
                                                                    className="relative flex items-center gap-6 group"
                                                                >
                                                                    <div className="z-10 h-12 w-12 rounded-2xl bg-white border-2 border-blue-500 flex items-center justify-center shadow-lg shadow-blue-100/50">
                                                                        <span className="text-lg font-black text-blue-600">{index + 1}</span>
                                                                    </div>

                                                                    <div className="flex-1 flex items-center gap-4 p-4 bg-white border border-neutral-100 rounded-2xl shadow-sm group-hover:border-blue-200 transition-all">
                                                                        <div className="flex-1">
                                                                            <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Approver Stage</p>
                                                                            <Select value={step.role} onValueChange={(val) => updateStepRole(step.id, val)}>
                                                                                <SelectTrigger className="border-none bg-transparent h-6 p-0 text-sm font-semibold text-neutral-900 focus:ring-0">
                                                                                    <SelectValue />
                                                                                </SelectTrigger>
                                                                                <SelectContent className="rounded-xl border-neutral-100">
                                                                                    {roles.map((r) => (
                                                                                        <SelectItem key={r.title} value={r.title} className="text-xs">{r.title}</SelectItem>
                                                                                    ))}
                                                                                    <SelectItem value="Admin" className="text-xs">System Admin</SelectItem>
                                                                                    <SelectItem value="CEO" className="text-xs">Chief Executive Officer</SelectItem>
                                                                                    <SelectItem value="Client" className="text-xs">Client</SelectItem>
                                                                                </SelectContent>
                                                                            </Select>
                                                                        </div>
                                                                        {customFlowSteps.length > 1 && (
                                                                            <Button
                                                                                variant="ghost"
                                                                                size="icon"
                                                                                onClick={() => removeStep(step.id)}
                                                                                className="h-8 w-8 text-neutral-300 hover:text-red-500 hover:bg-red-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                                                                            >
                                                                                <Trash size={16} />
                                                                            </Button>
                                                                        )}
                                                                    </div>
                                                                </motion.div>
                                                            ))}
                                                        </AnimatePresence>
                                                    </div>

                                                    <div className="flex justify-end pt-4 border-t border-neutral-100">
                                                        <Button
                                                            onClick={handleSaveWorkflow}
                                                            disabled={isSavingGovernance || !selectedTemplateId}
                                                            className="bg-black hover:bg-white hover:border-black hover:text-black text-white rounded-xl px-8 py-2.5 text-xs font-bold transition-all active:scale-95"
                                                        >
                                                            {isSavingGovernance ? "Saving..." : "Save"}
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {activeSection === "Billing and Subscription" && (
                                        <div className="space-y-10">



                                            <div className="space-y-6">
                                                <div>
                                                    <h3 className="text-lg font-bold text-neutral-900">Finance Settings</h3>
                                                    <p className="text-sm text-neutral-500">Set up your organisation finance settings.</p>
                                                </div>


                                                <div className="flex items-center justify-between">
                                                    <div>

                                                        <p className="text-md font-bold">Default Currency</p>
                                                    </div>
                                                    <div className="flex items-center ">
                                                        <Select>
                                                            <SelectTrigger className="w-64 h-10  border-neutral-200 bg-white shadow-sm">
                                                                <SelectValue placeholder="KES" />
                                                            </SelectTrigger>
                                                            <SelectContent className=" border-neutral-100 shadow-sm" defaultValue="KES">
                                                                <SelectItem value="KES" className="text-xs">KES</SelectItem>
                                                                <SelectItem value="USD" className="text-xs">USD</SelectItem>
                                                                <SelectItem value="EUR" className="text-xs">EUR</SelectItem>
                                                                <SelectItem value="GBP" className="text-xs">GBP</SelectItem>
                                                                <SelectItem value="JPY" className="text-xs">JPY</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                    </div>

                                                </div>

                                            </div>

                                            <Separator className="mt-10" />

                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <h3 className="text-lg font-bold text-neutral-900">Plans</h3>
                                                    <p className="text-sm text-neutral-500">Manage your plan and subscription.</p>
                                                </div>
                                                <div className="flex items-center gap-6">
                                                    <span className="text-sm font-semibold text-neutral-900">Free Plan</span>
                                                    <Button variant="outline" className=" text-xs text-neutral-900 rounded-xl px-6">
                                                        Upgrade
                                                    </Button>
                                                </div>

                                            </div>





                                            <Separator className="mt-10" />

                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <h3 className="text-lg font-bold text-neutral-900">Invoices</h3>
                                                    <p className="text-sm text-neutral-500">Manage your invoices.</p>
                                                </div>
                                                <div className="flex items-center gap-6">
                                                    <Button variant="outline" className=" text-xs text-neutral-900 rounded-xl px-6">
                                                        View
                                                    </Button>
                                                    <Button variant="outline" className=" text-xs text-neutral-900 rounded-xl px-6">
                                                        Download
                                                    </Button>
                                                </div>

                                            </div>


                                        </div>
                                    )}


                                    {activeSection === "Notifications and Alerts" && (
                                        <div className="space-y-10">
                                            {/* Notification Channels */}
                                            <div className="space-y-6">
                                                <div>
                                                    <h3 className="text-lg font-bold text-neutral-900">Notification Channels</h3>
                                                    <p className="text-sm text-neutral-500">Choose how you want to receive alerts.</p>
                                                </div>

                                                <div className="space-y-0  border border-neutral-100 rounded-3xl bg-white p-6 shadow-sm shadow-neutral-100/50">
                                                    {[
                                                        { id: "email-notif", label: "Email Notifications", desc: "Receive detailed alerts directly to your inbox." },
                                                        { id: "mobile-notif", label: "Mobile Notifications", desc: "Get push notifications on your mobile device." },
                                                    ].map((channel) => (
                                                        <div key={channel.id} className="grid grid-cols-[280px_1fr] items-center py-5 border-b border-neutral-50 last:border-0 group">
                                                            <div className="space-y-0.5">
                                                                <p className="text-sm font-semibold text-neutral-900 group-hover:text-blue-600 transition-colors">{channel.label}</p>
                                                                <p className="text-xs text-neutral-400">{channel.desc}</p>
                                                            </div>
                                                            <div className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full bg-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 has-[:checked]:bg-blue-600">
                                                                <input
                                                                    type="checkbox"
                                                                    id={channel.id}
                                                                    className="peer sr-only"
                                                                    defaultChecked
                                                                />
                                                                <span className="pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform peer-checked:translate-x-5 ml-0.5" />
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <Separator className="mt-10" />

                                            {/* Event Alerts */}
                                            <div className="space-y-6 pb-20">
                                                <div>
                                                    <h3 className="text-lg font-bold text-neutral-900">Event Alerts</h3>
                                                    <p className="text-sm text-neutral-500">Select which specific actions trigger a notification.</p>
                                                </div>

                                                <div className="space-y-0 border border-neutral-100 rounded-3xl bg-white p-6 shadow-sm shadow-neutral-100/50">
                                                    {[
                                                        { id: "contract-assigned", label: "Contract assigned", desc: "When a new contract is assigned to you for review or drafting." },
                                                        { id: "approval-requested", label: "Approval requested", desc: "When your sign-off or approval is needed on a contract stage." },
                                                        { id: "signed-notif", label: "Signed notification", desc: "When all parties have successfully signed a contract." },
                                                        { id: "expiry-reminders", label: "Expiry reminders", desc: "Periodic alerts as contracts approach their termination date." },
                                                    ].map((alert) => (
                                                        <div key={alert.id} className="grid grid-cols-[280px_1fr] items-center py-5 border-b border-neutral-50 last:border-0 group">
                                                            <div className="space-y-0.5">
                                                                <p className="text-sm font-semibold text-neutral-900 group-hover:text-blue-600 transition-colors">{alert.label}</p>
                                                                <p className="text-xs text-neutral-400">{alert.desc}</p>
                                                            </div>
                                                            <div className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full bg-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 has-[:checked]:bg-blue-600">
                                                                <input
                                                                    type="checkbox"
                                                                    id={alert.id}
                                                                    className="peer sr-only"
                                                                    defaultChecked
                                                                />
                                                                <span className="pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform peer-checked:translate-x-5 ml-0.5" />
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                                <div className="flex justify-end pt-4">
                                                    <Button className="bg-black hover:bg-neutral-800 text-white rounded-xl px-8 py-2.5 text-xs font-bold transition-all active:scale-95">
                                                        Save Preferences
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    )}


                                    {activeSection === "Security and Compliance" && (
                                        <div>
                                            <div className="space-y-1">
                                                <span className="text-sm font-semibold text-neutral-900 mb-2">Audit Logs</span>
                                                <div className="grid grid-cols-2 items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Logins</p>
                                                    <Button variant="outline" size="sm" className="w-fit">
                                                        <Download /> Download
                                                    </Button>
                                                </div>

                                                <div className="grid grid-cols-2 items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Contract Creations</p>
                                                    <Button variant="outline" size="sm" className="w-fit">
                                                        <Download /> Download
                                                    </Button>
                                                </div>


                                                <div className="grid grid-cols-2 items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Approvals and Signatures</p>
                                                    <Button variant="outline" size="sm" className="w-fit">
                                                        <Download /> Download
                                                    </Button>
                                                </div>


                                                <div className="grid grid-cols-2 items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">User Invites</p>
                                                    <Button variant="outline" size="sm" className="w-fit">
                                                        <Download /> Download
                                                    </Button>
                                                </div>
                                            </div>

                                            <Separator className="my-10" />

                                            <div className="space-y-1">
                                                <span className="text-sm font-semibold text-neutral-900 mb-2">Audit Settings</span>
                                                <div className="grid grid-cols-2 items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Log Retention period</p>
                                                    <Select>
                                                        <SelectTrigger className="w-[180px]">
                                                            <SelectValue placeholder="Select period" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectGroup>
                                                                <SelectItem value="30">30 days</SelectItem>
                                                                <SelectItem value="60">60 days</SelectItem>
                                                                <SelectItem value="90">90 days</SelectItem>
                                                            </SelectGroup>
                                                        </SelectContent>
                                                    </Select>
                                                </div>

                                                <div className="grid grid-cols-2 items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Export Logs</p>
                                                    <Select>
                                                        <SelectTrigger className="w-[180px]">
                                                            <SelectValue placeholder="Select Format" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectGroup>
                                                                <SelectItem value="pdf">PDF</SelectItem>
                                                                <SelectItem value="csv">CSV</SelectItem>
                                                                <SelectItem value="json">JSON</SelectItem>
                                                            </SelectGroup>
                                                        </SelectContent>
                                                    </Select>
                                                </div>


                                                <div className="grid grid-cols-2 items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Filter Logs by:</p>
                                                    <Select>
                                                        <SelectTrigger className="w-[180px]">
                                                            <SelectValue placeholder="Select action" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectGroup>
                                                                <SelectItem value="user">User</SelectItem>
                                                                <SelectItem value="contract">Contract</SelectItem>
                                                                <SelectItem value="approval">Approval</SelectItem>
                                                            </SelectGroup>
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                            </div>

                                            <Separator className="my-10" />

                                            <div className="space-y-1">
                                                <span className="text-sm font-semibold text-neutral-900 mb-2">Legal Documents</span>
                                                <div className="grid grid-cols-2 items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Terms of Service</p>
                                                    <div className="flex items-center gap-2">
                                                        <Button variant="outline" size="sm" className="w-fit">
                                                            <Download /> Download
                                                        </Button>
                                                        <Button variant="outline" size="sm" className="w-fit">
                                                            <Eye /> View
                                                        </Button>
                                                    </div>

                                                </div>

                                                <div className="grid grid-cols-2 items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Privacy Policy</p>
                                                    <div className="flex items-center gap-2">
                                                        <Button variant="outline" size="sm" className="w-fit">
                                                            <Download /> Download
                                                        </Button>
                                                        <Button variant="outline" size="sm" className="w-fit">
                                                            <Eye /> View
                                                        </Button>
                                                    </div>
                                                </div>


                                                <div className="grid grid-cols-2 items-center py-3 border-b border-neutral-100/50">
                                                    <p className="text-sm font-medium text-neutral-600">Approvals and Signatures</p>
                                                    <div className="flex items-center gap-2">
                                                        <Button variant="outline" size="sm" className="w-fit">
                                                            <Download /> Download
                                                        </Button>
                                                        <Button variant="outline" size="sm" className="w-fit">
                                                            <Eye /> View
                                                        </Button>

                                                    </div>

                                                </div>



                                            </div>


                                        </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}