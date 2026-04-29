"use client";

import { useState } from "react";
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

    { label: "All Contracts", href: "#", active: true },
    { label: "Requests", href: "#" },
    { label: "Approvals", href: "#", },
    { label: "Clauses", href: "#", },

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

    const creationSteps = [
        "Contract Details",
        "Contract Content",
        "Parties and Signatories",
        "Approval Workflow",
        "Attachments",
        "Review and Send",
    ];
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

                                    {activeSection === "All Contracts" && (
                                        <div className="space-y-6">
                                            <div className="flex items-center justify-between bg-white border border-neutral-100 p-8 rounded-[32px] shadow-sm shadow-neutral-100/50">
                                                <div className="relative w-96">
                                                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-300" />
                                                    <Input placeholder="Search all agreements..." className="h-12 pl-12 rounded-xl border-neutral-200 bg-neutral-50/20 text-xs" />
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <Button variant="outline" className="rounded-xl border-neutral-100 h-8 px-4 text-xs font-semibold">Filter</Button>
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