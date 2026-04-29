import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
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
    ShieldCheck
} from "lucide-react";

// Sample Data
const profileInfo = [
    { label: "Full Name", value: "Alvin Wambia", icon: User },
    { label: "Phone", value: "+254 790321900", icon: Mail },
    { label: "Gender", value: "Male", icon: User },
    { label: "Organization Email", value: "wambiaAlvin@gmail.com", icon: Mail },
    { label: "Current Organization", value: "Alvin Agencies", icon: Building2 },
    { label: "Date of Birth", value: "14.02.2005", icon: CheckCircle2 },
];

const contractInfo = [
    { label: "Legal Entity", value: "Alvin Agencies", icon: Building2 },
    { label: "Registration No.", value: "+254 790321900", icon: ShieldCheck },
    { label: "Type", value: "Ltd Company", icon: Building2 },
    { label: "Official Email", value: "alvinagencies@gmail.com", icon: Mail },
    { label: "Status", value: "Active", icon: ShieldCheck },
    { label: "Founded", value: "14.02.2005", icon: CheckCircle2 },
];

const activities = [
    { type: "Approval", title: "Contract Approved by Legal Team", time: "5m ago", icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" /> },
    { type: "Draft", title: "Contract Sent to Client", time: "12m ago", icon: <Mail className="w-4 h-4 text-blue-500" /> },
    { type: "Notification", title: "User Requesting Access", time: "30m ago", icon: <BookUser className="w-4 h-4 text-neutral-500" /> },
];

export default function DashboardPage() {
    return (
        <div className="flex h-screen bg-neutral-50 font-sans antialiased text-neutral-900 overflow-hidden">

            <Sidebar />

            <main className="flex-1 flex flex-col min-w-0 h-full">
                {/* --- Shared Global Header --- */}
                <Header title="User Profile" />

                {/* --- Scrollable Content --- */}
                <div className="flex-1 overflow-y-auto p-8 space-y-8">

                    {/* Welcome Banner / Overview */}
                    <div className="flex flex-col md:flex-row items-end justify-between gap-6 pb-2">
                        <div className="space-y-1">
                            <h2 className="text-3xl font-black tracking-tight text-neutral-900">Account Overview</h2>
                            <p className="text-sm text-neutral-500">Manage your personal identity and organization settings.</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <Button className="bg-neutral-900 text-white hover:bg-neutral-700 h-10 px-6 rounded-xl font-semibold text-sm shadow-xl shadow-neutral-200  tracking-wide">
                                Edit Profile
                            </Button>
                            <Button variant="outline" className="border-neutral-200 text-neutral-600 hover:bg-white h-10 w-10 px-0 rounded-xl">
                                <MoreVertical size={18} />
                            </Button>
                        </div>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Left: Info Cards */}
                        <div className="flex-1 space-y-8">
                            <Card className="border-none shadow-sm shadow-neutral-100 rounded-3xl overflow-hidden bg-white group">
                                <div className="h-1 " />
                                <CardHeader className="p-8 pb-3 pt-2">
                                    <CardTitle className="text-md   tracking-widest  flex items-center gap-2">
                                        <User className="h-4 w-4 text-blue-500" />
                                        Personal Information
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-8 pt-0">
                                    <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
                                        {profileInfo.map((info) => (
                                            <div key={info.label} className="space-y-2">
                                                <p className="text-sm font-bold text-neutral-400  tracking-widest">{info.label}</p>
                                                <div className="flex items-center gap-3">
                                                    <div className="h-8 w-8 rounded-lg bg-neutral-50 border border-neutral-100 flex items-center justify-center">
                                                        <info.icon size={14} className="text-neutral-400" />
                                                    </div>
                                                    <p className="font-semibold text-sm text-neutral-800">{info.value}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-none shadow-sm shadow-neutral-100 rounded-3xl overflow-hidden bg-white group">
                                <div className="h-1 " />
                                <CardHeader className="p-8 pb-3 pt-2">
                                    <CardTitle className="text-md font-black  tracking-widest  flex items-center gap-2">
                                        <Building2 className="h-4 w-4 text-emerald-500" />
                                        <span className="font-bold">Contract & Company Details</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-8 pt-0">
                                    <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
                                        {contractInfo.map((info) => (
                                            <div key={info.label} className="space-y-2">
                                                <p className="text-sm font-bold text-neutral-400  tracking-widest">{info.label}</p>
                                                <div className="flex items-center gap-3">
                                                    <div className="h-8 w-8 rounded-lg bg-neutral-50 border border-neutral-100 flex items-center justify-center">
                                                        <info.icon size={14} className="text-neutral-400" />
                                                    </div>
                                                    <p className="font-semibold text-sm text-neutral-800">{info.value}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Right: Shortcuts & Activities */}
                        <aside className="w-full lg:w-[420px] space-y-8">
                            <Card className="border-none shadow-sm shadow-neutral-100 rounded-3xl bg-white overflow-hidden p-8 pt-6">
                                <Tabs defaultValue="notifications" className="w-full">
                                    <TabsList variant="line" className=" " defaultValue="notifications" >
                                        <TabsTrigger value="notifications" className="">Activities</TabsTrigger>
                                        <TabsTrigger value="approvals" className="">Approvals</TabsTrigger>
                                        <TabsTrigger value="drafts" className="">Drafts</TabsTrigger>
                                    </TabsList>

                                    <TabsContent value="notifications" className="pt-8 space-y-6">
                                        <div className="space-y-5">
                                            {activities.map((act, i) => (
                                                <div key={i} className="flex gap-4 items-start group">
                                                    <div className="h-10 w-10 shrink-0 rounded-2xl bg-neutral-50 border border-neutral-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                                                        {act.icon}
                                                    </div>
                                                    <div className="flex-1 min-w-0 pt-0.5">
                                                        <p className="text-[13px] font-bold text-neutral-900 leading-tight group-hover:text-blue-600 transition-colors">{act.title}</p>
                                                        <div className="flex items-center gap-2 mt-1">
                                                            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{act.type}</span>
                                                            <span className="text-[10px] text-neutral-300">•</span>
                                                            <span className="text-[10px] text-neutral-400">{act.time}</span>
                                                        </div>
                                                    </div>
                                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-300 hover:text-neutral-600 rounded-lg">
                                                        <ChevronRight size={14} />
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="pt-4">
                                            <Button className="w-full bg-neutral-900 text-white rounded-2xl py-6 font-black text-xs uppercase tracking-widest shadow-xl shadow-neutral-100 hover:scale-[1.02] transition-transform">
                                                Go to Messages
                                            </Button>
                                        </div>
                                    </TabsContent>
                                </Tabs>
                            </Card>

                            {/* Help Center Shortcut */}
                            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-8 text-white relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-150 transition-transform">
                                    <Building2 size={120} />
                                </div>
                                <h3 className="text-xl font-black mb-2 relative z-10">Need Help?</h3>
                                <p className="text-indigo-100 text-xs font-semibold mb-6 relative z-10 leading-relaxed">Our legal support team is available 24/7 for contract consultations.</p>
                                <Button className="bg-white text-indigo-600 hover:bg-neutral-100 rounded-xl px-6 font-bold text-xs uppercase tracking-widest relative z-10">
                                    Contact Support
                                </Button>
                            </div>
                        </aside>
                    </div>

                </div>
            </main>
        </div>
    );
}