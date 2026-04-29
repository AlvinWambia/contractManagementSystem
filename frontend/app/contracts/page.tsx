"use client";

import { useState, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    Bell,
    BookUser,
    CheckCircle2,
    ChevronRight,
    ArrowUp,
    ClipboardCheck,
    Mail,
    MoreVertical,
    Search,
    User,
    Building2,
    ShieldCheck,
    ClipboardList,
    Download,
    Trash,
    Briefcase,
    Eye,
    Check,
    X,

} from "lucide-react";
import { mockContracts, mockApprovals } from "@/lib/data";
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
    { label: "Create Contract", href: "#", active: true },
    { label: "All Contracts", href: "#" },
    { label: "Requests", href: "#" },
    { label: "Approvals", href: "#", },
    { label: "Templates", href: "#", },

];


export default function DashboardPage() {
    const [search, setSearch] = useState("");
    const [activeSection, setActiveSection] = useState("Create Contract");
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        title: "",
        category: "NDA",
        description: "",
        effectiveDate: "",
        expiryDate: "",
        internalSignatory: "Alvin Wambia",
        externalSignatory: { name: "", email: "", role: "" },
        attachments: [],
    });

    const [orgUsers, setOrgUsers] = useState<any[]>([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch("http://localhost:8000/organization-users", {
                    credentials: 'include'
                });
                if (res.ok) {
                    const data = await res.json();
                    setOrgUsers(data.users || []);
                    // Ensure the contract creator (admin) is automatically set as internal signatory
                    const admin = data.users.find((u: any) => u.role === "admin");
                    if (admin) {
                        setFormData(prev => ({ ...prev, internalSignatory: admin.name }));
                    }
                }
            } catch (error) {
                console.error("Failed to fetch organization users", error);
            }
        };
        fetchUsers();
    }, []);

    const creationSteps = [
        "Contract Details",
        "Contract Content",
        "Parties and Signatories",
        "Approval Workflow",
        "Attachments",
        "Review and Send",
    ];

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmitContract = async () => {
        setIsSubmitting(true);
        try {
            const res = await fetch("http://localhost:8000/create-contract/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: 'include',
                body: JSON.stringify(formData)
            });

            if (!res.ok) {
                const errorData = await res.json();
                console.error("Error creating contract:", errorData);
                alert(`Failed to create contract: ${errorData.detail || "Unknown error"}`);
                setIsSubmitting(false);
                return;
            }

            const data = await res.json();
            console.log("Contract created successfully:", data);

            // Re-fetch contracts or adjust UI state here
            alert("Contract created successfully!");
            setActiveSection("All Contracts");
            setCurrentStep(1); // Reset form
            setFormData({
                title: "",
                category: "NDA",
                description: "",
                effectiveDate: "",
                expiryDate: "",
                internalSignatory: "Alvin Wambia",
                externalSignatory: { name: "", email: "", role: "" },
                attachments: [],
            });
        } catch (error) {
            console.error("Network error:", error);
            alert("Network error failed to submit form.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex h-screen  font-sans antialiased text-neutral-900 overflow-auto">

            <Sidebar />

            <main className="flex-1 flex flex-col min-w-0 h-full">
                {/* --- Shared Global Header --- */}
                <Header title="Contracts & Legal" />

                {/* --- Scrollable Content --- */}
                <div className="flex ">


                    <div className="flex gap-10">
                        {/* Sidebar */}
                        <aside className="w-56 shrink-0 space-y-1 mt-8 ml-8 sticky top-20 self-start h-fit">
                            {sidebarLinks.map(({ label, href, active }) => {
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
                                    {activeSection === "Create Contract" && (
                                        <div className="space-y-12">
                                            {/* --- Visual Stepper --- */}
                                            <div className="relative flex items-start justify-between px-4">
                                                <div className="absolute top-5 left-10 right-10 h-[2px] bg-neutral-100 -z-0" />
                                                {creationSteps.map((step, index) => {
                                                    const stepNum = index + 1;
                                                    const isActive = currentStep === stepNum;
                                                    const isCompleted = currentStep > stepNum;
                                                    return (
                                                        <div key={step} className="relative z-10 flex flex-col items-center group w-32 translate-y-[-4px]">
                                                            <div className={cn(
                                                                "h-10 w-10 rounded-full flex items-center justify-center transition-all duration-300 border-4",
                                                                isActive ? "bg-neutral-900 border-neutral-900 shadow-lg shadow-neutral-200 ring-4 ring-neutral-50" :
                                                                    isCompleted ? "bg-blue-600 border-blue-600 shadow-md shadow-blue-50" :
                                                                        "bg-neutral-100 border-white"
                                                            )}>
                                                                {isCompleted ? <CheckCircle2 size={20} className="text-white" /> : isActive ? <span className="text-sm font-black text-white">{stepNum}</span> : <div className="h-2 w-2 rounded-full bg-neutral-300" />}
                                                            </div>
                                                            <div className="mt-4 text-center space-y-1">
                                                                <p className={cn("text-[10px] font-semibold uppercase tracking-widest", isActive ? "text-neutral-900" : "text-neutral-400")}>Step {stepNum}</p>
                                                                <p className={cn("text-[11px] font-semibold leading-tight min-h-[32px] px-2", isActive ? "text-neutral-900" : "text-neutral-400")}>{step}</p>
                                                                <div className={cn("inline-block px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-tighter", isActive ? "bg-blue-50 text-blue-600" : isCompleted ? "bg-emerald-50 text-emerald-600" : "bg-neutral-50 text-neutral-400")}>{isActive ? "In Progress" : isCompleted ? "Completed" : "Pending"}</div>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>

                                            {/* --- Content Area --- */}
                                            <div className="bg-white border border-neutral-100 rounded-[32px] p-10 shadow-sm shadow-neutral-100/30 overflow-hidden">
                                                <AnimatePresence mode="wait">
                                                    <motion.div key={currentStep} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>

                                                        {currentStep === 1 && (
                                                            <div className="space-y-8">
                                                                <div className="grid grid-cols-[1fr_280px] gap-10">
                                                                    <div className="space-y-6">
                                                                        <div className="space-y-2">
                                                                            <label className="text-xs font-semibold text-neutral-900  ">Contract Title</label>
                                                                            <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="e.g. Master Services Agreement" className="h-12 rounded-xl border-neutral-200 bg-neutral-50/50 focus:bg-white transition-all text-sm font-medium" />
                                                                        </div>
                                                                        <div className="space-y-2">
                                                                            <label className="text-xs font-semibold text-neutral-900  ">Description</label>
                                                                            <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Briefly describe the purpose of this contract..." className="w-full h-32 rounded-xl border-neutral-200 bg-neutral-50/50 p-4 focus:bg-white transition-all text-sm font-medium outline-none border focus:ring-1 focus:ring-neutral-200" />
                                                                        </div>
                                                                    </div>
                                                                    <div className="space-y-6">
                                                                        <div className="space-y-2">
                                                                            <label className="text-xs font-semibold text-neutral-900  ">Project Name</label>
                                                                            <Select>
                                                                                <SelectTrigger className="h-12 rounded-xl border-neutral-200 bg-neutral-50/50 w-50">
                                                                                    <SelectValue placeholder="Optional" />
                                                                                </SelectTrigger>
                                                                                <SelectContent className="rounded-xl border-neutral-100 shadow-xl ">
                                                                                    <SelectItem value="Global Marketing Expansion">Global Marketing Expansion</SelectItem>
                                                                                    <SelectItem value="Internal HR Portal">Internal HR Portal</SelectItem>
                                                                                    <SelectItem value="Q3 Research Sandbox">Q3 Research Sandbox</SelectItem>
                                                                                </SelectContent>
                                                                            </Select>
                                                                        </div>
                                                                        <div className="space-y-2">
                                                                            <label className="text-xs font-semibold text-neutral-900  ">Contract Category</label>
                                                                            <Select value={formData.category} onValueChange={(val) => setFormData({ ...formData, category: val })}>
                                                                                <SelectTrigger className="h-12 rounded-xl border-neutral-200 bg-neutral-50/50 w-50">
                                                                                    <SelectValue placeholder="Category" />
                                                                                </SelectTrigger>
                                                                                <SelectContent className="rounded-xl border-neutral-100 shadow-xl">
                                                                                    <SelectItem value="NDA">NDA</SelectItem>
                                                                                    <SelectItem value="Services">Services</SelectItem>
                                                                                    <SelectItem value="Employment">Employment</SelectItem>
                                                                                </SelectContent>
                                                                            </Select>
                                                                        </div>
                                                                        <div className="space-y-2">
                                                                            <label className="text-xs font-semibold text-neutral-900  ">Expiry Date</label>
                                                                            <Input type="date" value={formData.expiryDate} onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })} className="h-12 rounded-xl border-neutral-200 bg-neutral-50/50 focus:bg-white transition-all text-sm font-medium" />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )}

                                                        {currentStep === 2 && (
                                                            <div className="space-y-8">
                                                                <div className="border-2 border-dashed border-neutral-100 rounded-[32px] p-20 flex flex-col items-center justify-center text-center space-y-4 hover:border-blue-200 hover:bg-blue-50/30 transition-all cursor-pointer group">
                                                                    <div className="h-16 w-16 rounded-2xl bg-neutral-50 flex items-center justify-center text-neutral-300 group-hover:text-blue-500 group-hover:bg-white transition-all shadow-sm">
                                                                        <Download size={32} />
                                                                    </div>
                                                                    <div className="space-y-1">
                                                                        <h4 className="text-sm font-semibold text-neutral-900 font-sans">Choose Contract Template</h4>
                                                                    </div>
                                                                    <Button variant="outline" className="text-xs rounded-full px-8 font-bold border-2 border-neutral-200 hover:border-blue-600 hover:text-blue-600 transition-all">Select Template</Button>
                                                                </div>
                                                            </div>
                                                        )}

                                                        {currentStep === 3 && (
                                                            <div className="space-y-8">
                                                                <div className="grid grid-cols-2 gap-8">
                                                                    <div className="bg-neutral-50/50 border border-neutral-100 p-8 rounded-[32px] space-y-6">
                                                                        <div className="flex items-center gap-3">
                                                                            <div className="h-10 w-10 rounded-xl bg-white border border-neutral-100 flex items-center justify-center">
                                                                                <Building2 size={20} className="text-neutral-400" />
                                                                            </div>
                                                                            <h4 className="text-sm font-semibold text-neutral-900">Internal Signatory</h4>
                                                                        </div>
                                                                        <div className="space-y-4">
                                                                            <Input value={formData.internalSignatory} disabled className="h-12 rounded-xl border-neutral-200 bg-white text-xs font-semibold opacity-80" />
                                                                            <p className="text-xs text-neutral-400 font-semibold">This is your primary legal representative.</p>
                                                                        </div>
                                                                    </div>
                                                                    <div className="bg-white border border-neutral-200 p-8 rounded-[32px] space-y-6 shadow-sm">
                                                                        <div className="flex items-center gap-3">
                                                                            <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center">
                                                                                <User size={20} className="text-blue-500" />
                                                                            </div>
                                                                            <h4 className="text-sm font-semibold text-neutral-900">External Counterparty</h4>
                                                                        </div>
                                                                        <div className="space-y-4">
                                                                            <Select onValueChange={(val) => {
                                                                                const selectedUser = orgUsers.find(u => u.id === val);
                                                                                if (selectedUser) {
                                                                                    setFormData({
                                                                                        ...formData,
                                                                                        externalSignatory: {
                                                                                            ...formData.externalSignatory,
                                                                                            name: selectedUser.name,
                                                                                            email: selectedUser.email
                                                                                        }
                                                                                    });
                                                                                }
                                                                            }}>
                                                                                <SelectTrigger className="h-12 rounded-xl border-neutral-200 bg-neutral-50/20 text-xs">
                                                                                    <SelectValue placeholder="Search organization members..." />
                                                                                </SelectTrigger>
                                                                                <SelectContent className="rounded-xl border-neutral-100 shadow-xl">
                                                                                    {orgUsers.map(u => (
                                                                                        <SelectItem key={u.id} value={u.id}>{u.name} ({u.email})</SelectItem>
                                                                                    ))}
                                                                                </SelectContent>
                                                                            </Select>

                                                                            <div className="relative py-2">
                                                                                <div className="absolute inset-0 flex items-center">
                                                                                    <div className="w-full border-t border-neutral-100"></div>
                                                                                </div>
                                                                                <div className="relative flex justify-center text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                                                                                    <span className="bg-white px-4">Or manual entry</span>
                                                                                </div>
                                                                            </div>

                                                                            <Input placeholder="Full Name" value={formData.externalSignatory.name} onChange={(e) => setFormData({ ...formData, externalSignatory: { ...formData.externalSignatory, name: e.target.value } })} className="h-12 rounded-xl border-neutral-200 bg-neutral-50/20 text-xs" />
                                                                            <Input placeholder="Email Address" value={formData.externalSignatory.email} onChange={(e) => setFormData({ ...formData, externalSignatory: { ...formData.externalSignatory, email: e.target.value } })} className="h-12 rounded-xl border-neutral-200 bg-neutral-50/20 text-xs" />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )}

                                                        {currentStep === 6 && (
                                                            <div className="space-y-10">
                                                                <div className="flex items-center gap-4 border-b border-neutral-100 pb-6">
                                                                    <div className="h-10 w-10 rounded-xl bg-black flex items-center justify-center text-white ">
                                                                        <ShieldCheck size={20} />
                                                                    </div>
                                                                    <div>
                                                                        <h3 className="text-lg font-semibold text-neutral-900 tracking-tight">Review & Finalize</h3>
                                                                        <p className="text-xs text-neutral-500 font-medium">Verify all details before sending the contract for signatures.</p>
                                                                    </div>
                                                                </div>
                                                                <div className="grid grid-cols-2 gap-8">
                                                                    <div className="space-y-4 bg-neutral-50/30 p-6 rounded-3xl border border-neutral-100">
                                                                        <p className="text-[10px] font-black tracking-[0.2em] text-neutral-400 uppercase">Core Information</p>
                                                                        <div className="grid grid-cols-2 gap-6">
                                                                            <div className="space-y-1"><p className="text-xs text-neutral-400 font-bold uppercase">Title</p><p className="text-sm font-bold text-neutral-900">{formData.title || "Untitled Contract"}</p></div>
                                                                            <div className="space-y-1"><p className="text-xs text-neutral-400 font-bold uppercase">Category</p><Badge variant="secondary" className="rounded-md bg-white border border-neutral-200 text-neutral-900">{formData.category}</Badge></div>
                                                                            <div className="space-y-1"><p className="text-xs text-neutral-400 font-bold uppercase">Expiry</p><p className="text-sm font-bold text-neutral-900">{formData.expiryDate || "Not Set"}</p></div>
                                                                        </div>
                                                                    </div>
                                                                    <div className="space-y-4 bg-neutral-50/30 p-6 rounded-3xl border border-neutral-100">
                                                                        <p className="text-[10px] font-black tracking-[0.2em] text-neutral-400 uppercase">Parties Involved</p>
                                                                        <div className="space-y-4">
                                                                            <div className="flex items-center gap-3"><Avatar className="h-8 w-8 border border-neutral-100"><AvatarImage src="https://github.com/shadcn.png" /><AvatarFallback>AW</AvatarFallback></Avatar><div><p className="text-xs font-bold text-neutral-900">{formData.internalSignatory}</p><p className="text-[10px] text-neutral-400 font-bold">Internal representative</p></div></div>
                                                                            <div className="flex items-center gap-3"><Avatar className="h-8 w-8 border border-neutral-100 bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-[10px] shadow-sm"><User size={14} /></Avatar><div><p className="text-xs font-bold text-neutral-900">{formData.externalSignatory.name || "External Party Name"}</p><p className="text-[10px] text-neutral-400 font-bold">External representative</p></div></div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )}

                                                        {currentStep === 4 && (
                                                            <div className="space-y-8">
                                                                <div className="flex items-center justify-between">
                                                                    <div className="space-y-1">
                                                                        <h4 className="text-lg font-bold text-neutral-900 leading-none">Select Approval Workflow</h4>
                                                                        <p className="text-sm text-neutral-400">Choose a sequence from your saved governance settings.</p>
                                                                    </div>
                                                                    <Select defaultValue="NDA">
                                                                        <SelectTrigger className="w-64 h-11 rounded-xl border-neutral-200">
                                                                            <SelectValue placeholder="Select Template" />
                                                                        </SelectTrigger>
                                                                        <SelectContent className="rounded-xl border-neutral-100 shadow-xl">
                                                                            <SelectItem value="NDA">NDA Workflow</SelectItem>
                                                                            <SelectItem value="Employment">Employment Workflow</SelectItem>
                                                                            <SelectItem value="Services">Service Level Workflow</SelectItem>
                                                                        </SelectContent>
                                                                    </Select>
                                                                </div>
                                                                <div className="bg-neutral-50/50 border border-neutral-100 rounded-[32px] p-8 space-y-6">
                                                                    <div className="relative space-y-8">
                                                                        <div className="absolute left-[23px] top-6 bottom-6 w-0.5 border-l-2 border-dashed border-neutral-200" />
                                                                        {[
                                                                            { role: "Admin", desc: "Initial verification" },
                                                                            { role: "Legal Reviewer", desc: "Clause compliance check" },
                                                                            { role: "Approver", desc: "Final signing authority" },
                                                                        ].map((stage, idx) => (
                                                                            <div key={idx} className="relative flex items-center gap-6">
                                                                                <div className="z-10 h-12 w-12 rounded-2xl bg-white border-2 border-neutral-900 flex items-center justify-center shadow-lg shadow-neutral-100">
                                                                                    <span className="text-sm font-black text-neutral-900">{idx + 1}</span>
                                                                                </div>
                                                                                <div className="flex-1 bg-white border border-neutral-100 p-4 rounded-xl shadow-sm">
                                                                                    <p className="text-xs font-bold text-neutral-900">{stage.role}</p>
                                                                                    <p className="text-[10px] text-neutral-400 font-medium uppercase tracking-widest">{stage.desc}</p>
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )}

                                                        {currentStep === 5 && (
                                                            <div className="space-y-8">
                                                                <div className="flex items-center justify-between">
                                                                    <div className="space-y-1">
                                                                        <h4 className="text-lg font-bold text-neutral-900 leading-none font-sans">Supplementary Attachments</h4>
                                                                        <p className="text-sm text-neutral-400">Add any appendices, certificates or reference documents.</p>
                                                                    </div>
                                                                    <Button variant="outline" className="rounded-xl border-black text-black border-2 h-10 font-bold px-6">
                                                                        + Add New
                                                                    </Button>
                                                                </div>
                                                                <div className="space-y-3">
                                                                    {[
                                                                        { name: "LegalEntity_Certificate.pdf", size: "1.2 MB" },
                                                                        { name: "Pricing_Schedule_V2.docx", size: "850 KB" },
                                                                    ].map((file, idx) => (
                                                                        <div key={idx} className="flex items-center justify-between p-4 bg-white border border-neutral-100 rounded-2xl hover:border-neutral-200 transition-all shadow-sm group">
                                                                            <div className="flex items-center gap-4">
                                                                                <div className="h-10 w-10 rounded-xl bg-neutral-50 flex items-center justify-center text-neutral-300 group-hover:text-neutral-900 transition-colors">
                                                                                    <Download size={20} />
                                                                                </div>
                                                                                <div>
                                                                                    <p className="text-sm font-bold text-neutral-900">{file.name}</p>
                                                                                    <p className="text-[10px] text-neutral-400 font-bold uppercase">{file.size}</p>
                                                                                </div>
                                                                            </div>
                                                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-300 hover:text-red-500 hover:bg-red-50 rounded-lg">
                                                                                <Trash size={16} />
                                                                            </Button>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        )}

                                                    </motion.div>
                                                </AnimatePresence>
                                            </div>

                                            <div className="flex items-center justify-between pt-4 pb-20">
                                                <Button variant="ghost" onClick={() => setCurrentStep(Math.max(1, currentStep - 1))} disabled={currentStep === 1} className="rounded-xl px-8 font-bold border border-transparent hover:border-neutral-100">Back</Button>
                                                <Button
                                                    disabled={isSubmitting}
                                                    onClick={() => currentStep < 6 ? setCurrentStep(currentStep + 1) : handleSubmitContract()}
                                                    className={cn("rounded-xl px-10 font-bold transition-all active:scale-95 text-xs py-3", currentStep === 6 ? "bg-emerald-600 hover:bg-emerald-700  text-white" : "bg-black hover:bg-neutral-800 shadow-neutral-100 text-white")}
                                                >
                                                    {isSubmitting ? "Submitting..." : (currentStep === 6 ? "Finalize & Send Contract" : "Next Step")}
                                                </Button>
                                            </div>
                                        </div>
                                    )}

                                    {activeSection === "All Contracts" && (
                                        <div className="space-y-6">
                                            <div className="flex items-center justify-between bg-white border border-neutral-100 p-8 rounded-[32px] shadow-sm shadow-neutral-100/50">
                                                <div className="relative w-96">
                                                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-300" />
                                                    <Input placeholder="Search all agreements..." className="h-12 pl-12 rounded-xl border-neutral-200 bg-neutral-50/20 text-xs" />
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <Button variant="outline" className="rounded-xl border-neutral-100 h-8 px-4 text-xs font-semibold">Filter</Button>
                                                    <Button onClick={() => setActiveSection("Create Contract")} className="bg-black hover:bg-neutral-800 text-white rounded-2xl h-8 px-6 text-xs font-semibold ">New Contract</Button>
                                                </div>
                                            </div>

                                            <div className="bg-white border border-neutral-100 rounded-[32px] overflow-hidden shadow-sm shadow-neutral-100/50">
                                                <table className="w-full text-left border-collapse">
                                                    <thead>
                                                        <tr className="bg-neutral-50/50 border-b border-neutral-100">
                                                            <th className="px-8 py-5 text-xs font-semibold text-neutral-400 ">Agreement Details</th>
                                                            <th className="px-8 py-5 text-xs font-semibold text-neutral-400 ">Counterparty</th>
                                                            <th className="px-8 py-5 text-xs font-semibold text-neutral-400 ">Status</th>
                                                            <th className="px-8 py-5 text-xs font-semibold text-neutral-400  text-right">Activity</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-neutral-50">
                                                        {mockContracts.map((contract, i) => (
                                                            <tr key={i} className="group hover:bg-neutral-50/20 transition-all cursor-pointer">
                                                                <td className="px-8 py-6">
                                                                    <div className="space-y-1">
                                                                        <p className="text-sm  font-semibold text-neutral-900 group-hover:text-blue-600 transition-colors ">{contract.title}</p>
                                                                        <Badge variant="outline" className="text-[9px] font-black uppercase tracking-widest bg-neutral-50 border-neutral-200 text-neutral-500 rounded-lg">{contract.category}</Badge>
                                                                    </div>
                                                                </td>
                                                                <td className="px-8 py-6">
                                                                    <div className="flex items-center gap-3">
                                                                        <Avatar className="h-8 w-8 border border-neutral-100">
                                                                            <AvatarFallback className="text-[10px] font-bold">{contract.signatory.charAt(0)}</AvatarFallback>
                                                                        </Avatar>
                                                                        <p className="text-xs font-bold text-neutral-900">{contract.signatory}</p>
                                                                    </div>
                                                                </td>
                                                                <td className="px-8 py-6">
                                                                    <div className="flex items-center gap-2">
                                                                        <div className={cn("h-1.5 w-1.5 rounded-full", contract.status === "Active" ? "bg-emerald-500" : contract.status === "Pending" ? "bg-amber-500" : "bg-red-500")} />
                                                                        <span className={cn("text-[10px] font-black uppercase tracking-tighter", contract.status === "Active" ? "text-emerald-600" : contract.status === "Pending" ? "text-amber-600" : "text-red-500")}>{contract.status}</span>
                                                                    </div>
                                                                </td>
                                                                <td className="px-8 py-6 text-right">
                                                                    <p className="text-[10px] font-bold text-neutral-400">{contract.date}</p>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    )}

                                    {activeSection === "Approvals" && (
                                        <div className="space-y-8">
                                            <div className="grid grid-cols-2 gap-8">
                                                {mockApprovals.map((approval, i) => (
                                                    <div key={i} className="bg-white border border-neutral-100 p-8 rounded-[32px] shadow-sm shadow-neutral-100/50 space-y-6 group hover:border-blue-100 transition-all">
                                                        <div className="flex items-start justify-between">
                                                            <div className="space-y-1">
                                                                <Badge className={cn("text-[9px] font-semibold px-2", approval.priority === "High" ? "bg-red-50 text-red-600 border-red-100" : "bg-neutral-50 text-neutral-500")}>{approval.priority} Priority</Badge>
                                                                <h4 className="text-sm pt-2 font-semibold text-neutral-900 ">{approval.title}</h4>
                                                            </div>
                                                            <div className="h-10 w-10 rounded-xl bg-neutral-50 flex items-center justify-center text-neutral-300 group-hover:text-blue-500 transition-all">
                                                                <ShieldCheck size={20} />
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center justify-between pt-4 border-t border-neutral-50">
                                                            <div className="flex items-center gap-3">
                                                                <Avatar className="h-8 w-8">
                                                                    <AvatarFallback className="text-[10px] bg-neutral-100 font-bold">{approval.sender.charAt(0)}</AvatarFallback>
                                                                </Avatar>
                                                                <div>
                                                                    <p className="text-xs font-bold text-neutral-900">{approval.sender}</p>
                                                                    <p className="text-[10px] text-neutral-400 font-bold ">{approval.time}</p>
                                                                </div>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <DropdownMenu>
                                                                    <DropdownMenuTrigger asChild>
                                                                        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 transition-all">
                                                                            <MoreVertical size={18} />
                                                                        </Button>
                                                                    </DropdownMenuTrigger>
                                                                    <DropdownMenuContent>
                                                                        <DropdownMenuItem>
                                                                            <Eye />
                                                                            View
                                                                        </DropdownMenuItem>
                                                                        <DropdownMenuItem>
                                                                            <Check />
                                                                            Approve
                                                                        </DropdownMenuItem>
                                                                        <DropdownMenuItem>
                                                                            <X />
                                                                            Reject
                                                                        </DropdownMenuItem>

                                                                    </DropdownMenuContent>
                                                                </DropdownMenu>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {activeSection === "Requests" && (
                                        <div className="flex flex-col items-center justify-center py-40 bg-neutral-50/50 rounded-[48px] border-2 border-dashed border-neutral-100 space-y-6">
                                            <div className="h-20 w-20 rounded-[28px] bg-white flex items-center justify-center">
                                                <Mail className="h-8 w-8 text-neutral-200" />
                                            </div>
                                            <div className="text-center space-y-2">
                                                <h3 className="text-xl font-semibold text-neutral-900  uppercase">No Open Requests</h3>
                                                <p className="text-sm text-neutral-400 max-w-xs font-medium">When users request access to specific agreements, they will appear here for your review.</p>
                                            </div>
                                        </div>
                                    )}

                                    {activeSection === "Templates" && (
                                        <div className="grid grid-cols-3 gap-6 pb-20">
                                            {[
                                                { name: "Non-Disclosure Agreement", count: 12, icon: Briefcase },
                                                { name: "Service Agreement", count: 8, icon: Building2 },
                                                { name: "Employment Contract", count: 24, icon: User },
                                            ].map((tpl, i) => (
                                                <div key={i} className=" bg-white border hover:border-neutral-200 border-neutral-100 p-6 rounded-[28px]  group transition-all cursor-pointer">
                                                    <div className=" h-10 w-10 rounded-xl bg-neutral-50  flex items-center space-x-45 justify-between  mb-4 transition-all ">

                                                        <div className="flex items-center">
                                                            <tpl.icon size={20} className="text-neutral-400 " />
                                                        </div>

                                                        <div className="flex items-center justify-end">
                                                            <DropdownMenu>
                                                                <DropdownMenuTrigger asChild>
                                                                    <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 transition-all">
                                                                        <MoreVertical size={18} />
                                                                    </Button>
                                                                </DropdownMenuTrigger>
                                                                <DropdownMenuContent>
                                                                    <DropdownMenuItem>
                                                                        <Eye />
                                                                        View
                                                                    </DropdownMenuItem>

                                                                    <DropdownMenuItem>
                                                                        <ArrowUp />
                                                                        Update
                                                                    </DropdownMenuItem>

                                                                    <DropdownMenuItem>
                                                                        <Trash />
                                                                        Delete
                                                                    </DropdownMenuItem>


                                                                </DropdownMenuContent>
                                                            </DropdownMenu>
                                                        </div>

                                                    </div>
                                                    <h5 className="text-sm font-semibold text-neutral-900  leading-tight mb-2">{tpl.name}</h5>
                                                    <p className="text-xs text-neutral-400  font-semibold ">{tpl.count} Active Uses</p>
                                                </div>
                                            ))}
                                            <button className="border-2 border-dashed border-neutral-100 rounded-[28px] p-6 flex flex-col items-center justify-center gap-2 hover:bg-neutral-50 transition-all group">
                                                <div className="h-10 w-10 rounded-full bg-neutral-100 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                                                    <span className="text-lg font-bold">+</span>
                                                </div>
                                                <span className="text-xs font-semibold text-neutral-400 ">New Template</span>
                                            </button>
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