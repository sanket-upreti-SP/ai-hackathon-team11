import { create } from "zustand";
import type { Site, Tenant } from "@/types/tenant";

interface TenantState {
	currentTenant: Tenant | null;
	sites: Site[];
	isLoading: boolean;
	error: string | null;
}

interface TenantActions {
	setCurrentTenant: (tenant: Tenant | null) => void;
	setSites: (sites: Site[]) => void;
	addSite: (site: Site) => void;
	updateSite: (siteId: string, updates: Partial<Site>) => void;
	deleteSite: (siteId: string) => void;
	setLoading: (loading: boolean) => void;
	setError: (error: string | null) => void;
	fetchSites: () => Promise<void>;
	createSite: (
		siteData: Omit<Site, "id" | "createdAt" | "updatedAt" | "lastModified">,
	) => Promise<void>;
}

type TenantStore = TenantState & TenantActions;

export const useTenantStore = create<TenantStore>((set, get) => ({
	// Initial state
	currentTenant: null,
	sites: [],
	isLoading: false,
	error: null,

	// Actions
	setCurrentTenant: (currentTenant) => set({ currentTenant }),

	setSites: (sites) => set({ sites, error: null }),

	addSite: (site) =>
		set((state) => ({
			sites: [...state.sites, site],
		})),

	updateSite: (siteId, updates) =>
		set((state) => ({
			sites: state.sites.map((site) =>
				site.id === siteId
					? { ...site, ...updates, updatedAt: new Date() }
					: site,
			),
		})),

	deleteSite: (siteId) =>
		set((state) => ({
			sites: state.sites.filter((site) => site.id !== siteId),
		})),

	setLoading: (isLoading) => set({ isLoading }),

	setError: (error) => set({ error, isLoading: false }),

	// Mock fetch sites - will be replaced with API calls
	fetchSites: async () => {
		set({ isLoading: true, error: null });

		try {
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 800));

			// Mock sites data - will be moved to mock data file
			const mockSites: Site[] = [
				{
					id: "1",
					name: "HR Portal",
					slug: "hr-portal",
					description: "Human Resources department site",
					department: "Human Resources",
					status: "active",
					tenantId: "tenant_1",
					createdBy: "user_1",
					createdAt: new Date("2024-01-15"),
					updatedAt: new Date("2024-01-20"),
					lastModified: new Date("2024-01-20"),
					pageCount: 12,
					teamMembers: 5,
				},
				{
					id: "2",
					name: "Finance Dashboard",
					slug: "finance-dashboard",
					description: "Financial reporting and management",
					department: "Finance",
					status: "active",
					tenantId: "tenant_1",
					createdBy: "user_1",
					createdAt: new Date("2024-01-10"),
					updatedAt: new Date("2024-01-18"),
					lastModified: new Date("2024-01-18"),
					pageCount: 8,
					teamMembers: 3,
				},
				{
					id: "3",
					name: "IT Support",
					slug: "it-support",
					description: "IT department support portal",
					department: "Information Technology",
					status: "draft",
					tenantId: "tenant_1",
					createdBy: "user_1",
					createdAt: new Date("2024-01-22"),
					updatedAt: new Date("2024-01-22"),
					lastModified: new Date("2024-01-22"),
					pageCount: 3,
					teamMembers: 2,
				},
			];

			set({ sites: mockSites, isLoading: false });
		} catch (_error) {
			set({
				error: "Failed to fetch sites",
				isLoading: false,
			});
		}
	},

	createSite: async (siteData) => {
		set({ isLoading: true, error: null });

		try {
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 500));

			const newSite: Site = {
				...siteData,
				id: `site_${Date.now()}`,
				createdAt: new Date(),
				updatedAt: new Date(),
				lastModified: new Date(),
			};

			get().addSite(newSite);
			set({ isLoading: false });
		} catch (_error) {
			set({
				error: "Failed to create site",
				isLoading: false,
			});
		}
	},
}));
