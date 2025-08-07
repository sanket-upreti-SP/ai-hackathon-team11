"use client";

import { Edit, Eye, MoreHorizontal, Save } from "lucide-react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTenantStore } from "@/stores/tenant-store";
import { Breadcrumbs } from "./breadcrumbs";

export function SiteHeader() {
	const pathname = usePathname();
	const { sites } = useTenantStore();

	// Extract siteId from the current pathname
	const siteRouteMatch = pathname.match(/^\/dashboard\/site\/([^/]+)/);
	const siteId = siteRouteMatch ? siteRouteMatch[1] : "";

	// Find the current site
	const currentSite = sites.find((site) => site.id === siteId);

	// Generate breadcrumbs based on current path
	const generateBreadcrumbs = () => {
		const segments = pathname.split("/").filter(Boolean);
		const breadcrumbs = [];

		// Always start with the site name
		if (currentSite) {
			breadcrumbs.push({
				label: currentSite.name,
				href: `/dashboard/site/${siteId}`,
			});
		}

		// Add navigation segments
		const siteIndex = segments.indexOf("site");
		if (siteIndex !== -1 && segments[siteIndex + 1] === siteId) {
			for (let i = siteIndex + 2; i < segments.length; i++) {
				const segment = segments[i];
				const label = segment.charAt(0).toUpperCase() + segment.slice(1);
				const href = `/${segments.slice(0, i + 1).join("/")}`;

				breadcrumbs.push({
					label,
					href,
				});
			}
		}

		return breadcrumbs;
	};

	const breadcrumbs = generateBreadcrumbs();

	// Determine if we're on a page that can be edited
	const isEditablePage =
		pathname.includes("/pages/") && !pathname.endsWith("/pages");
	const isViewingPage = pathname.includes("/s/");

	return (
		<header className="flex h-16 items-center justify-between border-shortpoint-border border-b bg-white px-6">
			{/* Left side - Site context and breadcrumbs */}
			<div className="flex items-center space-x-4">
				{/* Site context */}
				{currentSite && (
					<div className="flex items-center space-x-3">
						<div className="font-medium text-shortpoint-text-primary text-sm">
							{currentSite.name}
						</div>
						<div className="rounded bg-shortpoint-light px-2 py-1 text-shortpoint-text-subtle text-xs">
							{currentSite.department}
						</div>
					</div>
				)}

				{/* Breadcrumb separator */}
				{breadcrumbs.length > 1 && (
					<div className="text-shortpoint-text-placeholder">/</div>
				)}

				{/* Breadcrumbs */}
				<Breadcrumbs items={breadcrumbs} />
			</div>

			{/* Right side - Action buttons */}
			<div className="flex items-center space-x-2">
				{/* Contextual action buttons */}
				{isEditablePage && (
					<>
						<Button variant="outline" size="sm">
							<Eye className="mr-2 h-4 w-4" />
							Preview
						</Button>
						<Button variant="outline" size="sm">
							<Save className="mr-2 h-4 w-4" />
							Save
						</Button>
						<Button size="sm">Publish</Button>
					</>
				)}

				{isViewingPage && (
					<Button size="sm">
						<Edit className="mr-2 h-4 w-4" />
						Edit
					</Button>
				)}

				{/* More options dropdown */}
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button variant="ghost" size="sm">
							<MoreHorizontal className="h-4 w-4" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end">
						<DropdownMenuItem>
							<Edit className="mr-2 h-4 w-4" />
							Edit Site
						</DropdownMenuItem>
						<DropdownMenuItem>
							<Save className="mr-2 h-4 w-4" />
							Save Changes
						</DropdownMenuItem>
						<DropdownMenuItem>
							<Eye className="mr-2 h-4 w-4" />
							Preview Site
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</header>
	);
}
