"use client";

import { Plus, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { SiteCard } from "@/components/dashboard/site-card";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { generateUniqueId } from "@/lib/utils";
import { useDashboardStore } from "@/stores/dashboard-store";
import { useTenantStore } from "@/stores/tenant-store";
import { showNotification, useUIStore } from "@/stores/ui-store";
import type { Site } from "@/types/tenant";

export default function DashboardPage() {
	const router = useRouter();
	const { sites, isLoading, fetchSites } = useTenantStore();
	const { getFilteredSites } = useDashboardStore();
	const { setActiveModal } = useUIStore();

	const [filteredSites, setFilteredSites] = useState<Site[]>([]);

	// Fetch sites on component mount
	useEffect(() => {
		fetchSites();
	}, [fetchSites]);

	// Update filtered sites when sites or filters change
	useEffect(() => {
		const filtered = getFilteredSites(sites);
		setFilteredSites(filtered);
	}, [sites, getFilteredSites]);

	const handleCreateSite = () => {
		const newSiteId = generateUniqueId();
		router.push(`/dashboard/site/${newSiteId}`);
	};

	const handleEditSite = (site: Site) => {
		setActiveModal("edit-site");
		// In a real app, you would pass the site data to the modal
		console.log("Edit site:", site);
	};

	const handleDeleteSite = (site: Site) => {
		// Show confirmation modal
		const confirmed = window.confirm(
			`Are you sure you want to delete "${site.name}"? This action cannot be undone.`,
		);

		if (confirmed) {
			// In a real app, this would call an API
			showNotification(
				"success",
				"Site Deleted",
				`${site.name} has been successfully deleted.`,
			);
			console.log("Delete site:", site);
		}
	};

	return (
		<div className="h-full">
			{/* Center Section - Search Bar (400px width from dashboard.svg) */}
			<div className="mb-4 flex justify-end">
				<div className="relative w-[400px]">
					<Search className="-translate-y-1/2 absolute top-1/2 left-4 h-4 w-4 transform text-gray-400" />
					<Input
						type="search"
						placeholder="Search..."
						className="h-[40px] w-full rounded-md border border-gray-200 bg-white pr-4 pl-12 focus:border-shortpoint-primary focus:outline-none"
					/>
				</div>
			</div>
			{/* Sites Grid - matches dashboard.svg layout with 6 cards in 2 rows */}
			<div className="grid h-full grid-cols-3 gap-6">
				{!isLoading && sites.length === 0 ? (
					<div className="col-span-3 flex items-center justify-center">
						<div className="text-center">
							<div className="mb-2 text-lg text-shortpoint-text-subtle">
								No sites created yet
							</div>
							<div className="mb-6 text-shortpoint-text-placeholder text-sm">
								Create your first departmental site to get started
							</div>
							<button
								type="button"
								onClick={handleCreateSite}
								className="rounded-md bg-shortpoint-primary px-6 py-2 text-white transition-colors hover:bg-shortpoint-primary/90"
							>
								Create Your First Site
							</button>
						</div>
					</div>
				) : (
					<>
						{/* Create New Site Card - First position */}
						<div className="cursor-pointer rounded-lg border border-2 border-gray-300 border-dashed bg-white transition-colors hover:border-shortpoint-primary">
							<div className="flex h-full flex-col items-center justify-center p-6 text-center">
								<button
									type="button"
									onClick={handleCreateSite}
									className="flex h-full w-full flex-col items-center justify-center space-y-4 rounded-lg transition-colors hover:bg-shortpoint-light/20"
								>
									<div className="flex h-12 w-12 items-center justify-center rounded-full bg-shortpoint-light">
										<Plus className="h-6 w-6 text-shortpoint-primary" />
									</div>
									<div>
										<h3 className="mb-2 font-semibold text-lg text-shortpoint-text-primary">
											Create New Site
										</h3>
										<p className="text-shortpoint-text-subtle text-sm">
											Add a new departmental site
										</p>
									</div>
								</button>
							</div>
						</div>

						{/* Site Cards - Display first 5 sites to match dashboard.svg layout */}
						{filteredSites.slice(0, 5).map((site) => (
							<SiteCard
								key={site.id}
								site={site}
								onEdit={handleEditSite}
								onDelete={handleDeleteSite}
							/>
						))}
					</>
				)}
			</div>
		</div>
	);
}
