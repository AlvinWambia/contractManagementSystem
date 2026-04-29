"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldGroup, FieldLabel, FieldError } from "@/components/ui/field"
import {
    Mail,
    Phone,
    Building2,
    Users2,
    ArrowLeft
} from "lucide-react";
import {
    MoveRight, MessageSquare, ChevronRight, ChevronLeft, Headset, Video, Star, FileText,
    Calendar,
    Smartphone,
    Users,
    ShieldCheck,
    ArrowRight,
    CheckCircle2,
    Key
} from "lucide-react"; // Part of Nova preset
import { ScrollProgressSection } from "@/components/ui/scroll-progress-section";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import signingImage from "@/components/images/signing1.jpg"
import teamImage from "@/components/images/teammeeting2.jpg"
import authImage from "@/components/images/login1.png"
import { Separator } from "@/components/ui/separator"
import { supabase } from "@/lib/supabaseClient";
import Image from "next/image";
import { z } from "zod";


import { Tick01Icon, GoogleIcon, AppleIcon } from "hugeicons-react"; // If you installed hugeicons-react


export default function Signup() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [fullName, setFullName] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loginLoading, setLoginLoading] = useState(false);
    const [signupLoading, setSignUpLoading] = useState(false);

    const [loginEmail, setLoginEmail] = useState("");
    const [loginPassword, setLoginPassword] = useState("");

    const [view, setView] = useState<"auth" | "forgot-password">("auth");
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    const handleResetPassword = async () => {
        if (!loginEmail) {
            alert("Please enter your email address first.");
            return;
        }
        setLoginLoading(true);
        try {
            const { error } = await supabase.auth.resetPasswordForEmail(loginEmail, {
                redirectTo: `${window.location.origin}/auth/reset-password`,
            });
            if (error) throw error;
            alert("Password reset link sent to your email! 📩");
            setView("auth");
        } catch (err: any) {
            alert(err.message);
        } finally {
            setLoginLoading(false);
        }
    };

    const signupObject = z.object({
        fullName: z.string().min(2, "Full name must be at least 2 characters"),
        email: z.string().email("Invalid email address"),
        password: z.string().min(6, "Password must be at least 6 characters"),
        confirmPassword: z.string().min(6, "Confirm password is required")
    });

    const signupSchema = signupObject.refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"], // error shows on confirmPassword
    });

    const loginSchema = z.object({
        email: z.string().email("Invalid email address"),
        password: z.string().min(6, "Password must be at least 6 characters"),
    });

    const handleChange = (field: string, value: string) => {
        // Update state
        switch (field) {
            case "email": setEmail(value); break;
            case "password": setPassword(value); break;
            case "fullName": setFullName(value); break;
            case "confirmPassword": setConfirmPassword(value); break;
        }

        // Validate single field using signupObject.shape
        try {
            const fieldSchema = signupObject.shape[field as keyof typeof signupObject.shape];
            if (fieldSchema) {
                z.object({ [field]: fieldSchema }).parse({ [field]: value });
            }
            setErrors(prev => ({ ...prev, [field]: "" })); // clear error if valid
        } catch (err) {
            if (err instanceof z.ZodError) {
                setErrors(prev => ({ ...prev, [field]: err.issues[0].message }));
            }
        }
    };


    // Note: Local useEffect guards have been removed in favor of middleware.ts
    // to prevent redirection race conditions and improve performance.


    const handleGoogleLogin = async () => {
        const { data, error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: "http://localhost:3000/dashboard3", // where user goes after login
            },
        });

        if (error) {
            alert(error.message);
            return;
        }

        // Supabase will redirect automatically to the URL above
    };





    const handleSignupSubmit = async () => {
        try {
            // Validate input
            signupSchema.parse({ fullName, email, password, confirmPassword });

            setSignUpLoading(true);

            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: { full_name: fullName },
                    emailRedirectTo: "http://localhost:3000/dashboard3",
                },
            });

            setSignUpLoading(false);

            if (error) {
                alert(error.message);
                return;
            }

            alert("Check your email to confirm your account 📩");

        } catch (err) {
            if (err instanceof z.ZodError) {
                alert(err.issues.map(e => e.message).join("\n"));
            } else {
                console.error(err);
            }
        }
    };

    const handleSigninSubmit = async () => {
        setLoginLoading(true);
        try {
            console.log("Attempting sign-in for:", loginEmail);
            loginSchema.parse({ email: loginEmail, password: loginPassword });

            const { data, error } = await supabase.auth.signInWithPassword({
                email: loginEmail,
                password: loginPassword,
            });

            if (error) {
                console.error("Sign-in error:", error.message);
                alert(error.message);
                setLoginLoading(false);
                return;
            }

            console.log("Sign-in successful, redirecting...");
            router.push("/dashboard3");
        } catch (err) {
            setLoginLoading(false);
            if (err instanceof z.ZodError) {
                alert(err.issues.map(e => e.message).join("\n"));
            } else {
                console.error(err);
            }
        }
    };

    return (
        <div className="flex h-screen font-sans antialiased text-slate-900 bg-white overflow-hidden">

            {/* --- Left Side: Auth Form --- */}
            <div className="flex-1 flex flex-col justify-between py-2 px-6 md:p-10 md:pb-2 lg:px-16  max-w-2xl mx-auto overflow-y-auto">

                {/* Logo */}
                <div className="flex items-center gap-2 mb-8">
                    <div className="w-8 h-8 bg-black rounded-lg transform rotate-12 flex items-center justify-center">
                        <div className="w-4 h-1 bg-white rounded-full -rotate-45" />
                    </div>
                    <span className="font-bold text-xl tracking-tight">Contact.io</span>
                </div>

                {/* Center Content: The Form */}
                <div className="w-full max-w-sm mx-auto space-y-6">
                    <div className="text-center space-y-2">
                        <h1 className="text-3xl font-bold tracking-tight">
                            Identity Creation
                        </h1>
                        <p className="text-slate-400 text-sm">Please create your identity to get started</p>
                    </div>

                    <Tabs defaultValue="signin" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 rounded-xl bg-slate-100/80 ">
                            <TabsTrigger value="signin" className="rounded-lg  data-[state=active]:bg-white data-[state=active]:shadow-sm">
                                Sign In
                            </TabsTrigger>
                            <TabsTrigger value="signup" className="rounded-lg  data-[state=active]:bg-white data-[state=active]:shadow-sm">
                                Signup
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="signin">
                            <div className="space-y-4 mt-6">
                                {view === "auth" ? (
                                    <>
                                        <div className="space-y-1 relative">
                                            <FieldGroup className="">
                                                <Field>
                                                    <FieldLabel htmlFor="loginEmail">Email:</FieldLabel>
                                                    <Input id="loginEmail" type="email" value={loginEmail || ""} placeholder="pacheachi@gmail.com" onChange={(e) => setLoginEmail(e.target.value)} />
                                                </Field>
                                                <Field>
                                                    <div className="flex justify-between items-center">
                                                        <FieldLabel htmlFor="loginPassword">Password:</FieldLabel>
                                                        <button 
                                                            type="button" 
                                                            onClick={() => setView("forgot-password")}
                                                            className="text-[10px] font-bold text-blue-600 hover:text-blue-700 transition"
                                                        >
                                                            Forgot your password?
                                                        </button>
                                                    </div>
                                                    <Input id="loginPassword" type="password" value={loginPassword || ""} placeholder="••••••••" onChange={(e) => setLoginPassword(e.target.value)} />
                                                </Field>
                                            </FieldGroup>
                                        </div>

                                        <Button
                                            onClick={handleSigninSubmit}
                                            disabled={loginLoading}
                                            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-6 text-base font-semibold shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2">
                                            {loginLoading && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                                            {loginLoading ? "Signing in..." : "Log In"}
                                        </Button>
                                    </>
                                ) : (
                                    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                        <div className="text-left space-y-1">
                                            <h3 className="font-bold text-lg">Reset Password</h3>
                                            <p className="text-xs text-slate-400">Enter your email and we'll send you a link to reset your password.</p>
                                        </div>
                                        <Field>
                                            <FieldLabel htmlFor="resetEmail">Email:</FieldLabel>
                                            <Input id="resetEmail" type="email" value={loginEmail || ""} placeholder="pacheachi@gmail.com" onChange={(e) => setLoginEmail(e.target.value)} />
                                        </Field>
                                        <Button
                                            onClick={handleResetPassword}
                                            disabled={loginLoading}
                                            className="w-full bg-black hover:bg-neutral-800 text-white rounded-xl py-6 text-base font-semibold transition-all">
                                            {loginLoading ? "Sending Link..." : "Send Reset Link"}
                                        </Button>
                                        <button 
                                            onClick={() => setView("auth")}
                                            className="w-full text-center text-xs font-bold text-slate-400 hover:text-slate-600 transition"
                                        >
                                            Back to Login
                                        </button>
                                    </div>
                                )}

                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <span className="w-full border-t border-slate-100" />
                                    </div>
                                    <div className="relative flex justify-center text-xs uppercase">
                                        <span className="bg-white px-4 text-slate-400 font-medium">Or Continue With</span>
                                    </div>
                                </div>

                                <div className="flex justify-center gap-4">
                                    <Button variant="outline" size="icon" className="w-12 h-12 rounded-full border-slate-100 hover:bg-slate-50">
                                        <GoogleIcon />
                                    </Button>
                                    <Button variant="outline" size="icon" className="w-12 h-12 rounded-full bg-black border-black hover:bg-slate-800">
                                        <Key className="text-white w-8 h-8" />
                                    </Button>
                                    <Button variant="outline" size="icon" className="w-12 h-12 rounded-full bg-blue-600 border-blue-600 hover:bg-blue-700">
                                        <AppleIcon className="text-white" />
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>

                        <TabsContent value="signup">
                            <div className="space-y-4 mt-6">
                                <div className="space-y-1 relative">
                                    <FieldGroup className="grid max-w-sm grid-cols-2 gap-4">
                                        <Field>
                                            <FieldLabel htmlFor="full-name">Full Name:</FieldLabel>
                                            <Input id="full-name" value={fullName || ""} placeholder="Jordan Pacheachi" onChange={(e) => handleChange("fullName", e.target.value)} className={errors.fullName ? "border-red-500" : ""} />
                                            <FieldError>{errors.fullName}</FieldError>
                                        </Field>
                                        <Field>
                                            <FieldLabel htmlFor="email">Email:</FieldLabel>
                                            <Input id="email" type="email" value={email || ""} placeholder="pacheachi@gmail.com" onChange={(e) => handleChange("email", e.target.value)} className={errors.email ? "border-red-500" : ""} />
                                            <FieldError>{errors.email}</FieldError>
                                        </Field>
                                    </FieldGroup>
                                    <FieldGroup className="grid max-w-sm grid-cols-2 gap-4 mt-4">
                                        <Field>
                                            <FieldLabel htmlFor="password">Password:</FieldLabel>
                                            <Input id="password" type="password" value={password || ""} placeholder="Password" onChange={(e) => handleChange("password", e.target.value)} className={errors.password ? "border-red-500" : ""} />
                                            <FieldError>{errors.password}</FieldError>
                                        </Field>
                                        <Field>
                                            <FieldLabel htmlFor="confirmPassword">Confirm Password:</FieldLabel>
                                            <Input id="confirmPassword" type="password" value={confirmPassword || ""} placeholder="Confirm Password" onChange={(e) => handleChange("confirmPassword", e.target.value)} className={errors.confirmPassword ? "border-red-500" : ""} />
                                            <FieldError>{errors.confirmPassword}</FieldError>
                                        </Field>
                                    </FieldGroup>
                                </div>

                                <Button
                                    onClick={handleSignupSubmit}

                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-6 text-base font-semibold transition-all"

                                >
                                    {signupLoading ? "Creating..." : "Sign Up"}
                                </Button>

                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <span className="w-full border-t border-slate-100" />
                                    </div>
                                    <div className="relative flex justify-center text-xs uppercase">
                                        <span className="bg-white px-4 text-slate-400 font-medium">Or Continue With</span>
                                    </div>
                                </div>

                                <div className="flex justify-center gap-4">
                                    <Button onClick={handleGoogleLogin} variant="outline" size="icon" className="w-12 h-12 rounded-full border-slate-100 hover:bg-slate-50">
                                        <GoogleIcon />
                                    </Button>
                                    <Button variant="outline" size="icon" className="w-12 h-12 rounded-full bg-black border-black hover:bg-slate-800">
                                        <Key className="text-white w-8 h-8" />
                                    </Button>
                                    <Button variant="outline" size="icon" className="w-12 h-12 rounded-full bg-blue-600 border-blue-600 hover:bg-blue-700">
                                        <AppleIcon className="text-white" />
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>

                {/* Footer Text */}
                <div className="mt-8">
                    <p className="text-slate-400 text-[10px] leading-relaxed text-center max-w-sm mx-auto">
                        Join the millions of smart investors who trust us to manage their finances. Log in
                        to access your personalized dashboard, track your portfolio performance, and
                        make informed investment decisions.
                    </p>
                </div>
            </div>

            {/* --- Right Side: Visual Image --- */}
            <div className="hidden lg:block lg:flex-1 m-6 overflow-hidden rounded-xl ">
                <Image
                    src={authImage}
                    alt="Authentication Visual"
                    className="h-full w-full object-cover"
                    priority
                />
            </div>
        </div>
    );
}

