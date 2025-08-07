"use client";

import {
	ArrowLeft,
	FileText,
	Image as ImageIcon,
	Navigation,
	Palette,
	Settings,
	Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type React from "react";
import { useTenantStore } from "@/stores/tenant-store";

interface SiteNavigationItem {
	label: string;
	href: string;
	icon: React.ComponentType<{ className?: string }>;
	active?: boolean;
}

export function SiteSidebar() {
	const pathname = usePathname();
	const { sites } = useTenantStore();

	// Extract siteId from the current pathname
	const siteRouteMatch = pathname.match(/^\/dashboard\/site\/([^/]+)/);
	const siteId = siteRouteMatch ? siteRouteMatch[1] : "";

	// Find the current site
	const currentSite = sites.find((site) => site.id === siteId);

	const siteNavigationItems: SiteNavigationItem[] = [
		{
			label: "Pages",
			href: `/dashboard/site/${siteId}/pages`,
			icon: FileText,
			active: pathname.startsWith(`/dashboard/site/${siteId}/pages`),
		},
		{
			label: "Navigation",
			href: `/dashboard/site/${siteId}/navigation`,
			icon: Navigation,
			active: pathname.startsWith(`/dashboard/site/${siteId}/navigation`),
		},
		{
			label: "Assets Library",
			href: `/dashboard/site/${siteId}/assets`,
			icon: ImageIcon,
			active: pathname.startsWith(`/dashboard/site/${siteId}/assets`),
		},
		{
			label: "Site Team",
			href: `/dashboard/site/${siteId}/team`,
			icon: Users,
			active: pathname.startsWith(`/dashboard/site/${siteId}/team`),
		},
		{
			label: "Theme",
			href: `/dashboard/site/${siteId}/theme`,
			icon: Palette,
			active: pathname.startsWith(`/dashboard/site/${siteId}/theme`),
		},
		{
			label: "Settings",
			href: `/dashboard/site/${siteId}/settings`,
			icon: Settings,
			active: pathname.startsWith(`/dashboard/site/${siteId}/settings`),
		},
	];

	return (
		<div className="flex h-full flex-col">
			{/* Sidebar Header with Logo and Back Button */}
			<div className="px-5 py-6">
				<div className="mb-4 flex items-center justify-between">
					<Link href="/dashboard" className="flex items-center">
						<Image
							src="/shortpoint-logo.svg"
							alt="ShortPoint"
							width={160}
							height={32}
							className="h-8 w-auto"
							priority
						/>
					</Link>
					<Link href="/dashboard">
						<ArrowLeft className="h-4 w-4 text-shortpoint-secondary hover:text-shortpoint-primary" />
					</Link>
				</div>

				{/* Site Context */}
				{currentSite && (
					<div className="border-shortpoint-border border-t pt-4">
						<div className="truncate font-medium text-shortpoint-text-primary text-sm">
							{currentSite.name}
						</div>
						<div className="text-shortpoint-text-subtle text-xs">
							{currentSite.department}
						</div>
					</div>
				)}
			</div>

			{/* Site Navigation Menu */}
			<nav className="flex-1 px-5 pt-4">
				<ul className="space-y-1">
					{siteNavigationItems.map((item) => {
						const Icon = item.icon;
						return (
							<li key={item.href}>
								<Link
									href={item.href}
									className={`flex w-[190px] items-center rounded px-3 py-2 font-medium text-sm transition-colors duration-200 ${
										item.active
											? "bg-shortpoint-light text-shortpoint-primary"
											: "text-shortpoint-secondary hover:bg-shortpoint-light/50 hover:text-shortpoint-primary"
									}
                  `}
								>
									<Icon className="mr-3 h-4 w-4 flex-shrink-0" />
									<span className="truncate font-inter text-xs leading-tight">
										{item.label}
									</span>
								</Link>
							</li>
						);
					})}
				</ul>
			</nav>

			{/* Sidebar Footer */}
			<div className="mt-auto border-shortpoint-border border-t px-5 py-4">
				<div className="text-shortpoint-text-placeholder text-xs">
					ShortPoint Standalone v1.0
				</div>
			</div>
		</div>
	);
}
