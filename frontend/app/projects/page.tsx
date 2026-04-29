"use client";

import { useState } from "react";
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
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import { Calendar as CalendarIcon } from "lucide-react";
import NextLink from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    Bell,
    BookUser,
    CheckCircle2,
    ChevronRight,
    ArrowUp,
    ClipboardCheck,
    Mail,
    MoreVertical,
    Search,
    User,
    Building2,
    ShieldCheck,
    ClipboardList,
    Download,
    Trash,
    Briefcase,
    Eye,
    Check,
    X,
    LayoutGrid,
    List,
    Filter,
    MessageSquare,
    Link as LinkIcon,
    Paperclip,
    FileText,
    ChevronLeft,
    ArrowLeft,
    History,
    Clock,
    Users,
    Plus,

} from "lucide-react";
import { mockProjects } from "@/lib/data";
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
    { label: "Create Project", href: "#", active: true },
    { label: "All Projects", href: "#" },
    { label: "Requests", href: "#" },
    { label: "Approvals", href: "#", },


];

const mockContracts = [
    { title: "Standard NDA", category: "NDA", signatory: "Jane Cooper", status: "Active", date: "22 Mar, 2024" },
    { title: "Employment Contract", category: "Employment", signatory: "John Wilson", status: "Pending", date: "20 Mar, 2024" },
    { title: "Service Level Agreement", category: "Services", signatory: "Robert Fox", status: "Expired", date: "15 Feb, 2024" },
];

const mockApprovals = [
    { title: "Marketing Partnership Agreement", sender: "Guy Hawkins", time: "2h ago", priority: "High" },
    { title: "Equipment Lease Contract", sender: "Bessie Cooper", time: "5h ago", priority: "Medium" },
];


const projectTypes = [
    { id: "Internal", label: "Internal Project", description: "Organizational projects, internal tools, and infrastructure.", icon: Building2 },
    { id: "External", label: "External Client", description: "Client-facing work, billable deliverables, and partnerships.", icon: Briefcase },
    { id: "Draft", label: "Draft / Concept", description: "Experimental projects, preliminary planning, and sandboxes.", icon: ClipboardList },
];

const availableTemplates = [
    { id: "nda", title: "Standard NDA", description: "Non-disclosure and confidentiality agreement." },
    { id: "service", title: "Service Level Agreement", description: "Service standards and performance metrics." },
    { id: "employment", title: "Employment Contract", description: "Terms and conditions for new staff." },
    { id: "partnership", title: "Partnership Agreement", description: "Collaborative venture and revenue sharing terms." },
];

const formatDate = (date: Date | undefined) => {
    if (!date) return "";
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    });
};

const FormSection = ({ title, description, children }: { title: string, description: string, children: React.ReactNode }) => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">
        <div className="space-y-1">
            <h3 className="text-sm font-semibold text-neutral-900">{title}</h3>
            <p className="text-[11px] text-neutral-500 leading-relaxed max-w-[240px]">{description}</p>
        </div>
        <div className="md:col-span-2 space-y-4">
            {children}
        </div>
    </div>
);

const SelectableCard = ({
    title,
    description,
    icon: Icon,
    selected,
    onClick,
    multi = false
}: {
    title: string,
    description: string,
    icon?: any,
    selected: boolean,
    onClick: () => void,
    multi?: boolean
}) => (
    <div
        onClick={onClick}
        className={cn(
            "relative p-5 rounded-2xl border transition-all cursor-pointer group flex flex-col h-full",
            selected
                ? "border-neutral-700 bg-neutral-50/50 ring-1 ring-neutral-700 shadow-sm"
                : "border-neutral-200 bg-white hover:border-neutral-300 hover:bg-neutral-50/50"
        )}
    >
        <div className="flex items-start justify-between mb-4">
            <div className={cn(
                "h-9 w-9 rounded-xl flex items-center justify-center transition-colors",
                selected ? "bg-neutral-900 text-white" : "bg-neutral-50 text-neutral-400 group-hover:text-neutral-900"
            )}>
                {Icon && <Icon size={18} />}
            </div>
            {multi ? (
                <div className={cn(
                    "h-4 w-4 rounded-md border flex items-center justify-center transition-all",
                    selected ? "bg-neutral-900 border-neutral-900" : "border-neutral-300"
                )}>
                    {selected && <Check size={10} className="text-white" strokeWidth={3} />}
                </div>
            ) : (
                <div className={cn(
                    "h-4 w-4 rounded-full border flex items-center justify-center transition-all",
                    selected ? "border-neutral-900" : "border-neutral-300"
                )}>
                    {selected && <div className="h-2 w-2 rounded-full bg-neutral-900" />}
                </div>
            )}
        </div>
        <div>
            <h4 className={cn("text-xs font-bold mb-1", selected ? "text-neutral-900" : "text-neutral-900")}>{title}</h4>
            <p className="text-[10px] text-neutral-400 font-medium leading-snug">{description}</p>
        </div>
    </div>
);

