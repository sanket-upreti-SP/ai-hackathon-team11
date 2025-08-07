import type {
	Asset,
	Navigation,
	Page,
	Site,
	SiteTemplate,
	Tenant,
	User,
} from "@/types/tenant";

// Mock tenant data
export const mockTenant: Tenant = {
	id: "tenant_acme_corp",
	name: "ACME Corporation",
	slug: "acme-corp",
	companyId: "company_acme",
	industry: "Technology",
	website: "https://acme-corp.com",
	createdAt: new Date("2024-01-01"),
	updatedAt: new Date("2024-01-15"),
};

// Mock users
export const mockUsers: User[] = [
	{
		id: "user_admin",
		clerkId: "clerk_admin_123",
		email: "admin@acme-corp.com",
		role: "ADMIN",
		tenantId: "tenant_acme_corp",
		firstName: "John",
		lastName: "Doe",
		avatar:
			"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
		createdAt: new Date("2024-01-01"),
	},
	{
		id: "user_hr_manager",
		clerkId: "clerk_hr_456",
		email: "sarah.johnson@acme-corp.com",
		role: "NORMAL",
		tenantId: "tenant_acme_corp",
		firstName: "Sarah",
		lastName: "Johnson",
		avatar:
			"https://images.unsplash.com/photo-1494790108755-2616b332c993?w=32&h=32&fit=crop&crop=face",
		createdAt: new Date("2024-01-02"),
	},
	{
		id: "user_finance_lead",
		clerkId: "clerk_finance_789",
		email: "mike.chen@acme-corp.com",
		role: "NORMAL",
		tenantId: "tenant_acme_corp",
		firstName: "Mike",
		lastName: "Chen",
		avatar:
			"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face",
		createdAt: new Date("2024-01-03"),
	},
];

