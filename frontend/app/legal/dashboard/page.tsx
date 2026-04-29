"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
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
import Link from "next/link";

import { motion, AnimatePresence } from "framer-motion";
import {
    Bell,
    BookUser,
    CheckCircle2,
    ChevronRight,
    ClipboardCheck,
    Mail,
    MoreVertical,
    Search,
    User,
    Building2,
    ShieldCheck,
    ClipboardList,
    Target,
    ChevronLeft,
    FileText,
    ArrowUpRight,
    Pencil,
    TrendingUp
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
    { label: "Dashboard", href: "#" },
    { label: "Personal Information", href: "#" },
    { label: "Contract & Company Details", href: "#" },
    { label: "Support Center", href: "#", },

];


// Mock data for the carousel
const approvalWorkflows = [
    { stage: 'Drafting', user: 'JD (You)', task: 'Finalize terms' },
    { stage: 'Internal Review', user: 'ML (Legal)', task: 'Compliance check' },
    { stage: 'Exec Approval', user: 'ST (VP)', task: 'Sign-off' },
    { stage: 'Counterparty', user: 'AP (Client)', task: 'Review' },
];

const activities = [
    { type: "Approval", title: "Contract Approved by Legal Team", time: "5m ago", icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" /> },
    { type: "Draft", title: "Contract Sent to Client", time: "12m ago", icon: <Mail className="w-4 h-4 text-blue-500" /> },
    { type: "Notification", title: "User Requesting Access", time: "30m ago", icon: <BookUser className="w-4 h-4 text-neutral-500" /> },
];

const dueContractsQueue = [
    { title: "NDA Contract", time: "2 days left", avatar: "https://github.com/shadcn.png" },
    { title: "Service Agreement", time: "5 hrs left", avatar: "https://i.pravatar.cc/150?u=5" },
    { title: "Employment Contract", time: "1 day left", avatar: "https://i.pravatar.cc/150?u=8" },
];

export default function DashboardPage() {
    const router = useRouter();
    const [search, setSearch] = useState("");
    const [activeSection, setActiveSection] = useState("Personal Information");
    const [loading, setLoading] = useState(true);
    const [userProfile, setUserProfile] = useState<any>(null);
    const [organization, setOrganization] = useState<any>(null);

    const [carouselIndex, setCarouselIndex] = useState(0);
    const [dueContractIndex, setDueContractIndex] = useState(0);

    const nextSlide = () => {
        setCarouselIndex((prev) => (prev + 1) % approvalWorkflows.length);
    };

    const prevSlide = () => {
        setCarouselIndex((prev) => (prev - 1 + approvalWorkflows.length) % approvalWorkflows.length);
    };

    useEffect(() => {
        const timer = setInterval(() => {
            setDueContractIndex((prev) => (prev + 1) % dueContractsQueue.length);
        }, 3500);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data: { user } } = await supabase.auth.getUser();
                if (!user) return;

                // Fetch profile
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', user.id)
                    .single();

                setUserProfile({
                    email: user.email,
                    full_name: user.user_metadata?.full_name || profile?.full_name || "Unknown User",
                    ...profile
                });

                // Fetch membership and organization
                const { data: membership } = await supabase
                    .from('organization_members')
                    .select('organization_id, role')
                    .eq('user_id', user.id)
                    .single();

                if (membership) {
                    const { data: orgData } = await supabase
                        .from('organizations')
                        .select('*')
                        .eq('id', membership.organization_id)
                        .single();
                    setOrganization({ ...orgData, role: membership.role });
                }
            } catch (err) {
                console.error("Error loading dashboard data:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center font-sans bg-white">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
                    <p className="text-sm font-bold text-slate-400">Loading your workspace...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen  font-sans antialiased text-neutral-900 overflow-auto">

            <Sidebar />

            <main className="flex-1 flex flex-col min-w-0 h-full">
                {/* --- Shared Global Header --- */}
                <Header title="Legal Reviewer Dashboard" />

                {/* --- Scrollable Content --- */}
                <div className="flex ">


                    <div className="flex gap-10">
                        {/* Sidebar */}
                        <aside className="w-56 shrink-0 space-y-1 mt-8 ml-8">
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

                                    {activeSection === "Dashboard" && (
                                        <div className="space-y-10 pb-10 pr-2">
                                            {/* Local Top Nav */}


                                            {/* Top Grid */}
                                            <div className="grid grid-cols-12 gap-6 items-stretch min-h-[340px]">
                                                {/* Column 1 */}
                                                <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
                                                    <div className="grid grid-cols-2 gap-6 h-36">
                                                        {/* Today's Earning */}
                                                        <div className="bg-white rounded-[24px] p-5 shadow-sm border border-neutral-100 flex flex-col justify-between h-full">
                                                            <div>
                                                                <p className="text-[10px] text-neutral-400 font-bold mb-1">Contract Statistics</p>
                                                                <div className="text-2xl font-black text-neutral-900">25</div>
                                                            </div>
                                                            <div className="relative w-full h-10 mt-auto">
                                                                <svg viewBox="0 0 100 40" className="w-full h-full preserve-aspect-ratio-none">
                                                                    <path d="M 5 35 L 25 15 L 45 25 L 80 5 L 95 10" fill="none" stroke="#0f766e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <circle cx="95" cy="10" r="2.5" fill="white" stroke="#0f766e" strokeWidth="1.5" />
                                                                    <circle cx="5" cy="35" r="2.5" fill="white" stroke="#0f766e" strokeWidth="1.5" />
                                                                </svg>
                                                            </div>
                                                        </div>
                                                        {/* Demographics */}
                                                        <div className="bg-neutral-800 rounded-[24px] p-5 shadow-sm flex flex-col items-center justify-center h-full text-neutral-900 text-center">
                                                            <p className="text-[11px] font-bold mb-1 text-white">Active Contracts</p>
                                                            <div className="text-3xl font-black text-white">20</div>
                                                        </div>
                                                    </div>
                                                    {/* 20% OFF Card */}
                                                    <div className="bg-white border border-neutral-100 shadow-sm rounded-[24px] p-6 shadow-sm flex-1 flex flex-col relative overflow-hidden text-white min-h-[160px]">
                                                        <div className="relative z-10 w-[60%] flex flex-col h-full justify-center">
                                                            <h3 className="text-3xl text-black font-black tracking-tight mb-1">20% OFF</h3>
                                                            <p className="text-[11px] font-medium text-black/80 mb-4">On your first booking</p>
                                                            <button className="flex items-center w-max text-[10px] font-bold border border-black/30 px-3 py-1.5 rounded-full hover:bg-white/10 transition mt-auto">
                                                                <span className="text-black/60 ml-2 font-normal text-[9px] ">NEWBIE20</span> <span className="text-black/60 ml-2 font-normal text-[9px] border-l border-black/20 pl-2">COPY CODE</span>
                                                            </button>
                                                        </div>
                                                        {/* Illus placeholder */}
                                                    </div>
                                                </div>

                                                {/* Column 2 (Image) */}
                                                <div className="col-span-12 lg:col-span-5 rounded-[24px] overflow-hidden relative min-h-[340px]">
                                                    <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover" />
                                                    <div className="absolute inset-0 bg-white/20 mix-blend-overlay" />
                                                    <button className="absolute top-5 right-5 w-10 h-10 bg-white/95 backdrop-blur rounded-full flex items-center justify-center shadow-md hover:bg-white transition group z-10">
                                                        <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 transition-colors" />
                                                    </button>
                                                </div>

                                                {/* Column 3 */}
                                                <div className="col-span-12 lg:col-span-3 flex flex-col gap-6">
                                                    {/* Receipt Stacking Card */}
                                                    <div className="group relative bg-white rounded-[24px] shadow-sm border border-neutral-100 p-6 flex flex-col h-[55%] z-10 cursor-default">
                                                        <div className="flex justify-between items-start mb-6">
                                                            <div>
                                                                <p className="text-[9px] text-neutral-400 font-bold">Contract Dues Today</p>
                                                                <div className="text-xl font-bold text-neutral-900 mt-0.5">20</div>
                                                            </div>
                                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1" />
                                                        </div>

                                                        {/* Center popping overlapping box - Appears on Hover */}
                                                        <div className="absolute top-[45%] right-[-15px] w-[110%] bg-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-[16px] border border-dashed border-neutral-200 p-4 z-20 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-300 ease-out">
                                                            <div className="flex justify-between items-center">
                                                                <div>
                                                                    <p className="text-[10px] text-neutral-800 font-bold">Today's Requests</p>
                                                                    <p className="text-xl font-bold text-[#026262] leading-tight">2</p>
                                                                </div>
                                                                <div className="w-3 h-3 rounded-full border-[3px] border-[#026262] bg-white" />
                                                            </div>
                                                        </div>

                                                        <div className="mt-auto border-t border-dashed border-neutral-200 pt-4 relative z-10">
                                                            <div className="flex justify-between items-end">
                                                                <div>
                                                                    <p className="text-[9px] text-neutral-400 font-bold mb-0.5">Total Balance</p>
                                                                    <div className="text-xl font-bold text-neutral-900">$2M</div>
                                                                </div>
                                                                <div className="w-1.5 h-1.5 rounded-full bg-pink-500 mb-1" />
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Due Contracts */}
                                                    <div className="bg-white rounded-[24px] text-white flex-1 flex flex-col justify-between overflow-hidden relative min-h-[140px] shadow-sm border border-neutral-100">
                                                        <AnimatePresence mode="wait">
                                                            <motion.div
                                                                key={dueContractIndex}
                                                                initial={{ opacity: 0, x: 20 }}
                                                                animate={{ opacity: 1, x: 0 }}
                                                                exit={{ opacity: 0, x: -20 }}
                                                                transition={{ duration: 0.4 }}
                                                                className="absolute inset-0 p-6 flex flex-col justify-between"
                                                            >
                                                                <div>
                                                                    <div className="flex justify-between items-start">
                                                                        <h3 className="font-semibold text-black">Due Contracts</h3>
                                                                    </div>
                                                                    <p className="text-[11px] font-bold text-black ">{dueContractsQueue[dueContractIndex].title}</p>
                                                                    <p className="text-[9px] font-medium text-blue-300">{dueContractsQueue[dueContractIndex].time}</p>
                                                                    <div className="w-8 h-[3px] bg-white/30 rounded mt-2" />
                                                                </div>
                                                                <div className="flex justify-between items-center mt-2 mb-2">
                                                                    <div className="flex -space-x-1.5">
                                                                        <Avatar className="w-8 h-8 border-2 border-neutral-200">
                                                                            <AvatarImage src={dueContractsQueue[dueContractIndex].avatar} />
                                                                        </Avatar>
                                                                        <div className="w-8 h-8 border-2 border-neutral-200 bg-white text-black rounded-full flex items-center justify-center text-[9px] font-black">
                                                                            08
                                                                        </div>
                                                                    </div>
                                                                    <button className="w-8 h-8 bg-blue-300 rounded-full flex items-center justify-center shadow-md hover:scale-105 transition-transform z-10 relative">
                                                                        <ArrowUpRight className="w-3.5 h-3.5 text-neutral-900" />
                                                                    </button>
                                                                </div>
                                                            </motion.div>
                                                        </AnimatePresence>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Bottom Part - Active Bookings */}
                                            <div className="pt-6">
                                                <div className="flex justify-between items-center mb-6">
                                                    <h2 className="text-2xl font-medium text-neutral-800 tracking-tight">Active Contracts</h2>
                                                    <button className="font-semibold text-[13px] flex items-center gap-1 hover:opacity-80 transition">
                                                        Check All <ChevronRight className="w-4 h-4" />
                                                    </button>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    {/* Card 1 */}
                                                    <div className="bg-white rounded-[28px] p-6 shadow-sm border border-neutral-100/80 relative">

                                                        <h3 className="text-[17px] font-bold text-neutral-900 pr-12">NDA Contract</h3>
                                                        <p className="text-[11px] text-neutral-400 font-medium mt-1">12/5/26 - 12/10/26</p>

                                                        <div className="flex gap-2 mt-4">
                                                            <span className="text-[10px] font-bold text-red-500 bg-red-50 px-2.5 py-1 rounded-md">Almost Due</span>
                                                        </div>

                                                        <div className="flex justify-between items-center mt-6">
                                                            <div className="flex -space-x-2">
                                                                <Avatar className="w-8 h-8 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/150?u=1" /></Avatar>
                                                                <Avatar className="w-8 h-8 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/150?u=2" /></Avatar>
                                                                <div className="w-8 h-8 border-2 border-white bg-black text-white rounded-full flex items-center justify-center text-[10px] font-bold">
                                                                    +9
                                                                </div>
                                                            </div>
                                                            <div className="flex gap-3">
                                                                <button className="w-9 h-9 rounded-full border-2 border-neutral-100 flex items-center justify-center text-[#026262] hover:bg-neutral-50 transition"><Pencil className="w-3.5 h-3.5" /></button>
                                                                <button className="w-9 h-9 rounded-full bg-black flex items-center justify-center text-white hover:opacity-90 transition"><ArrowUpRight className="w-4 h-4" /></button>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Card 2 */}
                                                    <div className="bg-white rounded-[28px] p-6 shadow-sm border border-neutral-100/80 relative">

                                                        <h3 className="text-[17px] font-bold text-neutral-900 pr-12">External Contract</h3>
                                                        <p className="text-[11px] text-neutral-400 font-medium mt-1">11/5/26 - 12/9/26</p>

                                                        <div className="flex gap-2 mt-4">
                                                            <span className="text-[10px] font-bold text-green-500 bg-green-50 px-2.5 py-1 rounded-md">Active</span>
                                                        </div>

                                                        <div className="flex justify-between items-center mt-6">
                                                            <div className="flex -space-x-2">
                                                                <Avatar className="w-8 h-8 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/150?u=3" /></Avatar>
                                                                <Avatar className="w-8 h-8 border-2 border-white"><AvatarImage src="https://i.pravatar.cc/150?u=4" /></Avatar>
                                                                <div className="w-8 h-8 border-2 border-white bg-black text-white rounded-full flex items-center justify-center text-[10px] font-bold">
                                                                    +2
                                                                </div>
                                                            </div>
                                                            <div className="flex gap-3">
                                                                <button className="w-9 h-9 rounded-full border-2 border-neutral-100 flex items-center justify-center text-[#026262] hover:bg-neutral-50 transition"><Pencil className="w-3.5 h-3.5" /></button>
                                                                <button className="w-9 h-9 rounded-full bg-black flex items-center justify-center text-white hover:opacity-90 transition"><ArrowUpRight className="w-4 h-4" /></button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {activeSection === "Personal Information" && (
                                        <div className="bg-white border border-neutral-100 rounded-[32px] p-10 shadow-sm shadow-neutral-100/30">
                                            <div className="flex gap-12">
                                                {/* Left Profile Section */}
                                                <div className="flex flex-col items-center w-64 shrink-0 text-center">
                                                    <div className="h-32 w-32 rounded-full overflow-hidden mb-6 border-4 border-neutral-50 shadow-inner">
                                                        <Avatar className="h-full w-full">
                                                            <AvatarImage src={userProfile?.avatar_url || "https://github.com/shadcn.png"} />
                                                            <AvatarFallback>{userProfile?.full_name?.substring(0, 2).toUpperCase()}</AvatarFallback>
                                                        </Avatar>
                                                    </div>
                                                    <h3 className="text-sm font-bold text-neutral-900 mb-1">{userProfile?.full_name}</h3>
                                                    <p className="text-xs text-neutral-400 mb-6 font-medium">{userProfile?.email}</p>
                                                    <Button
                                                        onClick={() => router.push('/settings?section=Personal Information')}
                                                        variant="outline"
                                                        className="rounded-full border-black text-black border-1 hover:bg-black/5 px-8 font-bold h-10"
                                                    >
                                                        Edit Profile
                                                    </Button>
                                                </div>

                                                {/* Divider */}
                                                <div className="w-[1px] bg-neutral-100 self-stretch" />

                                                {/* Right Info Grid */}
                                                <div className="flex-1 grid grid-cols-3 gap-y-10 gap-x-8 py-4">
                                                    {[
                                                        { label: "Sex", value: userProfile?.gender || "Not Specified" },
                                                        { label: "Phone", value: userProfile?.phoneNumber?.toString() || "Not Specified" },
                                                        { label: "Status", value: "Active" },
                                                        { label: "Department", value: organization?.role || "Member" },
                                                        { label: "Registered Date", value: userProfile?.created_at ? new Date(userProfile?.created_at).toLocaleDateString() : "Just Now" },

                                                    ].map((item) => (
                                                        <div key={item.label} className="space-y-1.5">
                                                            <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">{item.label}</p>
                                                            <p className="text-sm font-bold text-neutral-900">{item.value}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {activeSection === "Contract & Company Details" && (
                                        <div className="bg-white border border-neutral-100 rounded-[32px] p-10 shadow-sm shadow-neutral-100/30">
                                            <div className="flex gap-12">
                                                {/* Left Profile Section */}
                                                <div className="flex flex-col items-center w-64 shrink-0 text-center">
                                                    <div className="h-32 w-32 rounded-2xl overflow-hidden mb-6 bg-neutral-50 flex items-center justify-center p-6 border border-neutral-100 relative">
                                                        {organization?.logo_url ? <img src={organization.logo_url} className="absolute inset-0 w-full h-full object-cover" /> : <Building2 className="w-full h-full text-neutral-300 relative z-10" />}
                                                    </div>
                                                    <h3 className="text-sm font-bold text-neutral-900 mb-1">{organization?.name || "No Organization"}</h3>
                                                    <p className="text-xs text-neutral-400 mb-6 font-medium">{organization?.official_email || "N/A"}</p>

                                                </div>

                                                {/* Divider */}
                                                <div className="w-[1px] bg-neutral-100 self-stretch" />

                                                {/* Right Info Grid */}
                                                <div className="flex-1 grid grid-cols-3 gap-y-10 gap-x-8 py-4">
                                                    {[
                                                        { label: "Legal Entity", value: organization?.name || "N/A" },
                                                        { label: "Registration No.", value: organization?.registration_number || "N/A" },
                                                        { label: "Type", value: organization?.org_structure || "N/A" },
                                                        { label: "Status", value: "Active" },
                                                        { label: "Founded", value: organization?.year_established || "N/A" },
                                                        { label: "Jurisdiction", value: organization?.jurisdiction || "N/A" },
                                                        { label: "Postal Code", value: organization?.postal_code || "N/A" },
                                                        { label: "Industry", value: organization?.industry || "N/A" },
                                                    ].map((item) => (
                                                        <div key={item.label} className="space-y-1.5">
                                                            <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">{item.label}</p>
                                                            <p className="text-sm font-bold text-neutral-900">{item.value}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {(activeSection === "Notifications" || activeSection === "Support Center") && (
                                        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                                            <div className="h-20 w-20 rounded-full bg-neutral-100 flex items-center justify-center">
                                                <Search className="h-8 w-8 text-neutral-300" />
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-semibold text-neutral-900">Section placeholder</h3>
                                                <p className="text-sm text-neutral-500">The content for {activeSection} is being developed.</p>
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