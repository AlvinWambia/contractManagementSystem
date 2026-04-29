"use client";

import { useState } from "react";
import {
    Home,
    FolderOpen,
    Lock,
    Archive,
    Share2,
    Pen,
    Bell,
    Settings,
    ChevronRight,
    ChevronDown,
    Folder,
    MoreHorizontal,
    ExternalLink,
    FileText,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// ── Types ─────────────────────────────────────────────────────────────────────
interface NavItem {
    label: string;
    icon: React.ElementType;
    href?: string;
    badge?: number;
    active?: boolean;
}

interface TreeNode {
    label: string;
    children?: TreeNode[];
    defaultOpen?: boolean;
}

// ── Data ──────────────────────────────────────────────────────────────────────
const navItems: NavItem[] = [
    { label: "Home", icon: Home, href: "/dashboard3" },
    { label: "Contracts", icon: FileText, href: "/contracts" },
    { label: "All projects", icon: FolderOpen, href: "/projects" },
    { label: "Private projects", icon: Lock, href: "#" },
    { label: "Archived projects", icon: Archive, href: "#" },
    { label: "Shared with me", icon: Share2, href: "#" },
    { label: "Design", icon: Pen, href: "#" },
    { label: "Notifications", icon: Bell, badge: 3, href: "#" },
    { label: "Settings", icon: Settings, href: "/settings" },
];

const browserTree: TreeNode[] = [
    {
        label: "Projects",

        children: [
            { label: "Transportation" },
            { label: "Employment" },
            { label: "Partnership" },
            { label: "Lease" },
            { label: "Service" },
            { label: "Non-Disclosure" },
        ],
    },
    {
        label: "Drafts",

        children: [
            { label: "Transportation Contract" },
            { label: "Employment Contract" },
            { label: "Partnership Contract" },
            { label: "Lease Agreement" },
            { label: "Service Agreement" },
            { label: "Non-Disclosure Agreement" },
        ],
    },
];

// ── Tree Node Component ───────────────────────────────────────────────────────
function TreeItem({ node, depth = 0 }: { node: TreeNode; depth?: number }) {
    const [open, setOpen] = useState(node.defaultOpen ?? false);
    const hasChildren = node.children && node.children.length > 0;
    const isRoot = depth === 0;

    return (
        <div>
            <button
                onClick={() => hasChildren && setOpen((o) => !o)}
                className={cn(
                    "w-full flex items-center gap-1.5 text-left rounded-md px-1.5 py-1 text-sm transition-colors group",
                    isRoot
                        ? "text-neutral-600 font-medium hover:bg-neutral-100"
                        : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-800",
                    depth > 0 && "pl-5"
                )}
            >
                {/* Chevron */}
                <span className="h-4 w-4 flex items-center justify-center shrink-0 text-neutral-400">
                    {hasChildren ? (
                        open ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />
                    ) : (
                        <ChevronRight className="h-3.5 w-3.5 opacity-0" />
                    )}
                </span>

                {/* Icon (folder for leaf nodes under Folders) */}
                {!isRoot && (
                    <Folder className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                )}

                <span className="text-[13px] leading-tight">{node.label}</span>
            </button>

            {/* Children */}
            {hasChildren && open && (
                <div className="mt-0.5 space-y-0.5">
                    {node.children!.map((child) => (
                        <TreeItem key={child.label} node={child} depth={depth + 1} />
                    ))}
                </div>
            )}
        </div>
    );
}

// ── Sidebar ───────────────────────────────────────────────────────────────────
export function Sidebar() {
    return (
        <aside className="w-56 sticky top-0 h-screen bg-white border-r border-neutral-200 flex flex-col shrink-0 select-none pb-5 overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between px-4 h-14 border-b border-neutral-100 shrink-0">
                <div className="flex items-center gap-2">
                    {/* Logo mark */}
                    <div className="h-6 w-6 rounded-full bg-neutral-900 flex items-center justify-center">
                        <span className="text-white text-[10px] font-black">C</span>
                    </div>
                    <span className="text-sm font-semibold text-neutral-900">Contract.io</span>
                </div>
                <div className="flex items-center gap-1 text-neutral-400">
                    <span className="text-xs text-neutral-400">v1.0.0</span>
                    <ExternalLink className="h-3 w-3" />
                </div>
            </div>

            {/* Main Nav */}
            <nav className="px-3 pt-3 pb-2 space-y-0.5 shrink-0">
                {navItems.map(({ label, icon: Icon, badge, active, href }) => (
                    <Link
                        key={label}
                        href={href || "#"}
                        className={cn(
                            "w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-lg text-[13px] transition-colors group",
                            active
                                ? "bg-neutral-100 text-neutral-900 font-semibold"
                                : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
                        )}
                    >
                        <span className="flex items-center gap-2.5">
                            <Icon className={cn("h-4 w-4 shrink-0", active ? "text-neutral-900" : "text-neutral-400 group-hover:text-neutral-700")} />
                            {label}
                        </span>
                        {badge !== undefined && (
                            <Badge className="h-5 min-w-5 px-1.5 text-[11px] font-bold bg-blue-500 hover:bg-blue-500 text-white rounded-full">
                                {badge}
                            </Badge>
                        )}
                    </Link>
                ))}
            </nav>

            <div className="mx-3 border-t border-neutral-100 my-1" />

            {/* Browser section */}
            <div className="px-3 pt-3 flex-1 overflow-y-auto min-h-0">
                <div className="flex items-center justify-between mb-2 px-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Browser</span>
                    <button className="h-6 w-6 flex items-center justify-center rounded hover:bg-neutral-100 transition-colors">
                        <MoreHorizontal className="h-3.5 w-3.5 text-neutral-400" />
                    </button>
                </div>

                <div className="space-y-0.5 pb-4">
                    {browserTree.map((node) => (
                        <TreeItem key={node.label} node={node} depth={0} />
                    ))}
                </div>
            </div>
        </aside>
    );
}

// ── Demo wrapper ──────────────────────────────────────────────────────────────
export default function SidebarDemo() {
    return (
        <div className="flex h-screen bg-neutral-50">
            <Sidebar />
            <main className="flex-1 flex items-center justify-center text-neutral-400 text-sm">
                Main content area
            </main>
        </div>
    );
}