const MultiSelect = ({
    options,
    selected,
    onChange,
    placeholder = "Select templates..."
}: {
    options: { id: string, title: string }[],
    selected: string[],
    onChange: (selected: string[]) => void,
    placeholder?: string
}) => {
    const toggleOption = (id: string) => {
        const newSelected = selected.includes(id)
            ? selected.filter(x => x !== id)
            : [...selected, id];
        onChange(newSelected);
    };

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    className="w-full min-h-12 h-auto flex flex-wrap gap-2 justify-start items-center p-2 rounded-xl border-neutral-200 bg-white hover:bg-white text-left font-normal"
                >
                    {selected.length === 0 ? (
                        <span className="text-neutral-400 text-xs px-2">{placeholder}</span>
                    ) : (
                        <div className="flex flex-wrap gap-2 px-1">
                            {selected.map(id => {
                                const option = options.find(o => o.id === id);
                                return (
                                    <Badge
                                        key={id}
                                        variant="secondary"
                                        className="bg-neutral-100 text-neutral-900 border-neutral-200 px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1.5 group/badge transition-all hover:bg-neutral-200"
                                    >
                                        {option?.title}
                                        <X
                                            size={12}
                                            className="text-neutral-400 hover:text-neutral-900 cursor-pointer"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                toggleOption(id);
                                            }}
                                        />
                                    </Badge>
                                );
                            })}
                        </div>
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent
                className="w-[--radix-popover-trigger-width] p-2 space-y-1 rounded-2xl shadow-xl border-neutral-100 bg-white/80 backdrop-blur-xl z-[100]"
                align="start"
                sideOffset={8}
            >
                <div className="max-h-60 overflow-y-auto pr-1">
                    {options.map((opt) => (
                        <div
                            key={opt.id}
                            onClick={() => toggleOption(opt.id)}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200 group",
                                selected.includes(opt.id) ? "bg-neutral-50" : "hover:bg-neutral-50"
                            )}
                        >
                            <Checkbox
                                checked={selected.includes(opt.id)}
                                onCheckedChange={() => toggleOption(opt.id)}
                                className="border-neutral-300 data-[state=checked]:bg-neutral-900 data-[state=checked]:border-neutral-900 transition-all duration-300"
                            />
                            <div className="flex flex-col">
                                <span className={cn(
                                    "text-[11px] font-bold",
                                    selected.includes(opt.id) ? "text-neutral-900" : "text-neutral-600 group-hover:text-neutral-900"
                                )}>
                                    {opt.title}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </PopoverContent>
        </Popover>
    );
};