// Mock sites with comprehensive data
export const mockSites: Site[] = [
	{
		id: "site_hr_portal",
		name: "HR Portal",
		slug: "hr-portal",
		description:
			"Human Resources department portal with employee resources, policies, and benefits information.",
		department: "Human Resources",
		status: "active",
		tenantId: "tenant_acme_corp",
		createdBy: "user_admin",
		createdAt: new Date("2024-01-05"),
		updatedAt: new Date("2024-01-20"),
		lastModified: new Date("2024-01-20"),
		pageCount: 15,
		teamMembers: 6,
		theme: {
			id: "theme_hr",
			siteId: "site_hr_portal",
			primaryColor: "#3161D1",
			secondaryColor: "#5774A8",
			updatedAt: new Date("2024-01-15"),
		},
		template: {
			id: "template_hr_portal",
			name: "HR Portal",
			category: "Human Resources",
			previewImage:
				"https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=200&fit=crop",
			description:
				"Employee-focused HR portal with resources and benefits information",
			url: "/templates/hr-portal",
		},
	},
	{
		id: "site_finance_dashboard",
		name: "Finance Dashboard",
		slug: "finance-dashboard",
		description:
			"Financial reporting, budgets, and expense management for the finance team.",
		department: "Finance",
		status: "active",
		tenantId: "tenant_acme_corp",
		createdBy: "user_admin",
		createdAt: new Date("2024-01-08"),
		updatedAt: new Date("2024-01-18"),
		lastModified: new Date("2024-01-18"),
		pageCount: 12,
		teamMembers: 4,
		theme: {
			id: "theme_finance",
			siteId: "site_finance_dashboard",
			primaryColor: "#059669",
			secondaryColor: "#047857",
			updatedAt: new Date("2024-01-12"),
		},
		template: {
			id: "template_finance_hub",
			name: "Finance Hub",
			category: "Finance",
			previewImage:
				"https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300&h=200&fit=crop",
			description: "Financial reporting and budget management template",
			url: "/templates/finance-hub",
		},
	},
	{
		id: "site_it_support",
		name: "IT Support Center",
		slug: "it-support",
		description:
			"Technical support portal with troubleshooting guides and IT service requests.",
		department: "Information Technology",
		status: "draft",
		tenantId: "tenant_acme_corp",
		createdBy: "user_admin",
		createdAt: new Date("2024-01-22"),
		updatedAt: new Date("2024-01-25"),
		lastModified: new Date("2024-01-25"),
		pageCount: 8,
		teamMembers: 3,
		theme: {
			id: "theme_it",
			siteId: "site_it_support",
			primaryColor: "#7C3AED",
			secondaryColor: "#6D28D9",
			updatedAt: new Date("2024-01-22"),
		},
		template: {
			id: "template_it_support",
			name: "IT Support Center",
			category: "Technology",
			previewImage:
				"https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop",
			description: "Technical support portal with ticketing system",
			url: "/templates/it-support-center",
		},
	},
	{
		id: "site_sales_hub",
		name: "Sales Hub",
		slug: "sales-hub",
		description:
			"Sales team resources, CRM tools, and customer management portal.",
		department: "Sales",
		status: "active",
		tenantId: "tenant_acme_corp",
		createdBy: "user_admin",
		createdAt: new Date("2024-01-12"),
		updatedAt: new Date("2024-01-22"),
		lastModified: new Date("2024-01-22"),
		pageCount: 20,
		teamMembers: 8,
		theme: {
			id: "theme_sales",
			siteId: "site_sales_hub",
			primaryColor: "#DC2626",
			secondaryColor: "#B91C1C",
			updatedAt: new Date("2024-01-16"),
		},
		template: {
			id: "template_sales_crm",
			name: "Sales CRM",
			category: "Sales",
			previewImage:
				"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop",
			description: "Customer relationship management for sales teams",
			url: "/templates/sales-crm",
		},
	},
	{
		id: "site_marketing",
		name: "Marketing Central",
		slug: "marketing-central",
		description:
			"Marketing campaigns, brand assets, and promotional materials repository.",
		department: "Marketing",
		status: "active",
		tenantId: "tenant_acme_corp",
		createdBy: "user_admin",
		createdAt: new Date("2024-01-15"),
		updatedAt: new Date("2024-01-19"),
		lastModified: new Date("2024-01-19"),
		pageCount: 18,
		teamMembers: 5,
		theme: {
			id: "theme_marketing",
			siteId: "site_marketing",
			primaryColor: "#EA580C",
			secondaryColor: "#C2410C",
			updatedAt: new Date("2024-01-17"),
		},
		template: {
			id: "template_marketing_hub",
			name: "Marketing Hub",
			category: "Marketing",
			previewImage:
				"https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=300&h=200&fit=crop",
			description: "Marketing campaign management and brand assets",
			url: "/templates/marketing-hub",
		},
	},
	{
		id: "site_operations",
		name: "Operations Center",
		slug: "operations-center",
		description:
			"Operational procedures, quality management, and process documentation.",
		department: "Operations",
		status: "archived",
		tenantId: "tenant_acme_corp",
		createdBy: "user_admin",
		createdAt: new Date("2023-12-10"),
		updatedAt: new Date("2024-01-05"),
		lastModified: new Date("2024-01-05"),
		pageCount: 25,
		teamMembers: 7,
		theme: {
			id: "theme_operations",
			siteId: "site_operations",
			primaryColor: "#0F172A",
			secondaryColor: "#334155",
			updatedAt: new Date("2023-12-15"),
		},
		template: {
			id: "template_corporate_dashboard",
			name: "Corporate Dashboard",
			category: "Business",
			previewImage:
				"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop",
			description:
				"Professional corporate dashboard template with charts and analytics",
			url: "/templates/corporate-dashboard",
		},
	},
];

// Mock templates
export const mockTemplates: SiteTemplate[] = [
	{
		id: "template_corporate_dashboard",
		name: "Corporate Dashboard",
		category: "Business",
		previewImage:
			"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop",
		description:
			"Professional corporate dashboard template with charts and analytics",
		url: "/templates/corporate-dashboard",
	},
	{
		id: "template_hr_portal",
		name: "HR Portal",
		category: "Human Resources",
		previewImage:
			"https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=200&fit=crop",
		description:
			"Employee-focused HR portal with resources and benefits information",
		url: "/templates/hr-portal",
	},
	{
		id: "template_finance_hub",
		name: "Finance Hub",
		category: "Finance",
		previewImage:
			"https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300&h=200&fit=crop",
		description: "Financial reporting and budget management template",
		url: "/templates/finance-hub",
	},
	{
		id: "template_it_support",
		name: "IT Support Center",
		category: "Technology",
		previewImage:
			"https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop",
		description: "Technical support portal with ticketing system",
		url: "/templates/it-support-center",
	},
	{
		id: "template_sales_crm",
		name: "Sales CRM",
		category: "Sales",
		previewImage:
			"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop",
		description: "Customer relationship management for sales teams",
		url: "/templates/sales-crm",
	},
	{
		id: "template_marketing_hub",
		name: "Marketing Hub",
		category: "Marketing",
		previewImage:
			"https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=300&h=200&fit=crop",
		description: "Marketing campaign management and brand assets",
		url: "/templates/marketing-hub",
	},
];

