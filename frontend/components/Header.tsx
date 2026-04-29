"use client";

import { useState, useRef, useEffect } from "react";
import {
    Search,
    Bell,
    ClipboardCheck,
    User,
    Folder,
    FileText,
    Layout,
    Command,
    X,
    ChevronRight,
    Users,
    Settings,
    CheckCheck,
    LayoutDashboard,
    Sparkles,
    Download
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { mockProjects, mockContracts, mockClients, searchablePages } from "@/lib/data";
import { supabase } from "@/lib/supabaseClient";

interface SearchResult {
    id: string;
    title: string;
    category: "Projects" | "Contracts" | "Pages" | "Settings" | "Clients";
    href: string;
    description?: string;
}

export function Header({ title = "User Profile" }: { title?: string }) {
    const [searchQuery, setSearchQuery] = useState("");
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const [results, setResults] = useState<SearchResult[]>([]);
    const searchRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    const handleSignOut = async () => {
        try {
            const response = await fetch('/api/auth/signout', { method: 'POST' });
            if (response.ok) {
                router.push("/auth");
            } else {
                console.error("Failed to sign out on server");
            }
        } catch (error) {
            console.error("Error during sign out:", error);
        }
    };

    // Search Logic
    useEffect(() => {
        if (!searchQuery.trim()) {
            setResults([]);
            return;
        }

        const query = searchQuery.toLowerCase();
        const filteredResults: SearchResult[] = [];

        // Search Pages
        searchablePages.forEach(p => {
            if (p.title.toLowerCase().includes(query)) {
                filteredResults.push({ id: p.href, title: p.title, category: "Pages", href: p.href });
            }
        });

        // Search Projects
        mockProjects.forEach(p => {
            if (p.name.toLowerCase().includes(query) || p.client.toLowerCase().includes(query)) {
                filteredResults.push({
                    id: p.id,
                    title: p.name,
                    category: "Projects",
                    href: `/projects?id=${p.id}`,
                    description: p.client
                });
            }
        });

        // Search Contracts
        mockContracts.forEach(c => {
            if (c.title.toLowerCase().includes(query)) {
                filteredResults.push({
                    id: c.id,
                    title: c.title,
                    category: "Contracts",
                    href: "/contracts"
                });
            }
        });

        // Search Clients
        mockClients.forEach(c => {
            if (c.name.toLowerCase().includes(query) || c.industry.toLowerCase().includes(query)) {
                filteredResults.push({
                    id: c.id,
                    title: c.name,
                    category: "Clients",
                    href: "/projects", // Jumping to projects for now
                    description: c.industry
                });
            }
        });

        // Search Settings (specific sub-modules)
        searchablePages.filter(p => p.category === "Settings").forEach(s => {
            if (s.title.toLowerCase().includes(query)) {
                filteredResults.push({
                    id: s.href,
                    title: s.title,
                    category: "Settings",
                    href: s.href
                });
            }
        });

        setResults(filteredResults);
    }, [searchQuery]);

    // Handle Clicks Outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setIsSearchFocused(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelectResult = (href: string) => {
        setSearchQuery("");
        setIsSearchFocused(false);
        router.push(href);
    };

    return (
        <header className="h-14 sticky top-0 bg-white border-b border-neutral-100 flex items-center justify-between px-8 shrink-0 z-50">
            <div className="flex items-center gap-4">
                <h1 className="text-lg font-bold tracking-tight text-neutral-900 pt-1">{title}</h1>
            </div>

            <div className="flex items-center gap-3">
                {/* Global Search */}
                <div ref={searchRef} className="relative group hidden md:block">
                    <div className={cn(
                        "flex items-center bg-neutral-100 rounded-full px-3 transition-all duration-300 border border-transparent",
                        isSearchFocused && "bg-white border-neutral-200 ring-4 ring-neutral-50 w-80 shadow-sm",
                        !isSearchFocused && "w-64"
                    )}>
                        <Search className={cn(
                            "h-4 w-4 transition-colors",
                            isSearchFocused ? "text-neutral-900" : "text-neutral-400"
                        )} />
                        <input
                            type="text"
                            placeholder="Global Search... (Projects, Contracts, Pages)"
                            value={searchQuery}
                            onFocus={() => setIsSearchFocused(true)}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="h-9 w-full bg-transparent border-none pl-2 pr-2 text-xs focus:ring-0 outline-none"
                        />
                        {searchQuery && (
                            <button onClick={() => setSearchQuery("")} className="text-neutral-400 hover:text-neutral-600">
                                <X size={14} />
                            </button>
                        )}
                        {!searchQuery && (
                            <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded border border-neutral-200 bg-white text-[10px] text-neutral-400 font-bold">
                                <Command size={10} /> K
                            </div>
                        )}
                    </div>

                    {/* Results Dropdown */}
                    <AnimatePresence>
                        {isSearchFocused && (searchQuery || results.length > 0) && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute top-full mt-2 left-0 right-0 bg-white border border-neutral-200 rounded-2xl shadow-2xl overflow-hidden max-h-[400px] overflow-y-auto"
                            >
                                {results.length > 0 ? (
                                    <div className="p-2 space-y-1">
                                        {/* Group by category */}
                                        {["Pages", "Settings", "Projects", "Contracts", "Clients"].map(category => {
                                            const categoryResults = results.filter(r => r.category === category);
                                            if (categoryResults.length === 0) return null;

                                            return (
                                                <div key={category} className="space-y-1">
                                                    <p className="px-3 py-1 text-[10px] font-black uppercase tracking-widest text-neutral-400">
                                                        {category}
                                                    </p>
                                                    {categoryResults.map(result => (
                                                        <button
                                                            key={result.id}
                                                            onClick={() => handleSelectResult(result.href)}
                                                            className="w-full text-left px-3 py-2 rounded-xl hover:bg-neutral-50 transition-colors flex items-center justify-between group"
                                                        >
                                                            <div className="flex items-center gap-3">
                                                                <div className="h-8 w-8 rounded-lg bg-white border border-neutral-100 flex items-center justify-center text-neutral-400 group-hover:text-neutral-900 group-hover:border-neutral-200 transition-all">
                                                                    {category === "Pages" && <Layout size={14} />}
                                                                    {category === "Settings" && <Settings size={14} />}
                                                                    {category === "Projects" && <Folder size={14} />}
                                                                    {category === "Contracts" && <FileText size={14} />}
                                                                    {category === "Clients" && <Users size={14} />}
                                                                </div>
                                                                <div>
                                                                    <p className="text-xs font-semibold text-neutral-900">{result.title}</p>
                                                                    {result.description && (
                                                                        <p className="text-[10px] text-neutral-400">{result.description}</p>
                                                                    )}
                                                                </div>
                                                            </div>
                                                            <ChevronRight size={14} className="text-neutral-300 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                                                        </button>
                                                    ))}
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : searchQuery ? (
                                    <div className="p-12 text-center space-y-2">
                                        <Search className="mx-auto h-8 w-8 text-neutral-200" />
                                        <p className="text-xs font-medium text-neutral-500">No results found for "{searchQuery}"</p>
                                    </div>
                                ) : null}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="flex items-center gap-1 border-r border-neutral-100 pr-3 mr-1">
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-neutral-400 hover:text-neutral-900 rounded-full">
                        <ClipboardCheck size={18} />
                    </Button>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-9 w-9 text-neutral-400 hover:text-neutral-900 rounded-full relative">
                                <Bell size={18} />
                                <span className="absolute top-1.5 right-2 flex h-2.5 w-2.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 border-2 border-white"></span>
                                </span>
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent align="end" className="w-[420px] p-0 rounded-[20px] shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-neutral-100 bg-white">
                            {/* Header */}
                            <div className="flex items-center justify-between p-4 px-5">
                                <h3 className="font-bold text-neutral-900 text-base">Notifications</h3>
                                <div className="flex gap-4 text-neutral-400">
                                    <CheckCheck className="w-4 h-4 cursor-pointer hover:text-neutral-900 transition" />
                                    <Settings className="w-4 h-4 cursor-pointer hover:text-neutral-900 transition" />
                                </div>
                            </div>

                            {/* Tabs */}
                            <div className="px-5 pb-3 flex gap-2 border-b border-neutral-100 border-dashed">
                                <button className="px-3 py-1.5 bg-white border border-neutral-200 shadow-[0_2px_8px_rgb(0,0,0,0.04)] rounded-lg text-[11px] font-bold text-neutral-900 flex items-center gap-2">
                                    View all <span className="bg-neutral-100 text-neutral-500 px-1.5 py-0.5 rounded text-[11px]">10</span>
                                </button>
                                <button className="px-3 py-1.5 text-neutral-500 hover:text-neutral-900 font-semibold text-[11px] transition">Approvals</button>
                                <button className="px-3 py-1.5 text-neutral-500 hover:text-neutral-900 font-semibold text-[11px] transition">Requests</button>
                                <button className="px-3 py-1.5 bg-neutral-50 border border-neutral-100 text-neutral-500 hover:text-neutral-900 font-semibold text-[11px] rounded-lg flex items-center gap-2 transition">
                                    Invites <span className="text-[11px] font-bold">12</span>
                                </button>
                            </div>

                            {/* List */}
                            <div className="flex flex-col max-h-[460px] overflow-y-auto">
                                {/* Item 1 */}
                                <div className="px-5 py-4 border-b border-neutral-100 border-dashed hover:bg-neutral-50/50 transition duration-300">
                                    <div className="flex gap-4">
                                        <div className="relative shrink-0 mt-0.5">
                                            <Avatar className="w-8 h-8"><AvatarImage src="https://i.pravatar.cc/150?img=1" /></Avatar>
                                            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start">
                                                <div className="text-[12px] leading-snug">
                                                    <span className="font-bold text-neutral-900">Caitlyn</span> <span className="text-neutral-500">commented in</span>
                                                </div>
                                                <span className="w-2 h-2 bg-emerald-500 rounded-full mt-1.5 shrink-0" />
                                            </div>
                                            <div className="flex justify-between mt-1 text-[10px] text-neutral-400 font-medium">
                                                <span>Friday 3:12 PM</span>
                                                <span>2 hours ago</span>
                                            </div>
                                            <div className="mt-3 bg-neutral-50 border border-neutral-100 rounded-xl p-3.5 text-[12px] text-neutral-800 font-medium leading-relaxed">
                                                Could we figure out a way to let people switch between gross and net revenue from this screen?
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Item 2 */}
                                <div className="px-5 py-4 border-b border-neutral-100 border-dashed hover:bg-neutral-50/50 transition duration-300">
                                    <div className="flex gap-4">
                                        <div className="relative shrink-0 mt-0.5">
                                            <Avatar className="w-10 h-10"><AvatarImage src="https://i.pravatar.cc/150?img=5" /></Avatar>
                                            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start">
                                                <div className="text-[12px] leading-snug">
                                                    <span className="font-bold text-neutral-900">Mathilde</span> <span className="text-neutral-500">followed you</span>
                                                </div>
                                                <span className="w-2 h-2 bg-emerald-500 rounded-full mt-1.5 shrink-0" />
                                            </div>
                                            <div className="flex justify-between mt-1 text-[10px] text-neutral-400 font-medium">
                                                <span>Friday 3:04 PM</span>
                                                <span>2 hours ago</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Item 3 */}
                                <div className="px-5 py-4 border-b border-neutral-100 border-dashed hover:bg-neutral-50/50 transition duration-300">
                                    <div className="flex gap-4">
                                        <div className="relative shrink-0 mt-0.5">
                                            <Avatar className="w-10 h-10"><AvatarImage src="https://i.pravatar.cc/150?img=33" /></Avatar>
                                            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start">
                                                <div className="text-[12px] leading-snug">
                                                    <span className="font-bold text-neutral-900">Zaid</span> <span className="text-neutral-500">invited you to</span>
                                                </div>
                                            </div>
                                            <div className="flex justify-between mt-1 text-[10px] text-neutral-400 font-medium">
                                                <span>Friday 2:22 PM</span>
                                                <span>3 hours ago</span>
                                            </div>
                                            <div className="mt-3 flex gap-2">
                                                <button className="px-5 py-1 border border-neutral-200 rounded-lg text-[11px] font-bold text-neutral-800 shadow-[0_2px_8px_rgb(0,0,0,0.04)] bg-white hover:bg-neutral-50 transition">Decline</button>
                                                <button className="px-5 py-1 bg-[#171717] border border-[#171717] rounded-lg text-[11px] font-bold text-white shadow-sm hover:bg-neutral-800 transition">Accept</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Item 4 */}
                                <div className="px-5 py-4 border-b border-neutral-100 border-dashed hover:bg-neutral-50/50 transition duration-300">
                                    <div className="flex gap-4">
                                        <div className="relative shrink-0 mt-0.5">
                                            <Avatar className="w-10 h-10 bg-black"><AvatarImage src="https://github.com/shadcn.png" className="opacity-60" /></Avatar>
                                            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start">
                                                <div className="text-[12px] leading-snug">
                                                    <span className="font-bold text-neutral-900">Lily-Rose</span> <span className="text-neutral-500">shared a file in</span>
                                                </div>
                                            </div>
                                            <div className="flex justify-between mt-1 text-[10px] text-neutral-400 font-medium">
                                                <span>Friday 1:40 PM</span>
                                                <span>4 hours ago</span>
                                            </div>
                                            <div className="mt-3 bg-neutral-100/60 border border-neutral-200/60 rounded-[14px] p-3 flex items-center justify-between gap-3 group cursor-pointer hover:bg-neutral-100 transition">
                                                <div className="flex items-center gap-3.5">
                                                    <div className="w-9 h-11 bg-white shadow-sm border border-neutral-200 rounded shrink-0 flex items-center justify-center relative overflow-hidden">
                                                        <div className="absolute top-0 right-0 w-3.5 h-3.5 bg-neutral-50 border-l border-b border-neutral-200" />
                                                        <span className="bg-purple-600 text-[7px] text-white font-black px-1 py-[1.5px] rounded-sm absolute bottom-1.5 left-1">FIG</span>
                                                    </div>
                                                    <div className="flex flex-col gap-0.5 relative top-0.5">
                                                        <p className="text-[13px] font-bold text-neutral-900 leading-none">Marketing site v4.0.fig</p>
                                                        <p className="text-[10px] text-neutral-500 font-medium leading-none mt-1">14 MB</p>
                                                    </div>
                                                </div>
                                                <div className="text-neutral-400 group-hover:text-neutral-900 transition mr-2">
                                                    <Download className="w-4 h-4" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </PopoverContent>
                    </Popover>
                </div>

                <div className="flex items-center gap-3 pl-2">
                    <div className="text-right hidden sm:block">
                        <p className="text-xs font-semibold leading-none">Admin</p>
                        <p className="text-[10px] text-neutral-400 mt-1 uppercase tracking-tight font-medium underline underline-offset-2 decoration-blue-500">Super User</p>
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="rounded-full">
                                <Avatar>
                                    <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
                                    <AvatarFallback>AW</AvatarFallback>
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
                                <DropdownMenuItem
                                    variant="destructive"
                                    className="text-sm cursor-pointer"
                                    onClick={handleSignOut}
                                >
                                    Log out
                                </DropdownMenuItem>
                            </DropdownMenuGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    );
}

