"use client";


import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from "@/lib/supabaseClient";


import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  FileText,
  TrendingUp,
  Calendar,
  ArrowLeft,
  X,
  User, Users, Building2,
  CheckCircle2,
  Building,
  Mail,
  MapPin,
  CreditCard,
  Briefcase,
  Globe,
  Languages,
  BadgePercent,
  Plus,
  Download,
  ChevronRight,
  Users2,
  Loader2
} from "lucide-react";

const contractTypes = [
  {
    id: "soleProprietorship",
    title: "Sole Proprietorship",
    description: "A solo-run organisation where you're the only one who runs contracts.",
    icon: <User className="w-8 h-8 text-slate-400" />,
  },
  {
    id: "partnership",
    title: "Partnership",
    description: "A dual-ran company where contracts would require approval by the two shared owners.",
    icon: <Users className="w-8 h-8 text-slate-400" />,
  },
  {
    id: "ltdCompany",
    title: "Limited Company",
    description: "A company where there are structured steps to approve contracts.",
    icon: <Building2 className="w-8 h-8 text-slate-400" />,
  },
];

export default function ContractSelectionPage() {

  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"selection" | "form" | "join">("selection");
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1
    orgStructure: "soleProprietorship",
    // Step 2
    companyName: "",
    registrationNumber: "",
    officialEmail: "",
    industry: "",
    // Step 3
    companyCountry: "",
    companyAddress: "",
    postalCode: "",
    yearOfEstablishment: "",
    // Step 4
    companyLogo: "",
    companyDescription: "",
    companyWebsite: "",

    // Step 5
    defaultLanguage: "",
    defaultDateFormat: "",

    // Meta Data
    adminName: "",
    corporateRole: "Admin",
    termsAccepted: false,
  });

  const [invitationCode, setInvitationCode] = useState("");
  const [inviteDetails, setInviteDetails] = useState<{ organization_name: string, invited_by: string, role: string } | null>(null);
  const [isFetchingDetails, setIsFetchingDetails] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const response = await fetch('/api/auth/me');
        if (!response.ok) {
          router.push("/auth");
          return;
        }

        const data = await response.json();
        const user = data.user;

        // Capture token from URL if exists
        const params = new URLSearchParams(window.location.search);
        let token = params.get("token");
        if (token) {
          if (token.includes("token=")) {
            token = token.split("token=").pop() || token;
          }
          setInvitationCode(token);
          setView("join");

          // Fetch invitation details
          setIsFetchingDetails(true);
          fetch(`http://localhost:8000/invitation-details/${token}`, {
            credentials: 'include'
          })
            .then(res => res.ok ? res.json() : null)
            .then(data => {
              if (data) setInviteDetails(data);
              setIsFetchingDetails(false);
            })
            .catch(err => {
              console.error("Error fetching invitation details:", err);
              setIsFetchingDetails(false);
            });
        }

        // Pre-fill admin name from profile or metadata
        const fullName = user.full_name || user.user_metadata?.full_name || "";
        setFormData(prev => ({
          ...prev,
          adminName: fullName
        }));

        setLoading(false);
      } catch (err) {
        console.error("Session verification failed:", err);
        router.push("/auth");
      }
    };

    checkUser();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center font-sans">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-400 font-medium">Securing your session...</p>
        </div>
      </div>
    );
  }

  const totalSteps = 6;
  const progress = (currentStep / totalSteps) * 100;

  const validateStep = () => {
    if (currentStep === 2) {
      return formData.companyName && formData.officialEmail;
    }
    if (currentStep === 3) {
      return formData.companyCountry && formData.companyAddress;
    }
    return true;
  };

  const handleNext = async () => {
    if (!validateStep()) {
      alert("Please fill all required fields");
      return;
    }

    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      await handleSubmit();
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();

      const response = await fetch('http://localhost:8000/create-organization/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token}`
        },
        credentials: 'include',
        body: JSON.stringify({
          orgStructure: formData.orgStructure,
          companyName: formData.companyName,
          registrationNumber: formData.registrationNumber,
          officialEmail: formData.officialEmail,
          industry: formData.industry,
          jurisdiction: formData.companyCountry, // Map country to jurisdiction
          companyAddress: formData.companyAddress,
          postalCode: formData.postalCode,
          yearOfEstablishment: parseInt(formData.yearOfEstablishment) || 0,
          companyLogo: formData.companyLogo,
          companyDescription: formData.companyDescription,
          companyWebsite: formData.companyWebsite,
          defaultLanguage: formData.defaultLanguage || "English",
          defaultDateFormat: formData.defaultDateFormat || "DD/MM/YYYY",
          adminName: formData.adminName
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        const errorMessage = typeof errorData.detail === 'string'
          ? errorData.detail
          : Array.isArray(errorData.detail)
            ? errorData.detail[0]?.msg || "Registration failed"
            : "Failed to Register";
        throw new Error(errorMessage);
      }

      // Success - download the PDF confirmation
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Registration_Confirmation_${formData.companyName}.pdf`;
      document.body.appendChild(a);
      a.click();

      // Redirect to dashboard
      window.location.href = '/dashboard';
    } catch (error: any) {
      console.error(error);
      alert(error.message || "An error occurred during registration");
    } finally {
      setIsSubmitting(false);
    }
  };




  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      setView("selection");
    }
  };

  const handleDownloadDraft = async () => {
    setIsPreviewLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const response = await fetch('http://localhost:8000/preview-organization/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token}`
        },
        credentials: 'include',
        body: JSON.stringify({
          orgStructure: formData.orgStructure,
          companyName: formData.companyName,
          registrationNumber: formData.registrationNumber,
          officialEmail: formData.officialEmail,
          industry: formData.industry,
          jurisdiction: formData.companyCountry,
          companyAddress: formData.companyAddress,
          postalCode: formData.postalCode,
          yearOfEstablishment: parseInt(formData.yearOfEstablishment) || 0,
          companyLogo: formData.companyLogo,
          companyDescription: formData.companyDescription,
          companyWebsite: formData.companyWebsite,
          defaultLanguage: formData.defaultLanguage || "English",
          defaultDateFormat: formData.defaultDateFormat || "DD/MM/YYYY",
          adminName: formData.adminName
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate preview');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Draft_Registration_${formData.companyName || 'Organization'}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      alert("Failed to download draft PDF");
    } finally {
      setIsPreviewLoading(false);
    }
  };

  const updateFormData = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleJoinSubmit = async () => {
    if (!invitationCode) {
      alert("Please enter an invitation code");
      return;
    }

    setIsSubmitting(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();

      // Sanitization: Ensure we only send the token, not a full URL
      let finalToken = invitationCode;
      if (finalToken.includes("token=")) {
        finalToken = finalToken.split("token=").pop() || finalToken;
      }

      console.log("Submitting invitation with cleaned code:", finalToken);

      const response = await fetch(`http://localhost:8000/accept-invitation`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ token: finalToken })
      });

      if (!response.ok) {
        const errorData = await response.json();
        const errorMessage = typeof errorData.detail === 'string'
          ? errorData.detail
          : Array.isArray(errorData.detail)
            ? errorData.detail[0]?.msg || "Invalid invitation or token"
            : "Failed to join";
        throw new Error(errorMessage);
      }

      // Success!
      window.location.href = '/dashboard';
    } catch (error: any) {
      console.error(error);
      alert(error.message || "An error occurred while joining");
    } finally {
      setIsSubmitting(false);
    }
  };



  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-sans antialiased">

      {/* --- Floating Modal Container --- */}
      <div className="relative w-full max-w-5xl bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60 p-8 md:p-16 overflow-hidden">

        {/* Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-1 bg-slate-100">
          <div
            className="h-full bg-blue-600 transition-all duration-500 ease-in-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Header Navigation */}
        {view !== "selection" && (
          <button
            onClick={handleBack}
            className="absolute top-8 left-8 p-2 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
        )}
        <button className="absolute top-8 right-8 p-2 text-slate-400 hover:text-slate-600 transition-colors border rounded-xl border-slate-100">
          <X size={20} />
        </button>

        <AnimatePresence mode="wait">
          {view === "selection" && (
            <motion.div
              key="selection"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <div className="text-center space-y-4 mb-12">
                <p className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight">
                  Welcome! How would you like to proceed?
                </p>
                <p className="text-slate-400 font-sm">
                  Select an option to setup your workspace
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-10">
                <button
                  onClick={() => setView("form")}
                  className="w-full flex flex-col items-center gap-6 p-8 text-center border-2 border-slate-100 rounded-[2.5rem] hover:border-blue-600 hover:bg-blue-50/30 transition-all group"
                >
                  <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-[2rem] flex items-center justify-center p-5 group-hover:scale-110 transition-transform">
                    <Building2 className="w-full h-full" />
                  </div>
                  <div>
                    <h3 className="text-medium font-bold text-slate-900 mb-2">Create Organisation</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Start as an admin, setup your company profiles, and manage contracts.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-blue-600 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm">Get Started </span><ChevronRight size={18} />
                  </div>
                </button>

                <button
                  onClick={() => setView("join")}
                  className="w-full flex flex-col items-center gap-6 p-8 text-center border-2 border-slate-100 rounded-[2.5rem] hover:border-blue-600 hover:bg-blue-50/30 transition-all group"
                >
                  <div className="w-20 h-20 bg-slate-50 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600 rounded-[2rem] flex items-center justify-center p-5 group-hover:scale-110 transition-transform">
                    <Users2 className="w-full h-full" />
                  </div>
                  <div>
                    <h3 className="text-medium font-bold text-slate-900 mb-2">Join Organisation</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Enter your organization details to connect with your existing team.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-blue-600 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm">Join Team </span><ChevronRight size={18} />
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {view === "join" && (
            <motion.div
              key="join"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="max-w-2xl mx-auto"
            >
              <div className="text-center space-y-4 mb-12">
                <h1 className="text-lg md:text-2xl font-bold text-slate-900 tracking-tight">
                  {inviteDetails ? `Join ${inviteDetails.organization_name}` : "Join Your Organisation"}
                </h1>
                <p className="text-slate-400 text-sm font-medium">
                  {inviteDetails
                    ? `You've been invited by ${inviteDetails.invited_by} to join as a ${inviteDetails.role}.`
                    : "Provide your company details to link your account"}
                </p>
              </div>

              <div className="space-y-6 mb-10 text-center">
                {isFetchingDetails ? (
                  <div className="flex flex-col items-center py-10 gap-4">
                    <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
                    <p className="text-slate-400 text-sm font-medium">Verifying invitation...</p>
                  </div>
                ) : !invitationCode ? (
                  <div className="max-w-md mx-auto text-left space-y-2">
                    <Label htmlFor="org-email" className="text-slate-700 font-semibold ml-1">Enter Invitation Code:</Label>
                    <Input
                      id="org-email"
                      placeholder="Check your email for the invitation code"
                      className="h-14 rounded-2xl border-slate-200"
                      value={invitationCode}
                      onChange={(e) => setInvitationCode(e.target.value)}
                    />
                  </div>
                ) : (
                  <div className="flex justify-center py-6">
                    <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center p-6 shadow-sm border border-blue-100">
                      <Building2 className="w-full h-full" />
                    </div>
                  </div>
                )}

                <Button
                  onClick={handleJoinSubmit}
                  disabled={isSubmitting}
                  className="mx-auto bg-black hover:bg-white text-white hover:text-black rounded-2xl py-3 px-6 h-auto text-lg font-bold  flex items-center gap-3 active:scale-95"
                >
                  {isSubmitting ? <Loader2 className="animate-spin" /> : (inviteDetails ? "Confirm and Join" : "Request Access")}
                </Button>

                {inviteDetails && (
                  <p className="text-slate-400 text-xs mt-4">
                    By joining, you agree to the organization's policies and guidelines.
                  </p>
                )}
              </div>
            </motion.div>
          )}

          {/* --- Step 1: Organization Structure --- */}
          {view === "form" && currentStep === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <div className="text-center space-y-2 mb-12">
                <h1 className="text-lg md:text-xl font-semibold text-slate-900 tracking-tight">
                  What is your Organization structure?
                </h1>
                <p className="text-slate-400 text-sm font-medium">
                  Choose organisation structure
                </p>
              </div>

              <RadioGroup
                value={formData.orgStructure}
                onValueChange={(val) => updateFormData("orgStructure", val)}
                className="grid md:grid-cols-3 gap-6 mb-10"
              >
                {contractTypes.map((type) => (
                  <label key={type.id} className="cursor-pointer group">
                    <RadioGroupItem value={type.id} className="sr-only" />
                    <Card className={`h-full transition-all duration-300 border-2 rounded-[2rem] flex flex-col items-center text-center p-8 
                    ${formData.orgStructure === type.id ? "border-blue-600 ring-1 ring-blue-600" : "border-slate-100 hover:border-slate-200"}`}>
                      <CardContent className="p-0 flex flex-col items-center">
                        <div className={`mb-6 p-4 rounded-2xl transition-colors ${formData.orgStructure === type.id ? "bg-blue-50" : "bg-slate-50"}`}>
                          {type.icon}
                        </div>
                        <h3 className="text-sm font-bold mb-3 text-slate-900">{type.title}</h3>
                        <p className="text-slate-400 text-xs leading-relaxed mb-8">
                          {type.description}
                        </p>

                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
                        ${formData.orgStructure === type.id ? "border-blue-600" : "border-slate-200"}`}>
                          <div className={`w-2.5 h-2.5 rounded-full bg-blue-600 transition-opacity ${formData.orgStructure === type.id ? "opacity-100" : "opacity-0"}`} />
                        </div>
                      </CardContent>
                    </Card>
                  </label>
                ))}
              </RadioGroup>
            </motion.div>
          )}

          {/* --- Step 2: Company Details --- */}
          {view === "form" && currentStep === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="max-w-2xl mx-auto"
            >
              <div className="text-center space-y-2 mb-12">
                <h1 className="text-lg md:text-xl font-semibold text-slate-900 tracking-tight">
                  Company Details
                </h1>
                <p className="text-slate-400 text-sm font-medium">
                  Tell us a bit more about your business
                </p>
              </div>

              <div className="space-y-6 mb-10">
                <div className="space-y-2">
                  <Label htmlFor="companyName" className="text-slate-700 font-semibold ml-1">Company Name</Label>
                  <div className="relative">
                    <Building className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <Input
                      id="companyName"
                      placeholder="e.g. Acme Corp"
                      className="pl-12 h-14 rounded-2xl border-slate-200 focus:ring-blue-600 focus:border-blue-600"
                      value={formData.companyName}
                      onChange={(e) => updateFormData("companyName", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="regNumber" className="text-slate-700 font-semibold ml-1">Registration Number</Label>
                    <Input
                      id="regNumber"
                      placeholder="CN-123456"
                      className="h-14 rounded-2xl border-slate-200 focus:ring-blue-600 focus:border-blue-600"
                      value={formData.registrationNumber}
                      onChange={(e) => updateFormData("registrationNumber", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-700 font-semibold ml-1">Official Company Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="hello@company.com"
                      className="h-14 rounded-2xl border-slate-200 focus:ring-blue-600 focus:border-blue-600"
                      value={formData.officialEmail}
                      onChange={(e) => updateFormData("officialEmail", e.target.value)}
                    />
                  </div>
                </div>


                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="regNumber" className="text-slate-700 font-semibold ml-1">Industry</Label>
                    <Select
                      value={formData.industry}
                      onValueChange={(val) => updateFormData("industry", val)}
                    >
                      <SelectTrigger className="h-14 rounded-2xl border-slate-200 focus:ring-blue-600 focus:border-blue-600 bg-white w-full px-4 py-4">
                        <div className="flex items-center gap-3">
                          <Briefcase className="text-slate-400 w-5 h-5 flex-shrink-0" />
                          <SelectValue placeholder="Select Industry" />
                        </div>
                      </SelectTrigger>
                      <SelectContent defaultValue="Tech">
                        <SelectItem value="Tech">Tech</SelectItem>
                        <SelectItem value="Health">Health</SelectItem>
                        <SelectItem value="Finance">Finance</SelectItem>
                        <SelectItem value="Legal">Legal</SelectItem>
                        <SelectItem value="Education">Education</SelectItem>
                        <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                        <SelectItem value="Agriculture">Agriculture</SelectItem>
                        <SelectItem value="Retail">Retail</SelectItem>
                        <SelectItem value="Hospitality">Hospitality</SelectItem>
                        <SelectItem value="Real Estate">Real Estate</SelectItem>
                        <SelectItem value="Transportation">Transportation</SelectItem>
                        <SelectItem value="Energy">Energy</SelectItem>
                        <SelectItem value="Telecommunications">Telecommunications</SelectItem>
                        <SelectItem value="Media">Media</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="yearOfEstablishment" className="text-slate-700 font-semibold ml-1">Year of Establishment</Label>
                    <Input
                      id="yearOfEstablishment"
                      type="number"
                      placeholder="2022"
                      className="h-14 rounded-2xl border-slate-200 focus:ring-blue-600 focus:border-blue-600"
                      value={formData.yearOfEstablishment}
                      onChange={(e) => updateFormData("yearOfEstablishment", e.target.value)}
                    />
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* --- Step 3: Company Address --- */}
          {view === "form" && currentStep === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="max-w-2xl mx-auto"
            >
              <div className="text-center space-y-2 mb-12">
                <h1 className="text-lg md:text-xl font-semibold text-slate-900 tracking-tight">
                  Company Address
                </h1>
                <p className="text-slate-400 text-sm font-medium">
                  Where is your company located?
                </p>
              </div>
              <div className="space-y-6 mb-10">
                <div className="space-y-2">
                  <Label htmlFor="companyCountry" className="text-slate-700 font-semibold ml-1">Company Jurisdiction</Label>
                  <div className="relative">
                    <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <Input
                      id="companyCountry"
                      placeholder="Kenya"
                      className="pl-12 h-14 rounded-2xl border-slate-200 focus:ring-blue-600 focus:border-blue-600"
                      value={formData.companyCountry}
                      onChange={(e) => updateFormData("companyCountry", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="companyAddress" className="text-slate-700 font-semibold ml-1">Company Address</Label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <Input
                        id="companyAddress"
                        placeholder="Sabini Saba Street, Nairobi"
                        className="pl-12 h-14 rounded-2xl border-slate-200 focus:ring-blue-600 focus:border-blue-600"
                        value={formData.companyAddress}
                        onChange={(e) => updateFormData("companyAddress", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="postalCode" className="text-slate-700 font-semibold ml-1">Company Postal Code</Label>
                    <Input
                      id="postalCode"
                      placeholder="00100"
                      className="h-14 rounded-2xl border-slate-200 focus:ring-blue-600 focus:border-blue-600"
                      value={formData.postalCode}
                      onChange={(e) => updateFormData("postalCode", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}


          {/* --- Step 4: Company Brand Setup --- */}
          {view === "form" && currentStep === 4 && (
            <motion.div
              key="step-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="max-w-2xl mx-auto"
            >
              <div className="text-center space-y-2 mb-12">
                <h1 className="text-lg md:text-xl font-semibold text-slate-900 tracking-tight">
                  Company Brand Setup
                </h1>
                <p className="text-slate-400 text-sm font-medium">
                  Setup your brand
                </p>
              </div>
              <div className="space-y-6 mb-10">
                <div className="space-y-2">
                  <Label htmlFor="companyLogo" className="text-slate-700 font-semibold ml-1">Company Logo</Label>
                  <div className="relative group">
                    <div className="h-32 w-full border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center bg-slate-50 group-hover:bg-slate-100 group-hover:border-blue-300 transition-all cursor-pointer relative overflow-hidden">
                      {formData.companyLogo ? (
                        <div className="flex flex-col items-center gap-2">
                          <CheckCircle2 className="text-green-500 w-8 h-8" />
                          <span className="text-xs font-medium text-slate-500">Logo Uploaded</span>
                        </div>
                      ) : (
                        <>
                          <Plus className="text-slate-300 w-10 h-10 mb-2" />
                          <span className="text-sm font-medium text-slate-400">Upload Company Logo</span>
                          <span className="text-[10px] text-slate-300">PNG, JPG up to 5MB</span>
                        </>
                      )}
                      <input
                        id="companyLogo"
                        type="file"
                        accept="image/*"
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) updateFormData("companyLogo", file.name);
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="companyDescription" className="text-slate-700 font-semibold ml-1">Company Description</Label>
                    <Input
                      id="companyDescription"
                      placeholder="Brief overview of your services..."
                      className="h-14 rounded-2xl border-slate-200 focus:ring-blue-600 focus:border-blue-600"
                      value={formData.companyDescription}
                      onChange={(e) => updateFormData("companyDescription", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="companyWebsite" className="text-slate-700 font-semibold ml-1">Company Website</Label>
                    <div className="relative">
                      <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <Input
                        id="companyWebsite"
                        placeholder="www.acme.org"
                        className="pl-12 h-14 rounded-2xl border-slate-200 focus:ring-blue-600 focus:border-blue-600"
                        value={formData.companyWebsite}
                        onChange={(e) => updateFormData("companyWebsite", e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* --- Step 5: Company Default Settings --- */}
          {view === "form" && currentStep === 5 && (
            <motion.div
              key="step-7"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="max-w-2xl mx-auto"
            >
              <div className="text-center space-y-2 mb-12">
                <h1 className="text-lg md:text-xl font-semibold text-slate-900 tracking-tight">
                  Company Default Settings
                </h1>
                <p className="text-slate-400 text-sm font-medium">
                  Set up your default settings
                </p>
              </div>
              <div className="space-y-6 mb-10">


                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="defaultLanguage" className="text-slate-700 font-semibold ml-1">Default Language</Label>
                    <div className="relative">
                      <Languages className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <Select
                        value={formData.defaultLanguage}
                        onValueChange={(val) => updateFormData("defaultLanguage", val)}
                      >
                        <SelectTrigger className="h-14 rounded-2xl border-slate-200 focus:ring-blue-600 focus:border-blue-600 bg-white w-full px-4 text-left">
                          <div className="flex items-center gap-3">
                            <Languages className="text-slate-400 w-5 h-5 flex-shrink-0" />
                            <SelectValue placeholder="Select Language" />
                          </div>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="English">English</SelectItem>
                          <SelectItem value="Swahili">Swahili</SelectItem>
                          <SelectItem value="French">French</SelectItem>
                          <SelectItem value="German">German</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="defaultDateFormat" className="text-slate-700 font-semibold ml-1">Default Date Format</Label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
                      <Select
                        value={formData.defaultDateFormat}
                        onValueChange={(val) => updateFormData("defaultDateFormat", val)}
                      >
                        <SelectTrigger className="h-14 rounded-2xl border-slate-200 focus:ring-blue-600 focus:border-blue-600 bg-white w-full px-4 text-left">
                          <div className="flex items-center gap-3">
                            <Calendar className="text-slate-400 w-5 h-5 flex-shrink-0" />
                            <SelectValue placeholder="Select Format" />
                          </div>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="DD/MM/YYYY">dd/mm/yyyy</SelectItem>
                          <SelectItem value="MM/DD/YYYY">mm/dd/yyyy</SelectItem>
                          <SelectItem value="YYYY/MM/DD">yyyy/mm/dd</SelectItem>
                        </SelectContent>
                      </Select>

                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* --- Step 6: PDF Review & Confirm --- */}
          {view === "form" && currentStep === 6 && (
            <motion.div
              key="step-8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="max-w-4xl mx-auto mb-10"
            >
              <div className="text-center space-y-2 mb-8">
                <h1 className="text-lg md:text-xl font-semibold text-slate-900 tracking-tight">
                  Review Your Application
                </h1>
                <p className="text-slate-400 text-sm font-medium">
                  Verify the document below before finalizing
                </p>
              </div>

              {/* Document Styled View */}
              <div className="bg-white border-[12px] border-slate-100 shadow-inner rounded-sm p-8 md:p-12 font-sans text-slate-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 bg-slate-50 border-b border-l border-slate-200 rounded-bl-xl text-[10px] font-sans font-bold text-slate-400 uppercase tracking-widest">
                  Confidential Document
                </div>

                <div className="flex justify-between items-start mb-12">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-1">{formData.companyName || "COMPANY NAME"}</h2>
                    <p className="text-sm text-slate-500 font-sans italic">{formData.orgStructure.replace(/([A-Z])/g, ' $1').toUpperCase()}</p>
                  </div>
                  <div className="text-right font-sans text-xs text-slate-500 space-y-1">
                    <p>{new Date().toLocaleDateString()}</p>
                    <p>REF: CMS-{Math.random().toString(36).substr(2, 6).toUpperCase()}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-12 text-sm leading-relaxed">
                  {/* Company Info Section */}
                  <section className="space-y-4">
                    <div className="border-b-2 border-slate-900 pb-1 mb-4 flex items-center gap-2">
                      <Building size={16} />
                      <h3 className="font-bold uppercase tracking-wider font-sans">Business Information</h3>
                    </div>
                    <div className="space-y-2">
                      <p><span className="font-bold  text-xs uppercase text-slate-400 block">Registration Number</span> {formData.registrationNumber || "---"}</p>
                      <p><span className="font-bold  text-xs uppercase text-slate-400 block">Official Email</span> {formData.officialEmail || "---"}</p>
                      <p><span className="font-bold  text-xs uppercase text-slate-400 block">Headquarters</span> {formData.companyAddress || "---"}, {formData.postalCode}, {formData.companyCountry}</p>
                      <p><span className="font-bold  text-xs uppercase text-slate-400 block">Year of Establishment</span> {formData.yearOfEstablishment || "---"}</p>
                      <p><span className="font-bold  text-xs uppercase text-slate-400 block">Industry</span> {formData.industry || "---"}</p>
                    </div>
                  </section>

                  {/* Admin/User Section */}
                  <section className="space-y-4">
                    <div className="border-b-2 border-slate-900 pb-1 mb-4 flex items-center gap-2">
                      <User size={16} />
                      <h3 className="font-bold uppercase tracking-wider font-sans">Primary Administration</h3>
                    </div>
                    <div className="space-y-2">
                      <p><span className="font-bold font-sans text-xs uppercase text-slate-400 block">Admin Name</span> {formData.adminName || "Loading..."}</p>
                      <p><span className="font-bold font-sans text-xs uppercase text-slate-400 block">Corporate Role</span> {formData.corporateRole}</p>
                      <p><span className="font-bold font-sans text-xs uppercase text-slate-400 block">System Website</span> {formData.companyWebsite || "---"}</p>
                    </div>
                  </section>



                  {/* Regional Section */}
                  <section className="space-y-4">
                    <div className="border-b-2 border-slate-900 pb-1 mb-4 flex items-center gap-2">
                      <Globe size={16} />
                      <h3 className="font-bold uppercase tracking-wider font-sans">Regional Presets</h3>
                    </div>
                    <div className="space-y-2">
                      <p><span className="font-bold font-sans text-xs uppercase text-slate-400 block">Interface Language</span> {formData.defaultLanguage || "---"}</p>
                      <p><span className="font-bold font-sans text-xs uppercase text-slate-400 block">Date Convention</span> {formData.defaultDateFormat || "---"}</p>
                    </div>
                  </section>
                </div>

                <div className="mt-16 pt-8 border-t border-slate-100 flex justify-between items-center italic text-xs text-slate-400 font-sans">
                  <p>Authorized Signature: _______________________</p>
                  <div className="flex items-center gap-1 text-green-600 font-bold not-italic">
                    <CheckCircle2 size={12} />
                    Verified for Submission
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-center gap-4">
                <Button
                  variant="outline"
                  onClick={handleDownloadDraft}
                  disabled={isPreviewLoading}
                  className="rounded-full px-6 flex items-center gap-2 text-slate-500 border-slate-200 hover:bg-slate-50 transition-all active:scale-95"
                >
                  {isPreviewLoading ? (
                    <div className="w-4 h-4 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin" />
                  ) : (
                    <Download size={18} />
                  )}
                  {isPreviewLoading ? "Generating..." : "Download Draft PDF"}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {view === "form" && (
          <>
            <div className="flex flex-col items-center py-6 space-y-4">
              <div className="flex items-center gap-3 group cursor-pointer" onClick={() => updateFormData("termsAccepted", !formData.termsAccepted)}>
                <div className={`w-6 h-6 rounded-lg border-2 transition-all flex items-center justify-center ${formData.termsAccepted ? 'bg-blue-600 border-blue-600 shadow-lg shadow-blue-200' : 'border-slate-200 group-hover:border-blue-400 bg-white'}`}>
                  {formData.termsAccepted && <CheckCircle2 className="text-white w-4 h-4" />}
                </div>
                <p className="text-slate-500 text-sm font-medium select-none text-center">
                  I agree to the <span className="text-blue-600 hover:underline">Privacy Policy</span> and <span className="text-blue-600 hover:underline">Terms of Service</span>
                </p>
              </div>

              <div className="flex justify-center pt-2">
                <Button
                  onClick={handleNext}
                  disabled={isSubmitting || (currentStep === totalSteps && !formData.termsAccepted)}
                  className={`rounded-full px-12 py-5 text-xs font-semibold transition-all active:scale-95 min-w-[120px] flex items-center gap-2  ${currentStep === totalSteps && !formData.termsAccepted
                    ? 'bg-white-300 cursor-not-allowed text-black'
                    : 'bg-black hover:bg-black-700 text-white shadow-blue-200'
                    }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Finalizing Registration...
                    </>
                  ) : (
                    currentStep === totalSteps ? "Confirm & Finish Setup" : "Continue to Next Step"
                  )}
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div >
  );
}
