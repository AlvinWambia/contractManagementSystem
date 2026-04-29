"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Key, ArrowLeft, ShieldCheck } from "lucide-react";

export default function ResetPasswordPage() {
    const router = useRouter();
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleUpdatePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("Passwords do not match!!!");
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch("/api/auth/update-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ password }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Failed to update password");
            }

            setSuccess(true);
            setTimeout(() => {
                router.push("/auth");
            }, 3000);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-screen items-center justify-center bg-white p-6 font-sans antialiased">
            <div className="w-full max-w-sm space-y-8">
                <div className="text-center space-y-2">
                    <div className="mx-auto w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-4">
                        <Key className="text-blue-600 w-6 h-6" />
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight">Set New Password</h1>
                    <p className="text-slate-400 text-sm">Please choose a strong password to protect your account.</p>
                </div>

                {success ? (
                    <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl text-center space-y-3">
                        <ShieldCheck className="w-10 h-10 text-emerald-500 mx-auto" />
                        <h3 className="font-bold text-emerald-900">Successfully updated!</h3>
                        <p className="text-xs text-emerald-600">Your password has been changed. Redirecting to login...</p>
                    </div>
                ) : (
                    <form onSubmit={handleUpdatePassword} className="space-y-6">
                        <FieldGroup className="space-y-4">
                            <Field>
                                <FieldLabel htmlFor="password">New Password:</FieldLabel>
                                <Input
                                    id="password"
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                />
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="confirmPassword">Confirm Password:</FieldLabel>
                                <Input
                                    id="confirmPassword"
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                />
                            </Field>
                        </FieldGroup>

                        {error && <p className="text-red-500 text-xs font-medium">{error}</p>}

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-6 text-base font-semibold shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2"
                        >
                            {loading ? "Updating..." : "Update Password"}
                        </Button>

                        <button
                            type="button"
                            onClick={() => router.push("/auth")}
                            className="w-full flex items-center justify-center gap-2 text-xs font-medium text-slate-400 hover:text-slate-600 transition-colors"
                        >
                            <ArrowLeft size={14} /> Back to Sign In
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
