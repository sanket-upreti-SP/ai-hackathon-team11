"use client";

import type { Site } from "@/types/tenant";
import { CreateSiteCard } from "./create-site-card";
import { SiteCard } from "./site-card";

interface SitesGridProps {
	sites: Site[];
	onCreateSite: () => void;
	onEditSite: (site: Site) => void;
	onDeleteSite: (site: Site) => void;
	isLoading?: boolean;
}

export function SitesGrid({
	sites,
	onCreateSite,
	onEditSite,
	onDeleteSite,
	isLoading = false,
}: SitesGridProps) {
	if (isLoading) {
		return (
			<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
				{Array.from({ length: 8 }, (_, index) => index).map((index) => (
					<div
						key={`skeleton-${index}`}
						className="h-[280px] animate-pulse rounded-lg border border-shortpoint-border-light bg-white"
					>
						<div className="p-6">
							<div className="mb-4 flex items-center space-x-3">
								<div className="h-8 w-8 rounded bg-gray-200" />
								<div className="space-y-2">
									<div className="h-4 w-24 rounded bg-gray-200" />
									<div className="h-3 w-20 rounded bg-gray-200" />
								</div>
							</div>
							<div className="mb-4 space-y-2">
								<div className="h-3 rounded bg-gray-200" />
								<div className="h-3 w-3/4 rounded bg-gray-200" />
							</div>
							<div className="flex justify-between">
								<div className="h-3 w-16 rounded bg-gray-200" />
								<div className="h-3 w-12 rounded bg-gray-200" />
							</div>
						</div>
					</div>
				))}
			</div>
		);
	}

	return (
		<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
			{/* Create New Site Card */}
			<CreateSiteCard onClick={onCreateSite} />

			{/* Site Cards */}
			{sites.map((site) => (
				<SiteCard
					key={site.id}
					site={site}
					onEdit={onEditSite}
					onDelete={onDeleteSite}
				/>
			))}
		</div>
	);
}