// Mock pages for sites
export const mockPages: Page[] = [
	{
		id: "page_hr_welcome",
		title: "Welcome to HR Portal",
		slug: "welcome",
		content: {
			blocks: [
				{ type: "heading", content: "Welcome to the HR Portal" },
				{
					type: "paragraph",
					content:
						"Your central hub for all HR-related information and resources.",
				},
			],
		},
		status: "published",
		siteId: "site_hr_portal",
		tenantId: "tenant_acme_corp",
		createdBy: "user_admin",
		createdAt: new Date("2024-01-05"),
		updatedAt: new Date("2024-01-10"),
	},
	{
		id: "page_hr_policies",
		title: "Company Policies",
		slug: "policies",
		content: {
			blocks: [
				{ type: "heading", content: "Company Policies" },
				{
					type: "paragraph",
					content: "Review our comprehensive company policies and procedures.",
				},
			],
		},
		status: "published",
		siteId: "site_hr_portal",
		tenantId: "tenant_acme_corp",
		createdBy: "user_hr_manager",
		createdAt: new Date("2024-01-06"),
		updatedAt: new Date("2024-01-12"),
	},
];

// Mock navigation structures
export const mockNavigation: Navigation[] = [
	{
		id: "nav_hr_portal",
		siteId: "site_hr_portal",
		tenantId: "tenant_acme_corp",
		structure: [
			{
				id: "nav_hr_home",
				label: "Home",
				pageId: "page_hr_welcome",
				order: 1,
			},
			{
				id: "nav_hr_policies",
				label: "Policies",
				pageId: "page_hr_policies",
				order: 2,
			},
			{
				id: "nav_hr_benefits",
				label: "Benefits",
				order: 3,
				children: [
					{
						id: "nav_hr_health",
						label: "Health Insurance",
						href: "/benefits/health",
						order: 1,
					},
					{
						id: "nav_hr_retirement",
						label: "Retirement Plans",
						href: "/benefits/retirement",
						order: 2,
					},
				],
			},
		],
		updatedAt: new Date("2024-01-15"),
	},
];

// Mock assets
export const mockAssets: Asset[] = [
	{
		id: "asset_company_logo",
		name: "ACME Corporation Logo",
		filePath: "/assets/logos/acme-logo.svg",
		fileType: "image/svg+xml",
		fileSize: 2048,
		siteId: "site_hr_portal",
		tenantId: "tenant_acme_corp",
		uploadedBy: "user_admin",
		createdAt: new Date("2024-01-05"),
		url: "https://example.com/assets/logos/acme-logo.svg",
	},
	{
		id: "asset_employee_handbook",
		name: "Employee Handbook 2024",
		filePath: "/assets/documents/employee-handbook-2024.pdf",
		fileType: "application/pdf",
		fileSize: 1024000,
		siteId: "site_hr_portal",
		tenantId: "tenant_acme_corp",
		uploadedBy: "user_hr_manager",
		createdAt: new Date("2024-01-08"),
		url: "https://example.com/assets/documents/employee-handbook-2024.pdf",
	},
];

// Department icons mapping
export const departmentIcons = {
	"Human Resources": "👥",
	Finance: "💰",
	"Information Technology": "💻",
	Sales: "📈",
	Marketing: "📢",
	Operations: "⚙️",
	Legal: "⚖️",
	"Customer Support": "🎧",
	"Research & Development": "🔬",
	Administration: "📋",
};

// Status colors mapping
export const statusColors = {
	active: {
		bg: "bg-green-100",
		text: "text-green-800",
		dot: "bg-green-500",
	},
	draft: {
		bg: "bg-yellow-100",
		text: "text-yellow-800",
		dot: "bg-yellow-500",
	},
	archived: {
		bg: "bg-gray-100",
		text: "text-gray-800",
		dot: "bg-gray-500",
	},
};

// Helper function to get random mock data
export const getRandomSites = (count = 3): Site[] => {
	const shuffled = [...mockSites].sort(() => 0.5 - Math.random());
	return shuffled.slice(0, count);
};

export const getSiteById = (siteId: string): Site | undefined => {
	return mockSites.find((site) => site.id === siteId);
};

export const getSitesByStatus = (status: Site["status"]): Site[] => {
	return mockSites.filter((site) => site.status === status);
};

export const getCurrentUser = (): User => {
	return mockUsers[0]; // Return admin user by default
};
