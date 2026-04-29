"use client";

import React, { useState } from "react";
import {
    LayoutDashboard,
    FileText,
    FileCode2,
    CheckSquare,
    PenTool,
    Settings,
    Flag,
    Bell,
    MoreVertical,
    ChevronDown,
    Search,
    Plus,
    ArrowUpRight,
    User,
    MoreHorizontal,
    Mail,
    Building,
    ShieldCheck,
    Trash2,
    Edit2
} from "lucide-react";

export default function TestingPage() {
    const [activeTab, setActiveTab] = useState("Dashboard");

    return (
        <div className="flex min-h-screen bg-white font-sans text-[#5D616A] antialiased">
            {/* Sidebar - Precision Logic */}
            <aside className="w-[280px] border-r border-[#CED3DC] flex flex-col pt-8 pb-4 shrink-0 bg-white sticky top-0 h-screen">
                <div className="px-8 flex items-center gap-4 mb-14">
                    <div className="w-12 h-12 bg-[#275DAD] rounded-[4px] flex items-center justify-center text-white font-bold text-xl shadow-md">
                        C
                    </div>
                    <div>
                        <h2 className="text-[14px] font-bold text-[#5D616A]">Copy Cat Limited</h2>
                        <p className="text-[10px] font-bold text-[#CED3DC] uppercase tracking-widest">Contract System</p>
                    </div>
                </div>

                <nav className="flex-1 px-4 space-y-1">
                    <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active={activeTab === "Dashboard"} onClick={() => setActiveTab("Dashboard")} />
                    <NavItem icon={<FileText size={20} />} label="Contracts" hasDot onClick={() => setActiveTab("Contracts")} />
                    <NavItem icon={<FileCode2 size={20} />} label="Clauses" hasArrow onClick={() => setActiveTab("Clauses")} />
                    <NavItem icon={<CheckSquare size={20} />} label="Approvals" hasDot onClick={() => setActiveTab("Approvals")} />
                    <NavItem icon={<PenTool size={20} />} label="Signatures" />
                    <div className="h-[1px] bg-[#CED3DC]/30 mx-4 my-6" />
                    <NavItem icon={<Settings size={20} />} label="Settings" hasArrow />
                    <NavItem icon={<Flag size={20} />} label="Flagged" />
                    <NavItem icon={<Bell size={20} />} label="Notifications" />
                </nav>

                <div className="px-4 mt-auto">
                    <div className="flex items-center gap-3 p-3 bg-white border border-[#CED3DC]/20 rounded-[4px]">
                        <div className="w-10 h-10 bg-[#CED3DC]/30 rounded-[4px] flex items-center justify-center">
                            <User size={20} className="text-[#5D616A]" />
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-[14px] font-bold truncate">Alvin Wambia</p>
                            <p className="text-[12px] text-[#CED3DC]">Super Admin</p>
                        </div>
                        <MoreVertical size={16} className="text-[#CED3DC]" />
                    </div>
                </div>
            </aside>

            {/* Main Container */}
            <main className="flex-1 flex flex-col p-12 bg-[#F9FAFB]">
                {/* Section Heading - 48px Semi Bold */}
                <header className="mb-14">
                    <h1 className="text-[48px] font-semibold text-[#1A1A1A] mb-2 leading-tight">Dashboard</h1>
                    <p className="text-[20px] font-semibold text-[#CED3DC]">Get an overview of your contracts</p>
                </header>

                {/* Buttons Showcase area - testing variants */}
                <div className="flex flex-wrap gap-4 mb-12">
                    <button className="bg-[#275DAD] text-white px-8 py-3 rounded-[4px] text-[14px] font-bold hover:brightness-95 transition-all outline-none">Primary Filled</button>
                    <button className="border border-[#275DAD] text-[#275DAD] px-8 py-3 rounded-[4px] text-[14px] font-bold hover:bg-[#275DAD]/5 transition-all outline-none">Primary Outline</button>
                    <button className="bg-[#DA3B42] text-white px-8 py-3 rounded-[4px] text-[14px] font-bold hover:brightness-95 transition-all outline-none">Secondary Filled</button>
                    <button className="border border-[#DA3B42] text-[#DA3B42] px-8 py-3 rounded-[4px] text-[14px] font-bold hover:bg-[#DA3B42]/5 transition-all outline-none">Secondary Outline</button>
                    <button className="bg-[#5D616A] text-white px-8 py-3 rounded-[4px] text-[14px] font-bold hover:brightness-95 transition-all outline-none">Basic Filled</button>
                    <button className="border border-[#5D616A] text-[#5D616A] px-8 py-3 rounded-[4px] text-[14px] font-bold hover:bg-[#5D616A]/5 transition-all outline-none">Basic Outline</button>
                </div>

                {/* Bento/Cards Section - 8px Padding specified */}
                <div className="grid grid-cols-12 gap-8 mb-12">

                    {/* Card: Pending Contracts (Informational Badge) */}
                    <div className="col-span-4 bg-white border border-[#CED3DC] rounded-[4px] p-2 shadow-sm">
                        <div className="p-6 bg-white"> {/* Inner padding for content, card itself is 8px/p-2 */}
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-[16px] font-semibold">Contract Velocity</h3>
                                <span className="bg-[#4C91FF] text-white text-[10px] font-bold px-2 py-0.5 rounded-[4px] uppercase tracking-widest">Informational</span>
                            </div>
                            <p className="text-[24px] font-semibold mb-1">128 Contracts</p>
                            <p className="text-[12px] text-[#CED3DC]">Currently in drafting phase</p>
                        </div>
                    </div>

                    {/* Card: Urgent Reviews (Alert Badge) */}
                    <div className="col-span-4 bg-white border border-[#CED3DC] rounded-[4px] p-2 shadow-sm">
                        <div className="p-6 bg-white border border-[#DA3B42]/10 rounded-[4px]">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-[16px] font-semibold text-[#DA3B42]">Urgent Review</h3>
                                <span className="bg-[#DA3B42] text-white text-[10px] font-bold px-2 py-0.5 rounded-[4px] uppercase tracking-widest">Alert</span>
                            </div>
                            <p className="text-[24px] font-semibold text-[#DA3B42] mb-1">12 Alerts</p>
                            <p className="text-[12px] text-[#CED3DC]">Requiring immediate legal attention</p>
                        </div>
                    </div>

                    {/* Card: System Health (Active Badge) */}
                    <div className="col-span-4 bg-white border border-[#CED3DC] rounded-[4px] p-2 shadow-sm">
                        <div className="p-6 bg-white">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-[16px] font-semibold text-[#5EFC8D]">System Status</h3>
                                <span className="bg-[#5EFC8D] text-[#1A1A1A] text-[10px] font-bold px-2 py-0.5 rounded-[4px] uppercase tracking-widest">Active</span>
                            </div>
                            <p className="text-[24px] font-semibold mb-1">Node OK</p>
                            <p className="text-[12px] text-[#CED3DC]">All legal nodes are synchronized</p>
                        </div>
                    </div>
                </div>

                {/* Feature Dashboard Widget */}
                <div className="bg-white border border-[#CED3DC] rounded-[4px] p-2 shadow-md mb-12">
                    <div className="p-8">
                        <h2 className="text-[24px] font-semibold mb-8">Contract Fulfillment Flow</h2>
                        <div className="h-64 flex items-end gap-4 px-4 pb-4 border-b border-[#CED3DC]/30 mb-8">
                            {[30, 50, 45, 90, 65, 80, 55, 75].map((h, i) => (
                                <div key={i} className="flex-1 bg-[#275DAD] rounded-t-[4px] transition-all hover:bg-[#4C91FF]" style={{ height: `${h}%` }} />
                            ))}
                        </div>
                        <div className="flex gap-12">
                            <div className="flex flex-col gap-1">
                                <p className="text-[14px] font-medium text-[#CED3DC] uppercase tracking-widest">Success Rate</p>
                                <p className="text-[24px] font-semibold text-[#5EFC8D]">98.2%</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-[14px] font-medium text-[#CED3DC] uppercase tracking-widest">Review Cycle</p>
                                <p className="text-[24px] font-semibold text-[#275DAD]">2.4 Days</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sub Heading area */}
                <h3 className="text-[20px] font-semibold mb-6">Recent Documents</h3>

                {/* Document Table */}
                <div className="bg-white border border-[#CED3DC] rounded-[4px] p-2 overflow-hidden shadow-sm">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-[#CED3DC]/30 text-[11px] font-bold uppercase tracking-[0.2em] text-[#CED3DC]">
                                <th className="px-6 py-4">Title</th>
                                <th className="px-6 py-4">Type</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#CED3DC]/10">
                            {[
                                { title: "Master Services Agreement - Apex", type: "MSA", status: "Active" },
                                { title: "Mutual NDA - Blue Sky", type: "NDA", status: "Pending" },
                                { title: "Employment Contract - J. Doe", type: "HR", status: "Active" },
                            ].map((row, i) => (
                                <tr key={i} className="hover:bg-[#F9FAFB] transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-[#F9FAFB] rounded-[4px]">
                                                <FileText size={16} className="text-[#275DAD]" />
                                            </div>
                                            <span className="text-[14px] font-bold text-[#1A1A1A]">{row.title}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-[12px] font-bold text-[#CED3DC]">{row.type}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-[4px] text-[10px] font-bold uppercase tracking-widest ${row.status === 'Active' ? 'bg-[#5EFC8D] text-[#1A1A1A]' : 'bg-[#F4F482] text-[#5D616A]'
                                            }`}>
                                            {row.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 hover:text-[#275DAD] transition-colors"><Edit2 size={16} /></button>
                                            <button className="p-2 hover:text-[#DA3B42] transition-colors"><Trash2 size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>

            <style jsx global>{`
        body {
          background: #FFFFFF;
        }
      `}</style>
        </div>
    );
}

function NavItem({ icon, label, active = false, hasDot = false, hasArrow = false, onClick }: any) {
    return (
        <div
            onClick={onClick}
            className={`
      flex items-center gap-4 px-6 py-4 rounded-[4px] cursor-pointer group transition-all duration-200
      ${active ? 'bg-[#275DAD] text-white' : 'hover:bg-[#F9FAFB] text-[#5D616A]'}
    `}>
            <span className={active ? 'text-white' : 'text-[#CED3DC] group-hover:text-[#275DAD]'}>
                {icon}
            </span>
            <span className="text-[14px] font-bold flex-1">{label}</span>
            {hasDot && !active && <div className="w-2 h-2 bg-[#DA3B42] rounded-full" />}
            {hasArrow && <ChevronDown size={14} className={active ? 'text-white' : 'text-[#CED3DC]'} />}
        </div>
    );
}
