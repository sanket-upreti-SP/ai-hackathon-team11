import { create } from "zustand";
import type { Site } from "@/types/tenant";
import type { ViewMode } from "@/types/ui";

interface DashboardState {
	selectedSites: string[];
	searchQuery: string;
	filterBy: "all" | "active" | "draft" | "archived";
	sortBy: "name" | "department" | "lastModified" | "created";
	sortOrder: "asc" | "desc";
	viewMode: ViewMode;
	isLoading: boolean;
}

interface DashboardActions {
	setSelectedSites: (siteIds: string[]) => void;
	toggleSiteSelection: (siteId: string) => void;
	clearSelection: () => void;
	setSearchQuery: (query: string) => void;
	setFilter: (filter: DashboardState["filterBy"]) => void;
	setSorting: (
		sortBy: DashboardState["sortBy"],
		sortOrder: DashboardState["sortOrder"],
	) => void;
	setViewMode: (viewMode: ViewMode) => void;
	setLoading: (loading: boolean) => void;
	getFilteredSites: (sites: Site[]) => Site[];
}

type DashboardStore = DashboardState & DashboardActions;

export const useDashboardStore = create<DashboardStore>((set, get) => ({
	// Initial state
	selectedSites: [],
	searchQuery: "",
	filterBy: "all",
	sortBy: "lastModified",
	sortOrder: "desc",
	viewMode: "cards",
	isLoading: false,

	// Actions
	setSelectedSites: (selectedSites) => set({ selectedSites }),

	toggleSiteSelection: (siteId) =>
		set((state) => ({
			selectedSites: state.selectedSites.includes(siteId)
				? state.selectedSites.filter((id) => id !== siteId)
				: [...state.selectedSites, siteId],
		})),

	clearSelection: () => set({ selectedSites: [] }),

	setSearchQuery: (searchQuery) => set({ searchQuery }),

	setFilter: (filterBy) => set({ filterBy }),

	setSorting: (sortBy, sortOrder) => set({ sortBy, sortOrder }),

	setViewMode: (viewMode) => set({ viewMode }),

	setLoading: (isLoading) => set({ isLoading }),

	getFilteredSites: (sites) => {
		const { searchQuery, filterBy, sortBy, sortOrder } = get();

		let filtered = sites;

		// Apply status filter
		if (filterBy !== "all") {
			filtered = filtered.filter((site) => site.status === filterBy);
		}

		// Apply search filter
		if (searchQuery.trim()) {
			const query = searchQuery.toLowerCase();
			filtered = filtered.filter(
				(site) =>
					site.name.toLowerCase().includes(query) ||
					site.department.toLowerCase().includes(query) ||
					site.description?.toLowerCase().includes(query),
			);
		}

		// Apply sorting
		filtered.sort((a, b) => {
			let aValue: string | number;
			let bValue: string | number;

			switch (sortBy) {
				case "name":
					aValue = a.name.toLowerCase();
					bValue = b.name.toLowerCase();
					break;
				case "department":
					aValue = a.department.toLowerCase();
					bValue = b.department.toLowerCase();
					break;
				case "lastModified":
					aValue = new Date(a.lastModified).getTime();
					bValue = new Date(b.lastModified).getTime();
					break;
				case "created":
					aValue = new Date(a.createdAt).getTime();
					bValue = new Date(b.createdAt).getTime();
					break;
				default:
					return 0;
			}

			if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
			if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
			return 0;
		});

		return filtered;
	},
}));
