export interface Tenant {
	id: string;
	name: string;
	slug: string;
	companyId: string;
	industry: string;
	website?: string;
	createdAt: Date;
	updatedAt: Date;
}

export interface Site {
	id: string;
	name: string;
	slug: string;
	description?: string;
	department: string;
	status: "active" | "draft" | "archived";
	tenantId: string;
	createdBy: string;
	createdAt: Date;
	updatedAt: Date;
	lastModified: Date;
	pageCount: number;
	teamMembers: number;
	theme?: SiteTheme;
	template?: SiteTemplate;
}

export interface SiteTemplate {
	id: string;
	name: string;
	category: string;
	previewImage: string;
	description: string;
	url: string;
}

export interface SiteTheme {
	id: string;
	siteId: string;
	primaryColor: string;
	secondaryColor: string;
	customCss?: string;
	updatedAt: Date;
}

export interface Page {
	id: string;
	title: string;
	slug: string;
	content: Record<string, unknown>; // JSON content
	status: "draft" | "published" | "archived";
	siteId: string;
	tenantId: string;
	createdBy: string;
	createdAt: Date;
	updatedAt: Date;
}

export interface User {
	id: string;
	clerkId: string;
	email: string;
	role: "ADMIN" | "NORMAL";
	tenantId: string;
	createdAt: Date;
	firstName?: string;
	lastName?: string;
	avatar?: string;
}

export interface Navigation {
	id: string;
	siteId: string;
	tenantId: string;
	structure: NavigationItem[];
	updatedAt: Date;
}

export interface NavigationItem {
	id: string;
	label: string;
	href?: string;
	pageId?: string;
	children?: NavigationItem[];
	order: number;
}

export interface Asset {
	id: string;
	name: string;
	filePath: string;
	fileType: string;
	fileSize: number;
	siteId: string;
	tenantId: string;
	uploadedBy: string;
	createdAt: Date;
	url?: string;
}
