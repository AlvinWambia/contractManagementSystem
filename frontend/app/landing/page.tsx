"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Mail,
    Phone
} from "lucide-react";
import {
    MoveRight, MessageSquare, ChevronRight, ChevronLeft, Headset, Video, Star, FileText,
    Calendar,
    Smartphone,
    Users,
    ShieldCheck,
    ArrowRight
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

import Image from "next/image";
import { Tick01Icon } from "hugeicons-react"; // If you installed hugeicons-react

// Placeholder data for logos and faces. Replace these with actual assets.
const logos = [
    { name: "Hubspot", icon: "⁕" }, // Substitute with an actual SVG/Image component
    { name: "Dropbox", icon: "❖" },
    { name: "Intercom", icon: "▦" },
    { name: "Grammarly", icon: "◎" },
];

const faces = [
    { src: "https://i.pravatar.cc/150?u=1", name: "User 1", position: "top-[-60px] left-[-80px]" },
    { src: "https://i.pravatar.cc/150?u=2", name: "User 2", position: "top-[-30px] right-[-100px]" },
    { src: "https://i.pravatar.cc/150?u=3", name: "User 3", position: "bottom-[-40px] left-[-70px]" },
    { src: "https://i.pravatar.cc/150?u=4", name: "User 4", position: "bottom-[-20px] right-[-110px]" },
];

export default function Home() {

    const currentYear = new Date().getFullYear();

    const tabItems = [
        "Performance", "Timesheets", "Contract scheduling", "Finances", "Contract advice Essentials"
    ];

    const features = [
        {
            title: "Expert human support",
            description: "Talk to our product specialists to help you get the most out of your software so you can be more productive.",
            icon: <Headset className="text-green-500" size={20} />,
            visual: (
                <div className="relative h-40 w-full bg-blue-50/50 rounded-xl p-4 overflow-hidden">
                    {/* Mock Employee Tags */}
                    <div className="absolute top-4 right-4 bg-white p-2 rounded-lg shadow-sm border border-slate-100 flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-slate-200" />
                        <div className="text-[10px]">
                            <p className="font-bold">Cody Firmansyah</p>
                            <p className="text-slate-400">Senior Project Manager</p>
                        </div>
                    </div>
                    <div className="absolute bottom-4 left-4 bg-white px-3 py-1 rounded-full shadow-sm text-[10px] font-medium border border-slate-100">
                        Employee
                    </div>
                </div>
            ),
        },
        {
            title: "Member Masterclass",
            description: "Dip into talks and articles from the world's leading experts to help with business challenges.",
            icon: <Video className="text-green-500" size={20} />,
            visual: (
                <div className="h-40 w-full bg-blue-50/50 rounded-xl p-4">
                    <div className="bg-white rounded-lg p-3 shadow-sm border border-slate-100 h-full">
                        <p className="text-xs font-bold mb-3">What's on in January?</p>
                        <div className="flex gap-1 mb-3">
                            <div className="h-4 w-12 bg-green-100 rounded-md" />
                            <div className="h-4 w-12 bg-slate-100 rounded-md" />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center gap-2">
                                <div className="w-5 h-5 rounded-full bg-slate-200" />
                                <div className="h-2 w-20 bg-slate-100 rounded" />
                            </div>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: "Community forums",
            description: "Hear from industry experts and connect with businesses like yours to get product help and useful insights.",
            icon: <MessageSquare className="text-green-500" size={20} />,
            visual: (
                <div className="h-40 w-full bg-blue-50/50 rounded-xl p-4 flex items-end justify-center gap-2">
                    {/* Mock Bar Chart */}
                    {[40, 70, 45, 90, 65].map((height, i) => (
                        <div key={i} className="w-6 bg-indigo-500/20 rounded-t-sm relative flex items-end justify-center" style={{ height: `${height}%` }}>
                            <div className="w-full bg-indigo-500 rounded-t-sm" style={{ height: '30%' }} />
                            <div className="absolute -top-2 w-2 h-2 rounded-full bg-indigo-500 border-2 border-white" />
                        </div>
                    ))}
                </div>
            ),
        },
    ];

    const testimonials = [
        {
            name: "Cristina Oana",
            role: "Product Manager, Team Extension",
            content: "The best integration ever, and it's been the most helpful feedback we have received for a platform.",
            avatar: { teamImage },
        },
        {
            name: "Laura Di Prisco",
            role: "Global Culture & People Experience, Findasense",
            content: "It is one of the greatest tools we have; we will eventually use pretty much everything it offers.",
            avatar: "https://i.pravatar.cc/150?u=laura",
        },
        {
            name: "Elizabete Dikmane",
            role: "HR Manager, Sonarworks",
            content: "It was a pretty easy choice to go with this. The price was competitive, and the support is top-notch.",
            avatar: "https://i.pravatar.cc/150?u=elizabete",
        },
    ];

    const faqs = [
        { q: "Who is Clause best suited to?", a: "Clause is ideal for small to medium-sized businesses seeking to automate and streamline contract workflows, team collaboration, and performance tracking." },
        { q: "How secure is my data?", a: "We use industry-standard encryption and secure cloud storage to ensure your contracts and team data are always protected." },
        { q: "Can I invite my legal team?", a: "Yes, you can set specific roles and permissions for internal team members and external legal counsel." },
        { q: "Is there a free trial?", a: "We offer a 14-day full-access free trial so you can test all premium features before committing." },
        { q: "Do you offer custom branding?", a: "Absolutely. Our enterprise plans allow you to add your company logo and colors to all generated documents." },
        { q: "How do I export my contracts?", a: "You can export documents in PDF, DOCX, or share them via a secure encrypted link directly from the platform." },
    ];


    return (
        <div className="flex min-h-screen flex-col bg-background font-sans antialiased text-foreground mx-8 my-2">
            {/* 1. Header (Navigation) */}
            <header className="sticky top-0 z-50 w-full  bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <nav className="container flex h-16 items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl"></span> {/* Simple Logo replacement */}
                        <span className="font-bold text-xl text-blue-600">contract.io</span>
                    </div>
                    <div className="flex items-center gap-6 text-sm font-medium">
                        <a href="#" className="text-blue-600 hover:text-foreground">Solutions</a>
                        <a href="#" className="text-blue-600 hover:text-foreground">Customers</a>
                        <a href="#" className="text-blue-600 hover:text-foreground">Pricing</a>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" className="text-sm rounded-full px-5">Login</Button>
                        {/* The primary button will get its dark color from our theme CSS variables */}
                        <Button className="text-sm rounded-full px-5 bg-blue-600">Start Now</Button>
                    </div>
                </nav>
            </header>

            {/* 2. Hero Section (Main content) */}
            <main className=" justify-center py-24 md:py-32 bg-white">
                <section className="container text-center relative max-w-4xl mx-auto px-10 my-5">

                    {/* Badge: "Create For Fast" */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 rounded-full bg-muted/70 px-4 py-1.5 text-sm font-medium text-muted-foreground border border-border mb-12"
                    >
                        <span>⚡</span>
                        <span>Create For Fast</span>
                    </motion.div>

                    {/* Main Headline ( Geist Font inherits from font-sans ) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-blue-700 leading-tight max-w-[700px] mx-auto">
                            One tool to manage contracts and your team
                        </h1>
                    </motion.div>

                    {/* Subtitle */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <p className="mt-8 text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed">
                            Your Clause platform helps you create, manage, and collaborate on contracts faster. Focus on the deal, not the paperwork.
                        </p>
                    </motion.div>

                    {/* Call-to-action Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="mt-12 flex items-center justify-center gap-4"
                    >
                        <Button className="rounded-full px-8 py-6 text-base h-auto bg-blue-700">Start For Free</Button>
                        <Button variant="outline" className="rounded-full px-8 py-6 text-base h-auto flex gap-2">
                            Get a Demo
                            <MoveRight className="w-4 h-h-4" /> {/* Lucide icon */}
                        </Button>
                    </motion.div>

                    {/* Floating Avatar Group (To mimic the image, replace with real assets later) */}
                    <div className="hidden lg:block absolute inset-0 pointer-events-none">
                        {faces.map((face, index) => (
                            <motion.div
                                key={index}
                                className={`absolute w-12 h-12 rounded-full border-2 border-border bg-background p-0.5 ${face.position}`}
                                animate={{ y: [0, -100, 0], x: [10, 60, 10] }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: index * 0.8, // Stagger the floating effect
                                }}
                            >
                                <Avatar className="w-full h-full">
                                    <AvatarImage src={face.src} alt={face.name} />
                                    <AvatarFallback>{face.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <section>
                    <div className="bg-slate-50/50 py-24 font-sans mt-10">
                        <div className="container max-w-6xl mx-auto px-4">

                            {/* --- Top Hero Feature --- */}
                            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
                                <div className="space-y-6">
                                    <div className="inline-flex items-center gap-2 text-green-600 font-semibold text-xs uppercase tracking-widest">
                                        <p className="text-slate-500">Contract.io CEO</p>
                                        <span className="w-8 h-[1px] bg-green-600"></span>
                                    </div>
                                    <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900">
                                        Keep Track Of Your <br />
                                        <span className="text-blue-500">Contract</span> Data
                                    </h2>
                                    <div className="space-y-4">
                                        <p className="font-bold text-slate-800">Barbara Rhoades - CEO, Ohio Transit Risk Pool</p>
                                        <p className="text-slate-500 leading-relaxed italic border-l-2 border-blue-500 pl-4">
                                            "Managing contracts in documents wasn't sustainable long term so we needed a better solution...
                                            Contract.io has enabled us to take our contract documents out of word and into the cloud."
                                        </p>
                                    </div>
                                    <Button className="bg-black hover:bg-blue-300 text-white rounded-full px-5 py-3 h-auto text-base">
                                        Try Free For 30 Days
                                    </Button>
                                </div>

                                {/* Large Dashboard Preview Card */}
                                <div className="border-none shadow-2xl overflow-hidden rounded-3xl">
                                    <Image
                                        src={signingImage}
                                        alt="Signing a contract"
                                        className="rounded-lg shadow-md fill"
                                    />
                                </div>
                            </div>

                            {/* --- Bento Grid --- */}
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                                {/* Card 1: Leave Management */}
                                <Card className="bg-white border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                    <CardContent className="p-8 space-y-4">
                                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                                            <Calendar className="text-blue-500" size={20} />
                                        </div>
                                        <h3 className="text-xl font-bold">Contracts management</h3>
                                        <p className="text-slate-500 text-sm leading-relaxed">
                                            Companies can manage their contracts for their internal employees, internal businesses, and external businesses.
                                        </p>
                                        <div className="pt-4 opacity-20">
                                            <div className="h-24 bg-slate-100 rounded-lg flex items-center justify-center font-mono text-[10px]">
                                                [ Leave Calendar UI Mockup ]
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Card 2: Centralized Documents */}
                                <Card className="bg-white border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                                    <CardContent className="p-8 space-y-4">
                                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                                            <FileText className="text-blue-500" size={20} />
                                        </div>
                                        <h3 className="text-xl font-bold">Centralized Documents</h3>
                                        <p className="text-slate-500 text-sm leading-relaxed">
                                            Save business documents on a safe, centralized and online employee documents folder.
                                        </p>
                                        <div className="pt-4">
                                            <div className="h-32 w-full bg-indigo-50 rounded-xl p-4">
                                                <div className="h-2 w-full bg-indigo-200 rounded mb-2" />
                                                <div className="h-2 w-3/4 bg-indigo-100 rounded mb-4" />
                                                <div className="flex justify-between items-end">
                                                    <div className="h-12 w-12 rounded-full border-4 border-indigo-400 border-t-transparent" />
                                                    <div className="text-right">
                                                        <p className="text-xs font-bold text-indigo-900">72.6%</p>
                                                        <p className="text-[8px] text-indigo-400 uppercase">Performance</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Card 3: Mobile App */}
                                <Card className="bg-white border-slate-100 rounded-2xl overflow-hidden shadow-sm lg:row-span-2">
                                    <CardContent className="p-8 space-y-6">
                                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                                            <Smartphone className="text-blue-500" size={20} />
                                        </div>
                                        <h3 className="text-xl font-bold">Mobile App</h3>
                                        <p className="text-slate-500 text-sm leading-relaxed">
                                            Fully mobile access to data, calendar, requests, and approvals for managers and employees.
                                        </p>
                                        <div className="flex justify-center py-8">
                                            <div className="w-32 h-64 bg-slate-900 rounded-[2.5rem] border-[6px] border-slate-800 relative overflow-hidden">
                                                <div className="absolute top-0 w-full h-4 bg-slate-800 flex justify-center items-center">
                                                    <div className="w-8 h-1 bg-slate-700 rounded-full" />
                                                </div>
                                                <div className="p-4 pt-8">
                                                    <div className="w-full h-32 bg-blue-500 rounded-lg" />
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Card 4: HR Advice */}
                                <Card className="bg-white border-slate-100 rounded-2xl overflow-hidden shadow-sm lg:col-span-2">
                                    <CardContent className="p-8 flex flex-col md:flex-row gap-8 items-center">
                                        <div className="flex-1 space-y-4">
                                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                                                <ShieldCheck className="text-blue-500" size={20} />
                                            </div>
                                            <h3 className="text-xl font-bold">Contract Advice</h3>
                                            <p className="text-slate-500 text-sm leading-relaxed">
                                                Tackle compliance basics with Contract Advice Basic powered by AI to keep current on the latest laws and regulations.
                                            </p>
                                        </div>
                                        <div className="flex-1 w-full bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
                                            <div className="grid grid-cols-2 gap-3">
                                                {['Checks', 'Records', 'Policy', 'Standards'].map(label => (
                                                    <div key={label} className="bg-white p-3 rounded-lg text-center text-[10px] font-bold text-slate-400 border border-slate-100 uppercase">
                                                        {label}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                            </div>
                        </div>
                    </div>
                </section>


                {/* Solutions Section*/}
                <section>
                    <div className="min-h-screen bg-white font-sans antialiased text-slate-900 py-20 mt-20">
                        <div className="container max-w-6xl mx-auto px-4">

                            {/* --- Header Section --- */}
                            <div className="text-center mb-16">
                                <div className="inline-flex items-center gap-2 text-green-600 font-medium text-sm mb-4">
                                    <span className="w-8 h-[1px] bg-green-600"></span>
                                    <p className="text-black text-sm">SOLUTION</p>
                                    <span className="w-8 h-[1px] bg-green-600"></span>
                                </div>
                                <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                                    <span className="text-blue-600">Customize</span> <span className="text-slate-400">your solution</span>
                                </h1>
                                <p className="text-slate-500 max-w-2xl mx-auto leading-relaxed">
                                    Say hello to effortless people management! Simplify your processes, streamline communication,
                                    and focus on what truly matters—your team.
                                </p>
                            </div>

                            {/* --- Tabs Interface --- */}
                            <Tabs defaultValue="Performance" className="w-full">
                                <div className="flex justify-center mb-12">
                                    <TabsList className="bg-slate-50 border border-slate-200 p-1 h-auto rounded-full flex-wrap justify-center">
                                        {tabItems.map((tab) => (
                                            <TabsTrigger
                                                key={tab}
                                                value={tab}
                                                className="rounded-full px-6 py-2.5 data-[state=active]:bg-blue-600 data-[state=active]:text-white transition-all"
                                            >
                                                {tab}
                                            </TabsTrigger>
                                        ))}
                                    </TabsList>
                                </div>

                                <TabsContent value="Performance">
                                    <div className="grid lg:grid-cols-2 gap-12 items-center">

                                        {/* Left Content */}
                                        <div className="space-y-8">
                                            <h2 className="text-5xl font-bold">Performance</h2>
                                            <ul className="space-y-6">
                                                {[
                                                    "Bring teams together by sharing goals and tracking progress, even when you're on the move.",
                                                    "Get a well-rounded view of people's performance with 360 feedback from colleagues.",
                                                    "Use actionable performance insights so you can effectively grow and develop your people."
                                                ].map((text, i) => (
                                                    <li key={i} className="flex gap-4">
                                                        <div className="mt-1 bg-blue-100 text-green-600 rounded-full p-1 h-fit">
                                                            <Tick01Icon size={18} />
                                                        </div>
                                                        <p className="text-slate-600 leading-relaxed">{text}</p>
                                                    </li>
                                                ))}
                                            </ul>
                                            <div className="flex gap-4 pt-4">
                                                <Button className="bg-blue-600 hover:bg-white-400 text-white hover:text-black rounded-full px-3 py-3 h-auto text-xs">
                                                    Try Free For 30 Days
                                                </Button>
                                                <Button variant="outline" className="rounded-full px-3 py-3 h-auto text-xs border-slate-200">
                                                    Schedule A Demo
                                                </Button>
                                            </div>
                                        </div>

                                        {/* Right Visuals (Dashboard Mimic) */}
                                        <div className="grid md:grid-cols-2 gap-4">
                                            {/* Main Green Card */}
                                            <Card className="bg-white text-black border-1 border-slate-500 overflow-hidden row-span-2 relative">
                                                <div className="absolute inset-0 bg-gradient-to-br from-black-400/20 to-transparent pointer-events-none" />
                                                <CardContent className="p-6 space-y-6">
                                                    <div className="flex justify-between items-center opacity-60 text-xs">
                                                        <span>Target Overview</span>
                                                        <span>•••</span>
                                                    </div>
                                                    <div className="grid grid-cols-3 gap-2 text-center">
                                                        <div><p className="text-[10px] opacity-60">Company</p><p className="font-bold">40%</p></div>
                                                        <div><p className="text-[10px] opacity-60">Team</p><p className="font-bold">80%</p></div>
                                                        <div><p className="text-[10px] opacity-60">Individual</p><p className="font-bold">60%</p></div>
                                                    </div>
                                                    <div className="space-y-4 pt-4">
                                                        <p className="text-sm font-medium">Company Goals</p>
                                                        <Progress value={40} className="h-2 bg-white/10" />
                                                        <p className="text-sm font-medium">Team Goals</p>
                                                        <Progress value={40} className="h-2 bg-white/10" />
                                                    </div>
                                                </CardContent>
                                            </Card>

                                            {/* Team Image Card */}
                                            <div className="border-none overflow-hidden shadow-xl">
                                                <Image
                                                    src={teamImage}
                                                    alt="Signing a contract"
                                                    className="rounded-lg shadow-md fill"
                                                />
                                            </div>

                                            {/* Metrics Card */}
                                            <Card className="border-slate-100 shadow-xl">
                                                <CardContent className="p-6 space-y-4">
                                                    <div className="flex justify-between items-center text-xs text-slate-400">
                                                        <span className="font-bold text-slate-800">Training Impact Metrics</span>
                                                        <span>•••</span>
                                                    </div>
                                                    <div className="space-y-4">
                                                        <div>
                                                            <div className="flex justify-between text-xs mb-2">
                                                                <span>Creativity</span>
                                                                <span className="font-bold">62.13%</span>
                                                            </div>
                                                            <Progress value={62} className="h-1.5 bg-slate-100" indicatorClassName="bg-indigo-500" />
                                                        </div>
                                                        <div>
                                                            <div className="flex justify-between text-xs mb-2">
                                                                <span>Problem Solving</span>
                                                                <span className="font-bold">53.97%</span>
                                                            </div>
                                                            <Progress value={62} className="h-1.5 bg-slate-100" indicatorClassName="bg-indigo-500" />
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        </div>

                                    </div>
                                </TabsContent>
                            </Tabs>
                        </div>
                    </div>
                </section>



                <section className="py-24 bg-white font-sans">
                    <div className="container max-w-6xl mx-auto px-4">

                        {/* --- Header with Carousel Controls --- */}
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">



                            <div className="max-w-xl">
                                <div className="inline-flex items-center gap-2 text-green-600 font-medium text-sm mb-4">
                                    <span className="w-8 h-[1px] bg-green-600"></span>
                                    <p className="text-black text-sm">FEATURES</p>
                                    <span className="w-8 h-[1px] bg-green-600"></span>
                                </div>
                                <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
                                    <span className="text-blue-600">Get more than just </span> <br />
                                    <span className="text-slate-500">great software</span>
                                </h2>
                            </div>

                            <div className="flex flex-col items-start md:items-end gap-6">
                                <p className="text-slate-500 text-sm max-w-xs md:text-right leading-relaxed">
                                    All users are part of the community. As a member, you can enjoy benefits,
                                    connect with experts and industry peers.
                                </p>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="icon" className="rounded-full border-slate-200">
                                        <ChevronLeft size={20} />
                                    </Button>
                                    <Button variant="default" size="icon" className="rounded-full bg-black hover:bg-green-600 border-none">
                                        <ChevronRight size={20} className="text-white" />
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* --- Grid --- */}
                        <div className="grid md:grid-cols-3 gap-6">
                            {features.map((feature, index) => (
                                <Card key={index} className="border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300 rounded-2xl overflow-hidden group">
                                    <CardHeader className="p-6 pb-0">
                                        {feature.visual}
                                    </CardHeader>
                                    <CardContent className="p-6 space-y-4">
                                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                                            {feature.icon}
                                        </div>
                                        <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
                                        <p className="text-slate-500 text-sm leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                <section>
                    <div className="bg-white py-24 space-y-32 font-sans">

                        {/* --- TESTIMONIALS SECTION --- */}
                        <section className="container max-w-6xl mx-auto px-4">
                            <div className="text-center mb-16">
                                <div className="inline-flex items-center gap-2 text-green-600 font-medium text-xs mb-4 uppercase tracking-widest">
                                    <span className="w-6 h-[1px] bg-green-600"></span>
                                    <p className="text-black">Testimonial</p>
                                    <span className="w-6 h-[1px] bg-green-600"></span>
                                </div>
                                <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                                    What our <span className="text-slate-500">customers say</span> <br /> about Clause
                                </h2>
                            </div>

                            <div className="grid md:grid-cols-3 gap-8">
                                {testimonials.map((t, i) => (
                                    <Card key={i} className="border-slate-100 shadow-sm rounded-2xl">
                                        <CardContent className="pt-8 pb-8 flex flex-col items-center text-center">
                                            <div className="relative w-16 h-16 mb-4">

                                            </div>
                                            <h4 className="font-bold text-slate-900">{t.name}</h4>
                                            <p className="text-[11px] text-slate-400 mb-6 uppercase tracking-tight leading-tight px-4">
                                                {t.role}
                                            </p>
                                            <p className="text-slate-600 text-sm leading-relaxed mb-6 italic">
                                                "{t.content}"
                                            </p>
                                            <div className="flex gap-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                                                ))}
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </section>

                        {/* --- FAQ SECTION --- */}
                        <section className="container max-w-5xl mx-auto px-4">
                            <div className="text-center mb-16">
                                <div className="inline-flex items-center gap-2 text-green-600 font-medium text-xs mb-4 uppercase tracking-widest">
                                    <span className="w-6 h-[1px] bg-green-600"></span>
                                    <p className="text-black">FAQs</p>
                                    <span className="w-6 h-[1px] bg-green-600"></span>
                                </div>
                                <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                                    Contract.io: <span className="text-slate-500">Frequently asked</span> <br /> questions
                                </h2>
                            </div>

                            <Accordion type="single" collapsible className="grid md:grid-cols-2 gap-x-8 gap-y-2">
                                {faqs.map((faq, index) => (
                                    <AccordionItem key={index} value={`item-${index}`} className="border rounded-xl px-6 mb-2 data-[state=open]:bg-slate-50/50 data-[state=open]:border-green-200 transition-all border-slate-100">
                                        <AccordionTrigger className="text-sm font-semibold hover:no-underline text-slate-800 py-5">
                                            {faq.q}
                                        </AccordionTrigger>
                                        <AccordionContent className="text-slate-500 text-sm leading-relaxed pb-5">
                                            {faq.a}
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </section>
                    </div>
                </section>


            </main>

            <footer className="relative bg-white pt-32 pb-12 font-sans">
                {/* --- Overlapping CTA Banner --- */}
                <div className="container absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-5xl px-4">
                    <div className="bg-blue-600 rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl overflow-hidden relative">
                        {/* Decorative Sparkles/Background Elements can go here */}
                        <div className="flex-1 space-y-4 z-10 text-center md:text-left">
                            <h2 className="text-lg md:text-xl font-bold text-white tracking-tight">
                                Subscribe to our newsletter to get updates to our latest collections
                            </h2>
                            <p className="text-blue-100 text-sm">
                                Get 5% off on your first order just by subscribing to our newsletter
                            </p>
                        </div>

                        <div className="flex-1 w-full max-w-md z-10">
                            <form className="relative flex items-center">
                                <div className="absolute left-5 text-blue-300">
                                    <Mail size={18} />
                                </div>
                                <Input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="pl-16 pr-22 py-4 rounded-full bg-white/10 border-white/20 text-white placeholder:text-blue-200 focus-visible:ring-white/30 h-auto"
                                />
                                <Button
                                    type="submit"
                                    className="absolute right-2 rounded-full bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 h-auto font-bold"
                                >
                                    Subscribe
                                </Button>
                            </form>
                            <p className="text-[10px] text-blue-200 mt-4 text-center md:text-left">
                                You will be able to unsubscribe at any time. Read our privacy policy <a href="#" className="underline">here</a>.
                            </p>
                        </div>
                    </div>
                </div>

                {/* --- Main Footer Links --- */}
                <div className="container max-w-6xl mx-auto px-10 mt-10 md:mt-10 shadow-xl py-10">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-16">

                        {/* Brand Column */}
                        <div className="col-span-2 lg:col-span-1 space-y-6">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                    <div className="w-4 h-4 bg-white rounded-full opacity-80" />
                                </div>
                                <span className="font-bold text-xl tracking-tight">Easy Contracts</span>
                            </div>
                            <p className="text-slate-500 text-sm leading-relaxed">
                                Managing contracts and team data has never been easier. Streamline your workflow with our all-in-one platform.
                            </p>
                            <div className="flex gap-4 text-slate-400">
                                <Mail size={18} className="hover:text-blue-600 cursor-pointer transition-colors" />
                                <Mail size={18} className="hover:text-blue-400 cursor-pointer transition-colors" />

                            </div>
                        </div>

                        {/* Links Columns */}
                        <div>
                            <h4 className="font-bold text-slate-900 mb-6">Company</h4>
                            <ul className="space-y-4 text-sm text-slate-500">
                                <li><a href="#" className="hover:text-blue-600">About Us</a></li>
                                <li><a href="#" className="hover:text-blue-600">Services</a></li>
                                <li><a href="#" className="hover:text-blue-600">Community</a></li>
                                <li><a href="#" className="hover:text-blue-600">Testimonial</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold text-slate-900 mb-6">Support</h4>
                            <ul className="space-y-4 text-sm text-slate-500">
                                <li><a href="#" className="hover:text-blue-600">Help Center</a></li>
                                <li><a href="#" className="hover:text-blue-600 text-blue-500">Tweet @ Us</a></li>
                                <li><a href="#" className="hover:text-blue-600">Webians</a></li>
                                <li><a href="#" className="hover:text-blue-600">Feedback</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold text-slate-900 mb-6">Links</h4>
                            <ul className="space-y-4 text-sm text-slate-500">
                                <li><a href="#" className="hover:text-blue-600">Courses</a></li>
                                <li><a href="#" className="hover:text-blue-600">Become Teacher</a></li>
                                <li><a href="#" className="hover:text-blue-600">Service</a></li>
                                <li><a href="#" className="hover:text-blue-600">All in One</a></li>
                            </ul>
                        </div>

                        {/* Contact Column */}
                        <div className="space-y-6">
                            <h4 className="font-bold text-slate-900 mb-6">Contact Us</h4>
                            <div className="flex items-center gap-3 text-sm text-slate-500">
                                <Phone size={16} className="text-blue-600" />
                                <span>(91) 98765 4321 54</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-500">
                                <div className="bg-blue-600 p-1 rounded">
                                    <Mail size={12} className="text-white" />
                                </div>
                                <span className="text-blue-600 font-medium">support@mail.com</span>
                            </div>
                        </div>
                    </div>

                    {/* --- Bottom Bar --- */}
                    <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
                        <p className="text-slate-400 text-xs">
                            © Copyright by Contract.io {currentYear}. All rights reserved.
                        </p>
                        <div className="flex gap-8 text-xs font-medium text-slate-500">
                            <a href="#" className="hover:text-slate-900">Privacy Policy</a>
                            <a href="#" className="hover:text-slate-900">Terms of Use</a>
                            <a href="#" className="hover:text-slate-900">Legal</a>
                            <a href="#" className="hover:text-slate-900">Site Map</a>
                        </div>
                    </div>
                </div>
            </footer>


        </div>
    );
}