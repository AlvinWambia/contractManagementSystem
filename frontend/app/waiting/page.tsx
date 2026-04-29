"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import {
    Clock,
    ShieldCheck,
    LogOut,
    RefreshCw,
    Mail,
    Building2
} from "lucide-react";

export default function WaitingPage() {
    const router = useRouter();

    const handleRefresh = () => {
        // Simple refresh to trigger middleware check again
        window.location.reload();
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push("/auth");
    };

    return (
        <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-6 font-sans">
            <div className="max-w-xl w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-[2.5rem] shadow-2xl shadow-neutral-200/50 p-10 md:p-16 border border-neutral-100 relative overflow-hidden text-center"
                >
                    {/* Decorative Background Element */}
                    <div className="absolute top-0 left-0 w-full h-2 bg-blue-500" />
                    <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-50 rounded-full blur-3xl opacity-50" />

                    {/* Icon section */}
                    <div className="relative mb-8 flex justify-center">
                        <div className="w-24 h-24 bg-blue-50 rounded-[2rem] flex items-center justify-center relative">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 border-4 border-dashed border-blue-200 rounded-[2rem]"
                            />
                            <Clock className="w-10 h-10 text-blue-600 relative z-10" />
                        </div>
                    </div>

                    <h1 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-4 tracking-tight">
                        Access Request Pending
                    </h1>

                    <p className="text-neutral-500 leading-relaxed mb-10 max-w-sm mx-auto">
                        Your request to join the organization has been sent. Our administrators are currently reviewing your application.
                    </p>

                    <div className="space-y-4 mb-10">
                        <div className="flex items-start gap-4 p-4 bg-neutral-50 rounded-2xl text-left border border-neutral-100 transition-all hover:border-blue-100 group">
                            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0 text-blue-600">
                                <Mail size={18} />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-neutral-900 mb-0.5">Check Your Email</h4>
                                <p className="text-xs text-neutral-500 leading-normal">We'll notify you as soon as your account is approved.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 bg-neutral-50 rounded-2xl text-left border border-neutral-100 transition-all hover:border-blue-100 group">
                            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0 text-emerald-600">
                                <ShieldCheck size={18} />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-neutral-900 mb-0.5">Admin Review</h4>
                                <p className="text-xs text-neutral-500 leading-normal">Your role and permissions are being configured by the workspace owner.</p>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row items-center gap-3 justify-center">
                        <Button
                            onClick={handleRefresh}
                            className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl px-8 h-12 text-sm font-bold shadow-lg shadow-blue-200 flex items-center gap-2 group transition-all active:scale-95"
                        >
                            <RefreshCw size={16} className="group-active:animate-spin" />
                            Refresh Status
                        </Button>
                        <Button
                            variant="outline"
                            onClick={handleLogout}
                            className="border-neutral-200 text-neutral-500 hover:bg-neutral-50 rounded-2xl px-8 h-12 text-sm font-bold flex items-center gap-2"
                        >
                            <LogOut size={16} />
                            Log Out
                        </Button>
                    </div>

                    <div className="mt-12 flex items-center justify-center gap-2 text-[10px] font-bold text-neutral-300 uppercase tracking-widest">
                        <Building2 size={12} />
                        Connected to Global Infrastructure
                    </div>
                </motion.div>

                <p className="text-center mt-8 text-neutral-400 text-sm">
                    Need help? Contact <span className="text-neutral-900 font-semibold cursor-pointer hover:underline">Support Center</span>
                </p>
            </div>
        </div>
    );
}
