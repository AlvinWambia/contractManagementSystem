
export const mockProjects = [
    {
        id: "1",
        name: "Global Marketing Expansion",
        client: "Acme Corp",
        type: "External",
        description: "Strategic rollout of marketing assets across EMEA and APAC regions including localized content.",
        templates: ["nda", "service"],
        startDate: "2024-04-01",
        endDate: "2024-12-31",
        status: "Active",
        commentsCount: 8,
        linksCount: 3,
        contracts: [
            { id: "c1", title: "Master Service Agreement", signatory: "Alvin Wambia", role: "CEO", date: "2024-04-05", status: "Signed" },
            { id: "c2", title: "Mutual NDA", signatory: "Sarah Jenkins", role: "Legal Counsel", date: "2024-04-02", status: "Signed" },
            { id: "c3", title: "DPA Agreement", signatory: "Pending External", role: "CTO", date: "-", status: "Pending" },
        ]
    },
    {
        id: "2",
        name: "Internal HR Portal",
        client: "Internal",
        type: "Internal",
        description: "Developing a centralized hub for employee onboarding, benefits management, and legal compliance tracking.",
        templates: ["employment"],
        startDate: "2024-05-15",
        endDate: "2024-08-30",
        status: "Pending",
        commentsCount: 4,
        linksCount: 1,
        contracts: [
            { id: "c4", title: "HR System Terms", signatory: "John Wilson", role: "HR Manager", date: "2024-05-20", status: "Signed" },
        ]
    },
    {
        id: "3",
        name: "Q3 Research Sandbox",
        client: "R&D Lab",
        type: "Draft",
        description: "Exploratory project for testing new contract automation workflows and AI-driven clause analysis.",
        templates: [],
        startDate: "2024-07-01",
        endDate: "2024-09-30",
        status: "Active",
        commentsCount: 0,
        linksCount: 0,
        contracts: []
    },
    {
        id: "4",
        name: "Client Partnership Beta",
        client: "Beta Partners Group",
        type: "External",
        description: "Initial phase of the strategic partnership with Tier 1 vendors focusing on joint service agreements.",
        templates: ["partnership", "nda"],
        startDate: "2024-03-10",
        endDate: "2024-06-15",
        status: "On Hold",
        commentsCount: 12,
        linksCount: 5,
        contracts: [
            { id: "c5", title: "Partnership Framework", signatory: "Alvin Wambia", role: "CEO", date: "2024-03-12", status: "Signed" },
        ]
    },
    {
        id: "5",
        name: "Tech Infrastructure Upgrade",
        client: "Infrastructure Team",
        type: "Internal",
        description: "Modernizing core system infrastructure to support increased contract volume and improve latency.",
        templates: ["service"],
        startDate: "2024-01-20",
        endDate: "2024-05-30",
        status: "Active",
        commentsCount: 6,
        linksCount: 2,
        contracts: [
            { id: "c6", title: "Infrastructure SLA", signatory: "David Tan", role: "Lead Engineer", date: "2024-01-25", status: "Signed" },
        ]
    },
    {
        id: "6",
        name: "Supplier Audit 2024",
        client: "Supply Chain Div",
        type: "External",
        description: "Annual compliance audit for strategic suppliers in the manufacturing division.",
        templates: ["nda"],
        startDate: "2024-02-01",
        endDate: "2024-04-30",
        status: "Completed",
        commentsCount: 3,
        linksCount: 7,
        contracts: [
            { id: "c7", title: "Audit Authorization", signatory: "Alvin Wambia", role: "CEO", date: "2024-01-28", status: "Signed" },
        ]
    },
    {
        id: "7",
        name: "AI Policy Framework",
        client: "Legal & Tech",
        type: "Internal",
        description: "Drafting internal policies for generative AI usage and data privacy protections.",
        templates: ["nda", "employment"],
        startDate: "2024-06-01",
        endDate: "2024-08-01",
        status: "Active",
        commentsCount: 15,
        linksCount: 4,
        contracts: []
    },
    {
        id: "8",
        name: "Venture Capital Round B",
        client: "Starlight Ventures",
        type: "External",
        description: "Legal documentation support for the Series B funding round and investor share agreements.",
        templates: ["partnership"],
        startDate: "2024-08-15",
        endDate: "2024-11-15",
        status: "Pending",
        commentsCount: 22,
        linksCount: 10,
        contracts: []
    },
];

export const mockContracts = [
    { id: "c_s1", title: "Standard NDA", category: "NDA", signatory: "Jane Cooper", status: "Active", date: "22 Mar, 2024" },
    { id: "c_s2", title: "Employment Contract", category: "Employment", signatory: "John Wilson", status: "Pending", date: "20 Mar, 2024" },
    { id: "c_s3", title: "Service Level Agreement", category: "Services", signatory: "Robert Fox", status: "Expired", date: "15 Feb, 2024" },
];

export const mockApprovals = [
    { title: "Marketing Partnership Agreement", sender: "Guy Hawkins", time: "2h ago", priority: "High" },
    { title: "Equipment Lease Contract", sender: "Bessie Cooper", time: "5h ago", priority: "Medium" },
];

export const activities = [
    { type: "Approval", title: "Contract Approved by Legal Team", time: "5m ago", icon: "CheckCircle2" },
    { type: "Draft", title: "Contract Sent to Client", time: "12m ago", icon: "Mail" },
    { type: "Notification", title: "User Requesting Access", time: "30m ago", icon: "BookUser" },
];

export const mockClients = [
    { id: "cl1", name: "Acme Corp", industry: "Manufacturing", activeProjects: 1 },
    { id: "cl2", name: "R&D Lab", industry: "Research", activeProjects: 1 },
    { id: "cl3", name: "Beta Partners Group", industry: "Tech", activeProjects: 1 },
    { id: "cl4", name: "Starlight Ventures", industry: "Finance", activeProjects: 1 },
];

export const searchablePages = [
    { title: "Dashboard", href: "/dashboard3", category: "Pages" },
    { title: "Contracts", href: "/contracts", category: "Pages" },
    { title: "Projects", href: "/projects", category: "Pages" },
    { title: "Settings", href: "/settings", category: "Pages" },
    { title: "Organisation Identity", href: "/settings?section=Organisation Identity", category: "Settings" },
    { title: "User and Access", href: "/settings?section=User and Access Management", category: "Settings" },
    { title: "Contract Governance", href: "/settings?section=Contract Governance", category: "Settings" },
    { title: "Notifications & Alerts", href: "/settings?section=Notifications and Alerts", category: "Settings" },
    { title: "Security & Compliance", href: "/settings?section=Security and Compliance", category: "Settings" },
    { title: "Billing & Subscription", href: "/settings?section=Billing and Subscription", category: "Settings" },
];
