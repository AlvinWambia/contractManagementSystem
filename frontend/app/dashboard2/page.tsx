"use client";

import {
    Bell,
    ShieldAlert,
    Ticket,
    Scale,
    HelpCircle,
    BookOpen,
    Search,
    ChevronRight,
    User,
    ClipboardList,
    BookUser,
    ClipboardCheck
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const sidebarLinks = [
    { label: "Dashboard", href: "#", active: true },
    { label: "Settings", href: "#" },
    { label: "Notifications", href: "#" },
    { label: "Profile", href: "#" },
    { label: "Support Center", href: "#", },
    { label: "Become a Host", href: "#" },
    { label: "Terms of Services", href: "#" },

];

const stats = [
    { title: "Drafted Contracts", value: 90, icon: <ClipboardList className="w-10 h-10 text-green-500" /> },
    { title: "Contract Templates", value: 20, icon: <BookUser className="w-10 h-10 text-amber-500" /> },
    { title: "Approved Contracts", value: 35, icon: <ClipboardCheck className="w-10 h-10 text-blue-500" /> },
];

const supportItems = [
    {
        icon: ShieldAlert,
        title: "Safety Center",
        description: "Get in touch incase of immediate danger.",
        linkText: "Call emergency services.",
        href: "#",
        iconBg: "bg-rose-50 text-rose-500",
    },
    {
        icon: Ticket,
        title: "Ticket Support",
        description: "Reach out to our dedicated support team.",
        linkText: "Reply within 24hrs.",
        href: "#",
        iconBg: "bg-blue-50 text-blue-500",
    },
    {
        icon: Scale,
        title: "Dispute and Insurance",
        description: "Manage trip disputes and insurance claims.",
        linkText: null,
        href: "#",
        iconBg: "bg-amber-50 text-amber-500",
    },
    {
        icon: BookOpen,
        title: "How LuxGo Works",
        description: "Rent homes & cars your next trip. Host to earn an extra income!",
        linkText: null,
        href: "#",
        iconBg: "bg-violet-50 text-violet-500",
    },
    {
        icon: HelpCircle,
        title: "Frequently Asked Questions",
        description: "Search frequently asked questions about LuxGo.",
        linkText: null,
        href: "#",
        iconBg: "bg-emerald-50 text-emerald-500",
    },
];

export default function SettingsPage() {
    const [search, setSearch] = useState("");

    return (
        <div className="min-h-screen bg-white font-sans text-neutral-800">
            {/* Navbar */}
            <header className="mx-auto border-b border-neutral-200 sticky top-0 bg-white z-20">
                <div className=" mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <span className="font-bold text-sm text-neutral-900 flex items-center gap-1">
                            <span className="text-violet-600">▲</span> contract.io
                        </span>
                        <nav className="hidden md:flex items-center gap-6">
                            {["Dashboard", "Contracts", "Approvals", "Settings"].map((item) => (
                                <Link
                                    key={item}
                                    href="#"
                                    className="text-xs text-neutral-600 hover:text-neutral-900 transition-colors"
                                >
                                    {item}
                                </Link>
                            ))}
                        </nav>
                    </div>
                    <div className="flex items-center gap-3 right">
                        <Button variant="ghost" size="sm" className="text-xs gap-1.5 h-7 text-neutral-600">
                            <User className="h-3.5 w-3.5" />
                            Ask A.I
                        </Button>
                        <Bell className="h-4 w-4 text-neutral-500 cursor-pointer hover:text-neutral-900 transition-colors" />
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="rounded-full">
                                    <Avatar>
                                        <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
                                        <AvatarFallback>CN</AvatarFallback>
                                    </Avatar>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-32 text-sm">
                                <DropdownMenuGroup>
                                    <DropdownMenuItem className="text-sm">Profile</DropdownMenuItem>
                                    <DropdownMenuItem className="text-sm">Billing</DropdownMenuItem>
                                    <DropdownMenuItem className="text-sm">Settings</DropdownMenuItem>
                                </DropdownMenuGroup>
                                <DropdownMenuSeparator />
                                <DropdownMenuGroup>
                                    <DropdownMenuItem variant="destructive" className="text-sm">Log out</DropdownMenuItem>
                                </DropdownMenuGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </header>

            <div className="max-w-6xl mx-auto px-6 py-8">
                <h1 className="text-2xl font-bold text-neutral-900 mb-7">Dashboard</h1>

                <div className="flex gap-10">
                    {/* Sidebar */}
                    <aside className="w-44 shrink-0 space-y-0.5">
                        {sidebarLinks.map(({ label, href, active }) => (
                            <Link
                                key={label}
                                href={href}
                                className={cn(
                                    "block text-xs py-1.5 px-2 rounded-lg transition-colors",
                                    active
                                        ? "font-semibold text-neutral-900 bg-neutral-100"
                                        : "text-neutral-500 hover:text-neutral-800 hover:bg-neutral-50"
                                )}
                            >
                                {label}
                            </Link>
                        ))}
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1 min-w-0">
                        <div className="mb-6">
                            <h2 className="text-base font-bold text-neutral-900">Dashboard</h2>
                            <p className="text-xs text-neutral-500 mt-0.5">
                                Get an overview of what's happening with your contracts.

                            </p>
                        </div>

                        {/* Search */}
                        <div className="relative mb-6">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                            <Input
                                placeholder="Search here"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-9 h-10 text-sm bg-white border-neutral-200 rounded-xl shadow-none focus-visible:ring-1 focus-visible:ring-neutral-300"
                            />
                        </div>

                        <div>
                            <div className="grid md:grid-cols-3 gap-6 my-10 mx-10">
                                {stats.map((stat) => (
                                    <Card key={stat.title} className="shadow shadow-lg rounded-3xl overflow-hidden relative">
                                        <div className="absolute inset-0 pointer-events-none" />
                                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 z-10">
                                            <CardTitle className="text-sm font-medium text-slate-500">{stat.title}</CardTitle>
                                        </CardHeader>
                                        <CardContent className="flex items-end justify-between z-10">
                                            <div className="text-2xl font-bold tracking-tight">{stat.value}</div>
                                            {stat.icon}
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>

                        {/* Support Items */}

                    </main>
                </div>
            </div>
        </div>
    );
}