export default function ProjectsPage() {
    const [search, setSearch] = useState("");
    const [activeSection, setActiveSection] = useState("Create Project");
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        title: "",
        category: "NDA",
        description: "",
        effectiveDate: "",
        expiryDate: "",
        internalSignatory: "Alvin Wambia",
        externalSignatory: { name: "", email: "", role: "" },
        attachments: [],
    });

    const [projectForm, setProjectForm] = useState({
        name: "",
        client: "",
        type: "Internal",
        templates: [] as string[],
        startDate: undefined as Date | undefined,
        endDate: undefined as Date | undefined,
    });

    const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
    const selectedProject = mockProjects.find(p => p.id === selectedProjectId);

    const [viewType, setViewType] = useState<"list" | "grid">("grid");
    const [filterType, setFilterType] = useState<string>("All");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    const creationSteps = [
        "Contract Details",
        "Contract Content",
        "Parties and Signatories",
        "Approval Workflow",
        "Attachments",
        "Review and Send",
    ];

    const filteredProjects = mockProjects.filter(project => {
        const matchesSearch = project.name.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filterType === "All" || project.type === filterType;
        return matchesSearch && matchesFilter;
    });

    const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
    const calculateTimeLeft = (endDateStr: string) => {
        const end = new Date(endDateStr);
        const now = new Date();
        const diff = end.getTime() - now.getTime();
        const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

        if (days < 0) return { label: "Overdue", value: `${Math.abs(days)} days overdue`, color: "text-red-500" };
        if (days === 0) return { label: "Due Today", value: "Expires tonight", color: "text-amber-500" };
        return { label: "Time Left", value: `${days} days remaining`, color: "text-emerald-500" };
    };

    const paginatedProjects = filteredProjects.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div className="flex h-screen  font-sans antialiased text-neutral-900 overflow-auto">

            <Sidebar />

            <main className="flex-1 flex flex-col min-w-0 h-full">
                {/* --- Shared Global Header --- */}
                <Header title="Project Dashboard" />

                {/* --- Scrollable Content --- */}
                <div className="flex ">


                    <div className="flex gap-10">
                        {/* Sidebar */}
                        <aside className="w-56 shrink-0 space-y-1 mt-8 ml-8 sticky top-20 self-start h-fit">
                            {sidebarLinks.map(({ label, href, active }) => {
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
                                    {activeSection === "Create Project" && (
                                        <div className="space-y-12 pb-20">
                                            <FormSection
                                                title="Project Name"
                                                description="Choose a clear and descriptive name for your project."
                                            >
                                                <Input
                                                    placeholder="e.g. Q2 Marketing Expansion"
                                                    className="h-12 text-sm rounded-xl border-neutral-200 bg-white shadow-sm focus:border-neutral-200 focus:neutral-200"
                                                    value={projectForm.name}
                                                    onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
                                                />
                                            </FormSection>

                                            <FormSection
                                                title="Client Name"
                                                description="Identify the client or organization associated with this project."
                                            >
                                                <Input
                                                    placeholder="e.g. Acme Corp"
                                                    className="h-12 text-sm rounded-xl border-neutral-200 bg-white shadow-sm focus:border-neutral-200 focus:neutral-200"
                                                    value={projectForm.client}
                                                    onChange={(e) => setProjectForm({ ...projectForm, client: e.target.value })}
                                                />
                                            </FormSection>

                                            <FormSection
                                                title="Project Type"
                                                description="Select the classification that best fits this project's scope."
                                            >
                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                                    {projectTypes.map((type) => (
                                                        <SelectableCard
                                                            key={type.id}
                                                            title={type.label}
                                                            description={type.description}
                                                            icon={type.icon}
                                                            selected={projectForm.type === type.id}
                                                            onClick={() => setProjectForm({ ...projectForm, type: type.id })}
                                                        />
                                                    ))}
                                                </div>
                                            </FormSection>

                                            <FormSection
                                                title="Contract Templates"
                                                description="Choose one or more templates to be used within this project."
                                            >
                                                <MultiSelect
                                                    options={availableTemplates}
                                                    selected={projectForm.templates}
                                                    onChange={(newTemplates) => setProjectForm({ ...projectForm, templates: newTemplates })}
                                                    placeholder="Choose contract templates..."
                                                />
                                            </FormSection>

                                            <FormSection
                                                title="Project Timeline"
                                                description="Set the expected duration for this project implementation."
                                            >
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div className="space-y-2">
                                                        <Label className="text-[10px] font-bold uppercase text-neutral-400 tracking-wider">Start Date</Label>
                                                        <Popover>
                                                            <PopoverTrigger asChild>
                                                                <Button
                                                                    variant="outline"
                                                                    className={cn(
                                                                        "w-full h-12 justify-start text-left font-normal rounded-xl border-neutral-200 bg-white shadow-sm",
                                                                        !projectForm.startDate && "text-neutral-400"
                                                                    )}
                                                                >
                                                                    <CalendarIcon className="mr-2 h-4 w-4 text-neutral-400" />
                                                                    {projectForm.startDate ? formatDate(projectForm.startDate) : <span className="text-xs">Pick start date</span>}
                                                                </Button>
                                                            </PopoverTrigger>
                                                            <PopoverContent className="w-auto p-0" align="start">
                                                                <Calendar
                                                                    mode="single"
                                                                    selected={projectForm.startDate}
                                                                    onSelect={(date: Date | undefined) => {
                                                                        setProjectForm({
                                                                            ...projectForm,
                                                                            startDate: date,
                                                                            endDate: (date && projectForm.endDate && date >= projectForm.endDate) ? undefined : projectForm.endDate
                                                                        });
                                                                    }}
                                                                    initialFocus
                                                                />
                                                            </PopoverContent>
                                                        </Popover>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <Label className="text-[10px] font-bold uppercase text-neutral-400 tracking-wider">End Date</Label>
                                                        <Popover>
                                                            <PopoverTrigger asChild>
                                                                <Button
                                                                    variant="outline"
                                                                    className={cn(
                                                                        "w-full h-12 justify-start text-left font-normal rounded-xl border-neutral-200 bg-white shadow-sm",
                                                                        !projectForm.endDate && "text-neutral-400"
                                                                    )}
                                                                >
                                                                    <CalendarIcon className="mr-2 h-4 w-4 text-neutral-400" />
                                                                    {projectForm.endDate ? formatDate(projectForm.endDate) : <span className="text-xs">Pick end date</span>}
                                                                </Button>
                                                            </PopoverTrigger>
                                                            <PopoverContent className="w-auto p-0" align="start">
                                                                <Calendar
                                                                    mode="single"
                                                                    selected={projectForm.endDate}
                                                                    onSelect={(date: Date | undefined) => setProjectForm({ ...projectForm, endDate: date })}
                                                                    disabled={(date) =>
                                                                        projectForm.startDate ? date <= projectForm.startDate : false
                                                                    }
                                                                    initialFocus
                                                                />
                                                            </PopoverContent>
                                                        </Popover>
                                                    </div>
                                                </div>
                                            </FormSection>

                                            <div className="pt-8 border-t border-neutral-100 flex items-center justify-between">
                                                <Button
                                                    variant="ghost"
                                                    className="text-neutral-500 hover:text-neutral-900 font-bold text-xs"
                                                    onClick={() => setProjectForm({ name: "", client: "", type: "Internal", templates: [], startDate: undefined, endDate: undefined })}
                                                >
                                                    Discard Changes
                                                </Button>
                                                <Button className="bg-black hover:bg-neutral-800 text-white rounded-3xl px-4 h-10 text-xs font-bold  transition-all active:scale-[0.98]">
                                                    Create Project
                                                </Button>
                                            </div>
                                        </div>
                                    )}

                                    {activeSection === "All Projects" && (
                                        <div className="space-y-6 pb-20">
                                            {selectedProject ? (
                                                <motion.div
                                                    initial={{ opacity: 0, x: 20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    className="space-y-8"
                                                >
                                                    {/* Detail Header */}
                                                    <div className="flex items-center justify-between bg-white p-6 rounded-[32px] border border-neutral-100 ">
                                                        <div className="flex items-center gap-4">
                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                                className="h-10 w-10 rounded-full hover:bg-neutral-50"
                                                                onClick={() => setSelectedProjectId(null)}
                                                            >
                                                                <ArrowLeft size={20} />
                                                            </Button>
                                                            <div className="space-y-1">
                                                                <div className="flex items-center gap-2">
                                                                    <span className="text-xs text-neutral-400 font-medium ">All Projects / </span>
                                                                    <span className="text-xs text-neutral-900 font-medium ">{selectedProject.name}</span>
                                                                </div>
                                                                <h3 className="text-xl font-bold text-neutral-900">{selectedProject.name}</h3>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-3">
                                                            <Badge className={cn(
                                                                "px-4 py-1.5 rounded-full text-xs font-bold border-none",
                                                                selectedProject.status === "Active" ? "bg-emerald-50 text-emerald-600" : "bg-neutral-100 text-neutral-500"
                                                            )}>
                                                                {selectedProject.status}
                                                            </Badge>
                                                            <Button className="bg-black hover:bg-neutral-800 text-white rounded-full h-8 px-4 text-xs font-medium">
                                                                Manage Project
                                                            </Button>
                                                        </div>
                                                    </div>

                                                    {/* Detail Stats */}
                                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                                        <div className="bg-white p-6 rounded-xl border border-neutral-200  flex items-center gap-4">
                                                            <div className="h-12 w-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-500">
                                                                <Clock size={24} />
                                                            </div>
                                                            <div>
                                                                <p className="text-xs text-neutral-900 font-bold ">{calculateTimeLeft(selectedProject.endDate).label}</p>
                                                                <p className={cn("text-sm", calculateTimeLeft(selectedProject.endDate).color)}>
                                                                    {calculateTimeLeft(selectedProject.endDate).value}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className="bg-white p-6 rounded-xl border border-neutral-200  flex items-center gap-4">
                                                            <div className="h-12 w-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-500">
                                                                <FileText size={24} />
                                                            </div>
                                                            <div>
                                                                <p className="text-xs text-neutral-900 font-bold ">Total Contracts</p>
                                                                <p className="text-sm text-neutral-900">{selectedProject.contracts?.length || 0} Documents</p>
                                                            </div>
                                                        </div>
                                                        <div className="bg-white p-6 rounded-xl border border-neutral-200  flex items-center gap-4">
                                                            <div className="h-12 w-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500">
                                                                <Users size={24} />
                                                            </div>
                                                            <div>
                                                                <p className="text-xs text-neutral-900 font-bold ">Stakeholders</p>
                                                                <p className="text-sm text-neutral-900">
                                                                    {Array.from(new Set(selectedProject.contracts?.map(c => c.signatory))).length} Active
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Main Content Grid */}
                                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                                        <div className="lg:col-span-2 space-y-8">
                                                            <div className="bg-white p-8 rounded-[32px] border border-neutral-100 shadow-sm space-y-6">
                                                                <h4 className="text-xs font-bold text-neutral-900  flex items-center gap-2">
                                                                    <ClipboardList size={16} className="text-neutral-300" />
                                                                    Project Overview
                                                                </h4>
                                                                <p className="text-sm text-neutral-500 leading-relaxed">
                                                                    {selectedProject.description}
                                                                </p>
                                                                <div className="grid grid-cols-2 gap-8 pt-6 border-t border-neutral-50">
                                                                    <div className="space-y-2">
                                                                        <p className="text-[10px] text-neutral-900 font-bold">Client / Division</p>
                                                                        <div className="flex items-center gap-2">
                                                                            <Building2 size={16} className="text-neutral-300" />
                                                                            <p className="text-sm font-bold text-neutral-900">{selectedProject.client}</p>
                                                                        </div>
                                                                    </div>
                                                                    <div className="space-y-2">
                                                                        <p className="text-[10px] text-neutral-900 font-bold ">Project Type</p>
                                                                        <div className="flex items-center gap-2">
                                                                            <Badge variant="secondary" className="bg-neutral-50 text-neutral-500 font-bold border-none px-3 py-1">
                                                                                {selectedProject.type}
                                                                            </Badge>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {/* History / Activity - Should show the activities a contract goes through e.g rejected, signed and approved, cancelled */}
                                                            <div className="bg-white p-8 rounded-[32px] border border-neutral-200  space-y-6">
                                                                <h4 className="text-xs font-bold text-neutral-900  flex items-center gap-2">
                                                                    <History size={16} className="text-neutral-300" />
                                                                    Recent Activity
                                                                </h4>
                                                                <div className="space-y-6">
                                                                    {[1, 2].map((i) => (
                                                                        <div key={i} className="flex gap-4 relative">
                                                                            {i === 1 && <div className="absolute left-[11px] top-8 bottom-[-24px] w-px bg-neutral-100" />}
                                                                            <div className="h-6 w-6 rounded-full bg-neutral-50 border border-neutral-100 flex items-center justify-center shrink-0">
                                                                                <div className="h-2 w-2 rounded-full bg-neutral-300" />
                                                                            </div>
                                                                            <div className="space-y-1">
                                                                                <p className="text-xs font-bold text-neutral-900">Contract status updated for {selectedProject.name}</p>
                                                                                <p className="text-[10px] text-neutral-400">by System Admin • {i === 1 ? 'Just now' : 'Yesterday at 4:30 PM'}</p>
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {/* Contracts Sidebar -  Should only show contracts that have been through the full contract sign flow*/}
                                                        <div className="space-y-8">
                                                            <div className="bg-white p-6 rounded-[32px] border border-neutral-200  space-y-6">
                                                                <h4 className="text-xs font-bold text-neutral-900 flex items-center justify-between">
                                                                    <span>Signed Contracts</span>
                                                                    <Badge className="bg-emerald-50 text-emerald-600 border-none font-bold">
                                                                        {selectedProject.contracts?.filter(c => c.status === "Signed").length}
                                                                    </Badge>
                                                                </h4>
                                                                <div className="space-y-4">
                                                                    {selectedProject.contracts?.map((contract) => (
                                                                        <div key={contract.id} className="p-4 rounded-2xl bg-neutral-50/50 border border-neutral-50 space-y-3 group hover:bg-white hover:shadow-md hover:shadow-neutral-100/50 transition-all">
                                                                            <div className="flex items-start justify-between">
                                                                                <div className="h-8 w-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-neutral-400">
                                                                                    <FileText size={16} />
                                                                                </div>
                                                                                <Badge variant="outline" className={cn(
                                                                                    "text-[9px] font-black border-none px-2",
                                                                                    contract.status === "Signed" ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                                                                                )}>
                                                                                    {contract.status}
                                                                                </Badge>
                                                                            </div>
                                                                            <div className="space-y-1">
                                                                                <p className="text-xs font-bold text-neutral-900 leading-tight">{contract.title}</p>
                                                                                <div className="flex items-center gap-1">
                                                                                    <User size={10} className="text-neutral-400" />
                                                                                    <div className="flex flex-col">
                                                                                        <p className="text-[10px] text-neutral-500 font-medium">{contract.signatory}</p>
                                                                                        <p className="text-[9px] text-neutral-400 font-medium leading-tight">{contract.role}</p>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                            {contract.date !== "-" && (
                                                                                <div className="flex items-center gap-1.5 pt-2 border-t border-neutral-100/50">
                                                                                    <CalendarIcon size={10} className="text-neutral-300" />
                                                                                    <p className="text-[9px] text-neutral-400 font-bold uppercase tracking-widest">{contract.date}</p>
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                                <div className="space-y-3 pt-2">
                                                                    <Button className="w-full bg-black hover:bg-neutral-800 text-white rounded-2xl text-[10px] font-medium h-8 transition-all active:scale-[0.98]">
                                                                        <Plus className="w-3.5 h-3.5 mr-2" />
                                                                        Create Contract
                                                                    </Button>
                                                                    <Button variant="outline" className="w-full rounded-2xl border-neutral-100 text-[10px] font-medium  h-8 hover:bg-neutral-50">
                                                                        View Documentation
                                                                    </Button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            ) : (
                                                <>
                                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-[32px] border border-neutral-100 shadow-sm">
                                                        <div className="relative flex-1 max-w-md">
                                                            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-300" />
                                                            <Input
                                                                placeholder="Search projects..."
                                                                className="h-11 pl-12 rounded-xl border-neutral-200 bg-neutral-50/20 text-xs focus:ring-1 focus:ring-neutral-200"
                                                                value={search}
                                                                onChange={(e) => {
                                                                    setSearch(e.target.value);
                                                                    setCurrentPage(1); // Reset to page 1 on search
                                                                }}
                                                            />
                                                        </div>

                                                        <div className="flex items-center gap-3">
                                                            <Select value={filterType} onValueChange={setFilterType}>
                                                                <SelectTrigger className="h-11 w-40 rounded-xl border-neutral-100 bg-white text-xs font-semibold px-4 border shadow-none">
                                                                    <Filter className="w-3.5 h-3.5 mr-2 text-neutral-400" />
                                                                    <SelectValue placeholder="Project Type" />
                                                                </SelectTrigger>
                                                                <SelectContent className="rounded-xl border-neutral-100 shadow-xl">
                                                                    <SelectItem value="All" className="text-xs">All Types</SelectItem>
                                                                    <SelectItem value="Internal" className="text-xs">Internal</SelectItem>
                                                                    <SelectItem value="External" className="text-xs">External</SelectItem>
                                                                    <SelectItem value="Draft" className="text-xs">Draft</SelectItem>
                                                                </SelectContent>
                                                            </Select>

                                                            <div className="h-9 w-px bg-neutral-100 mx-2" />

                                                            <div className="flex bg-neutral-50 p-1 rounded-xl border border-neutral-100">
                                                                <Button
                                                                    variant={viewType === "grid" ? "secondary" : "ghost"}
                                                                    size="icon"
                                                                    onClick={() => setViewType("grid")}
                                                                    className={cn(
                                                                        "h-8 w-8 rounded-lg transition-all",
                                                                        viewType === "grid" ? "bg-white shadow-sm text-black" : "text-neutral-400"
                                                                    )}
                                                                >
                                                                    <LayoutGrid size={16} />
                                                                </Button>
                                                                <Button
                                                                    variant={viewType === "list" ? "secondary" : "ghost"}
                                                                    size="icon"
                                                                    onClick={() => setViewType("list")}
                                                                    className={cn(
                                                                        "h-8 w-8 rounded-lg transition-all",
                                                                        viewType === "list" ? "bg-white shadow-sm text-black" : "text-neutral-400"
                                                                    )}
                                                                >
                                                                    <List size={16} />
                                                                </Button>
                                                            </div>

                                                            <Button
                                                                onClick={() => setActiveSection("Create Project")}
                                                                className="bg-black hover:bg-neutral-800 text-white rounded-3xl h-10 px-4 text-xs font-bold transition-all"
                                                            >
                                                                New Project
                                                            </Button>
                                                        </div>
                                                    </div>

                                                    <AnimatePresence mode="wait">
                                                        <motion.div
                                                            key={viewType + filterType + search + currentPage}
                                                            initial={{ opacity: 0, scale: 0.99 }}
                                                            animate={{ opacity: 1, scale: 1 }}
                                                            exit={{ opacity: 0, scale: 0.99 }}
                                                            transition={{ duration: 0.2 }}
                                                        >
                                                            {viewType === "list" ? (
                                                                <div className="space-y-4">
                                                                    <div className="bg-white border border-neutral-100 rounded-lg overflow-hidden shadow-sm text-xs">
                                                                        <table className="w-full text-left border-collapse">
                                                                            <thead>
                                                                                <tr className="bg-white border-b border-neutral-100 text-black">
                                                                                    <th className="px-8 py-5 text-xs font-semibold">Project Details</th>
                                                                                    <th className="px-8 py-5 text-xs font-semibold">Classification</th>
                                                                                    <th className="px-8 py-5 text-xs font-semibold">Timeline</th>
                                                                                    <th className="px-8 py-5 text-xs font-semibold text-right">Status</th>
                                                                                    <th className="px-8 py-5 text-xs font-semibold text-right w-16"></th>
                                                                                </tr>
                                                                            </thead>
                                                                            <tbody className="divide-y divide-neutral-50">
                                                                                {paginatedProjects.map((project, i) => (
                                                                                    <tr
                                                                                        key={project.id}
                                                                                        className={cn(
                                                                                            "group transition-all cursor-pointer",
                                                                                            i % 2 === 0 ? "bg-white" : "bg-neutral-50/40"
                                                                                        )}
                                                                                    >
                                                                                        <td className="px-8 py-6">
                                                                                            <div className="space-y-1">
                                                                                                <p className="text-sm font-bold text-neutral-900 group-hover:text-black transition-colors">{project.name}</p>
                                                                                                <span className="text-[10px] text-neutral-400 font-medium">{project.templates.length} Templates Attached</span>
                                                                                            </div>
                                                                                        </td>
                                                                                        <td className="px-8 py-6">
                                                                                            <Badge variant="outline" className="text-[9px] font-black bg-neutral-50 border-neutral-200 text-neutral-500 rounded-lg px-2 py-0.5">
                                                                                                {project.type}
                                                                                            </Badge>
                                                                                        </td>
                                                                                        <td className="px-8 py-6">
                                                                                            <div className="flex flex-col">
                                                                                                <span className="text-xs font-bold text-neutral-700">{project.startDate}</span>
                                                                                                <span className="text-[10px] text-neutral-400 font-medium">to {project.endDate}</span>
                                                                                            </div>
                                                                                        </td>
                                                                                        <td className="px-8 py-6 text-right">
                                                                                            <div className="inline-flex items-center gap-2">
                                                                                                <div className={cn(
                                                                                                    "h-1.5 w-1.5 rounded-full",
                                                                                                    project.status === "Active" ? "bg-emerald-500" : project.status === "Pending" ? "bg-amber-500" : "bg-neutral-300"
                                                                                                )} />
                                                                                                <span className={cn(
                                                                                                    "text-[10px] font-black uppercase tracking-tight",
                                                                                                    project.status === "Active" ? "text-emerald-600" : project.status === "Pending" ? "text-amber-600" : "text-neutral-500"
                                                                                                )}>{project.status}</span>
                                                                                            </div>
                                                                                        </td>
                                                                                        <td className="px-8 py-6 text-right">
                                                                                            <DropdownMenu>
                                                                                                <DropdownMenuTrigger asChild>
                                                                                                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-neutral-300 hover:text-neutral-900 transition-all">
                                                                                                        <MoreVertical size={16} />
                                                                                                    </Button>
                                                                                                </DropdownMenuTrigger>
                                                                                                <DropdownMenuContent align="end" className="w-40 rounded-xl border-neutral-100 shadow-xl bg-white/80 backdrop-blur-xl">
                                                                                                    <DropdownMenuItem
                                                                                                        className="text-xs font-medium cursor-pointer py-2 hover:bg-neutral-50 rounded-lg mx-1"
                                                                                                        onClick={() => setSelectedProjectId(project.id)}
                                                                                                    >
                                                                                                        <Eye className="w-3.5 h-3.5 mr-2 text-neutral-400" />
                                                                                                        View Project
                                                                                                    </DropdownMenuItem>
                                                                                                    <DropdownMenuItem className="text-xs font-medium cursor-pointer py-2 hover:bg-neutral-50 rounded-lg mx-1">
                                                                                                        <ArrowUp className="w-3.5 h-3.5 mr-2 text-neutral-400" />
                                                                                                        Update Status
                                                                                                    </DropdownMenuItem>
                                                                                                    <DropdownMenuSeparator className="bg-neutral-50 my-1" />
                                                                                                    <DropdownMenuItem className="text-xs font-medium cursor-pointer py-2 text-red-600 focus:text-red-600 focus:bg-red-50/50 rounded-lg mx-1">
                                                                                                        <Trash className="w-3.5 h-3.5 mr-2" />
                                                                                                        Delete Project
                                                                                                    </DropdownMenuItem>
                                                                                                </DropdownMenuContent>
                                                                                            </DropdownMenu>
                                                                                        </td>
                                                                                    </tr>
                                                                                ))}
                                                                                {paginatedProjects.length === 0 && (
                                                                                    <tr>
                                                                                        <td colSpan={5} className="px-8 py-20 text-center text-neutral-400 text-xs font-medium">
                                                                                            No projects found.
                                                                                        </td>
                                                                                    </tr>
                                                                                )}
                                                                            </tbody>
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            ) : (
                                                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                                                    {paginatedProjects.map((project) => (
                                                                        <Card key={project.id} className="rounded-[24px] border-neutral-100/80 overflow-hidden group hover:border-neutral-200 transition-all duration-300 hover:shadow-xl hover:shadow-neutral-100/30 flex flex-col bg-white">
                                                                            <div className="p-6 pb-2 flex-1 space-y-2">
                                                                                <div className="flex items-start justify-between">
                                                                                    <h4 className="text-sm font-bold text-neutral-900 leading-tight">
                                                                                        {project.name}
                                                                                    </h4>
                                                                                    <DropdownMenu>
                                                                                        <DropdownMenuTrigger asChild>
                                                                                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-neutral-300 hover:text-neutral-900 transition-all -mr-2 -mt-1">
                                                                                                <MoreVertical size={16} />
                                                                                            </Button>
                                                                                        </DropdownMenuTrigger>
                                                                                        <DropdownMenuContent align="end" className="w-40 rounded-xl border-neutral-100 shadow-xl bg-white/80 backdrop-blur-xl">
                                                                                            <DropdownMenuItem
                                                                                                className="text-xs font-medium cursor-pointer py-2 hover:bg-neutral-50 rounded-lg mx-1"
                                                                                                onClick={() => setSelectedProjectId(project.id)}
                                                                                            >
                                                                                                <Eye className="w-3.5 h-3.5 mr-2 text-neutral-400" />
                                                                                                View
                                                                                            </DropdownMenuItem>
                                                                                            <DropdownMenuItem className="text-xs font-medium cursor-pointer py-2 hover:bg-neutral-50 rounded-lg mx-1">
                                                                                                <ArrowUp className="w-3.5 h-3.5 mr-2 text-neutral-400" />
                                                                                                Update
                                                                                            </DropdownMenuItem>
                                                                                            <DropdownMenuSeparator className="bg-neutral-50 my-1" />
                                                                                            <DropdownMenuItem className="text-xs font-medium cursor-pointer py-2 text-red-600 focus:text-red-600 focus:bg-red-50/50 rounded-lg mx-1">
                                                                                                <Trash className="w-3.5 h-3.5 mr-2" />
                                                                                                Delete
                                                                                            </DropdownMenuItem>
                                                                                        </DropdownMenuContent>
                                                                                    </DropdownMenu>
                                                                                </div>
                                                                                <p className="text-xs text-neutral-400 font-medium leading-relaxed line-clamp-2">
                                                                                    {project.description}
                                                                                </p>

                                                                                <div className="flex items-center justify-between pt-2">
                                                                                    <Badge variant="secondary" className="bg-indigo-50/50 text-indigo-600 text-[11px] font-bold px-3 py-1.5 rounded-lg border-none shadow-none">
                                                                                        {project.type === "Draft" ? "Development" : project.type}
                                                                                    </Badge>

                                                                                </div>
                                                                            </div>

                                                                            <div className="h-px bg-neutral-100/60" />

                                                                            <div className="px-6 py-4 pt-1 flex items-center justify-between bg-white">
                                                                                <div className="flex items-center gap-4 text-neutral-400">
                                                                                    <div className="flex items-center gap-1.5 group/icon cursor-pointer">
                                                                                        <FileText size={18} className="text-neutral-300 group-hover/icon:text-neutral-500 transition-colors" />
                                                                                        <span className="text-[13px] font-bold text-neutral-400 group-hover/icon:text-neutral-600">{project.commentsCount}</span>
                                                                                    </div>

                                                                                </div>
                                                                                <div className="flex items-center gap-2 text-neutral-400">
                                                                                    <CalendarIcon size={18} className="text-neutral-300" />
                                                                                    <span className="text-[13px] font-bold text-neutral-400">
                                                                                        {project.id === "1" ? "Tomorrow" : project.endDate}
                                                                                    </span>
                                                                                </div>
                                                                            </div>
                                                                        </Card>
                                                                    ))}
                                                                </div>
                                                            )}
                                                        </motion.div>
                                                    </AnimatePresence>

                                                    {/* Pagination Controls */}
                                                    {totalPages > 1 && (
                                                        <div className="flex items-center justify-between border-t border-neutral-100 pt-6">
                                                            <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                                                                Showing {Math.min(filteredProjects.length, (currentPage - 1) * itemsPerPage + 1)}-{Math.min(filteredProjects.length, currentPage * itemsPerPage)} of {filteredProjects.length} Projects
                                                            </p>
                                                            <div className="flex items-center gap-2">
                                                                <Button
                                                                    variant="outline"
                                                                    size="icon"
                                                                    disabled={currentPage === 1}
                                                                    onClick={() => setCurrentPage(prev => prev - 1)}
                                                                    className="h-8 w-8 rounded-lg border-neutral-100 text-neutral-400 disabled:opacity-30"
                                                                >
                                                                    <ChevronLeft size={14} />
                                                                </Button>

                                                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                                                    <Button
                                                                        key={page}
                                                                        variant={currentPage === page ? "secondary" : "ghost"}
                                                                        onClick={() => setCurrentPage(page)}
                                                                        className={cn(
                                                                            "h-8 w-8 rounded-lg text-xs font-bold",
                                                                            currentPage === page ? "bg-neutral-900 text-white hover:bg-neutral-800" : "text-neutral-400 hover:text-neutral-900"
                                                                        )}
                                                                    >
                                                                        {page}
                                                                    </Button>
                                                                ))}

                                                                <Button
                                                                    variant="outline"
                                                                    size="icon"
                                                                    disabled={currentPage === totalPages}
                                                                    onClick={() => setCurrentPage(prev => prev + 1)}
                                                                    className="h-8 w-8 rounded-lg border-neutral-100 text-neutral-400 disabled:opacity-30"
                                                                >
                                                                    <ChevronRight size={14} />
                                                                </Button>
                                                            </div>
                                                        </div>
                                                    )}
                                                </>
                                            )}
                                        </div>
                                    )}

                                    {activeSection === "Approvals" && (
                                        <div className="space-y-8">
                                            <div className="grid grid-cols-2 gap-8">
                                                {mockApprovals.map((approval, i) => (
                                                    <div key={i} className="bg-white border border-neutral-100 p-8 rounded-[32px] shadow-sm shadow-neutral-100/50 space-y-6 group hover:border-blue-100 transition-all">
                                                        <div className="flex items-start justify-between">
                                                            <div className="space-y-1">
                                                                <Badge className={cn("text-[9px] font-semibold px-2", approval.priority === "High" ? "bg-red-50 text-red-600 border-red-100" : "bg-neutral-50 text-neutral-500")}>{approval.priority} Priority</Badge>
                                                                <h4 className="text-sm pt-2 font-semibold text-neutral-900 ">{approval.title}</h4>
                                                            </div>
                                                            <div className="h-10 w-10 rounded-xl bg-neutral-50 flex items-center justify-center text-neutral-300 group-hover:text-blue-500 transition-all">
                                                                <ShieldCheck size={20} />
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center justify-between pt-4 border-t border-neutral-50">
                                                            <div className="flex items-center gap-3">
                                                                <Avatar className="h-8 w-8">
                                                                    <AvatarFallback className="text-[10px] bg-neutral-100 font-bold">{approval.sender.charAt(0)}</AvatarFallback>
                                                                </Avatar>
                                                                <div>
                                                                    <p className="text-xs font-bold text-neutral-900">{approval.sender}</p>
                                                                    <p className="text-[10px] text-neutral-400 font-bold ">{approval.time}</p>
                                                                </div>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <DropdownMenu>
                                                                    <DropdownMenuTrigger asChild>
                                                                        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 transition-all">
                                                                            <MoreVertical size={18} />
                                                                        </Button>
                                                                    </DropdownMenuTrigger>
                                                                    <DropdownMenuContent>
                                                                        <DropdownMenuItem>
                                                                            <Eye />
                                                                            View
                                                                        </DropdownMenuItem>
                                                                        <DropdownMenuItem>
                                                                            <Check />
                                                                            Approve
                                                                        </DropdownMenuItem>
                                                                        <DropdownMenuItem>
                                                                            <X />
                                                                            Reject
                                                                        </DropdownMenuItem>

                                                                    </DropdownMenuContent>
                                                                </DropdownMenu>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {activeSection === "Requests" && (
                                        <div className="flex flex-col items-center justify-center py-40 bg-neutral-50/50 rounded-[48px] border-2 border-dashed border-neutral-100 space-y-6">
                                            <div className="h-20 w-20 rounded-[28px] bg-white flex items-center justify-center">
                                                <Mail className="h-8 w-8 text-neutral-200" />
                                            </div>
                                            <div className="text-center space-y-2">
                                                <h3 className="text-xl font-semibold text-neutral-900  uppercase">No Open Requests</h3>
                                                <p className="text-sm text-neutral-400 max-w-xs font-medium">When users request access to specific agreements, they will appear here for your review.</p>
                                            </div>
                                        </div>
                                    )}

                                    {activeSection === "Templates" && (
                                        <div className="grid grid-cols-3 gap-6 pb-20">
                                            {[
                                                { name: "Non-Disclosure Agreement", count: 12, icon: Briefcase },
                                                { name: "Service Agreement", count: 8, icon: Building2 },
                                                { name: "Employment Contract", count: 24, icon: User },
                                            ].map((tpl, i) => (
                                                <div key={i} className=" bg-white border hover:border-neutral-200 border-neutral-100 p-6 rounded-[28px]  group transition-all cursor-pointer">
                                                    <div className=" h-10 w-10 rounded-xl bg-neutral-50  flex items-center space-x-45 justify-between  mb-4 transition-all ">

                                                        <div className="flex items-center">
                                                            <tpl.icon size={20} className="text-neutral-400 " />
                                                        </div>

                                                        <div className="flex items-center justify-end">
                                                            <DropdownMenu>
                                                                <DropdownMenuTrigger asChild>
                                                                    <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 transition-all">
                                                                        <MoreVertical size={18} />
                                                                    </Button>
                                                                </DropdownMenuTrigger>
                                                                <DropdownMenuContent>
                                                                    <DropdownMenuItem>
                                                                        <Eye />
                                                                        View
                                                                    </DropdownMenuItem>

                                                                    <DropdownMenuItem>
                                                                        <ArrowUp />
                                                                        Update
                                                                    </DropdownMenuItem>

                                                                    <DropdownMenuItem>
                                                                        <Trash />
                                                                        Delete
                                                                    </DropdownMenuItem>


                                                                </DropdownMenuContent>
                                                            </DropdownMenu>
                                                        </div>

                                                    </div>
                                                    <h5 className="text-sm font-semibold text-neutral-900  leading-tight mb-2">{tpl.name}</h5>
                                                    <p className="text-xs text-neutral-400  font-semibold ">{tpl.count} Active Uses</p>
                                                </div>
                                            ))}
                                            <button className="border-2 border-dashed border-neutral-100 rounded-[28px] p-6 flex flex-col items-center justify-center gap-2 hover:bg-neutral-50 transition-all group">
                                                <div className="h-10 w-10 rounded-full bg-neutral-100 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                                                    <span className="text-lg font-bold">+</span>
                                                </div>
                                                <span className="text-xs font-semibold text-neutral-400 ">New Template</span>
                                            </button>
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