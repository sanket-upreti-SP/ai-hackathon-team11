"use client";

import { ChevronRight, Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import type { BreadcrumbItem } from "@/types/ui";

export function Breadcrumbs() {
	const pathname = usePathname();

	const generateBreadcrumbs = (): BreadcrumbItem[] => {
		const segments = pathname.split("/").filter(Boolean);
		const breadcrumbs: BreadcrumbItem[] = [];

		// Always start with Dashboard
		breadcrumbs.push({
			label: "Dashboard",
			href: "/dashboard",
			active: pathname === "/dashboard",
		});

		// Generate breadcrumbs based on path segments
		let currentPath = "";
		for (let i = 0; i < segments.length; i++) {
			const segment = segments[i];
			currentPath += `/${segment}`;

			// Skip the first 'dashboard' segment as it's already added
			if (segment === "dashboard") continue;

			let label = segment
				.split("-")
				.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
				.join(" ");

			// Custom labels for specific routes
			switch (segment) {
				case "tenant-config":
					label = "Tenant Configuration";
					break;
				case "licensing":
					label = "Licensing Configuration";
					break;
				case "sites":
					label = "Sites";
					break;
				case "support":
					label = "Support";
					break;
			}

			const isLast = i === segments.length - 1;
			breadcrumbs.push({
				label,
				href: isLast ? undefined : currentPath,
				active: isLast,
			});
		}

		return breadcrumbs;
	};

	const breadcrumbs = generateBreadcrumbs();

	if (breadcrumbs.length <= 1) {
		return (
			<div className="flex items-center">
				<Home className="mr-2 h-4 w-4 text-shortpoint-secondary" />
				<span className="font-medium text-shortpoint-text-primary text-sm">
					Dashboard
				</span>
			</div>
		);
	}

	return (
		<nav
			className="flex items-center space-x-1 text-sm"
			aria-label="Breadcrumb"
		>
			<Home className="h-4 w-4 text-shortpoint-secondary" />

			{breadcrumbs.map((breadcrumb, index) => (
				<React.Fragment key={breadcrumb.label}>
					{index > 0 && (
						<ChevronRight className="h-4 w-4 text-shortpoint-text-placeholder" />
					)}

					{breadcrumb.active || !breadcrumb.href ? (
						<span className="font-medium text-shortpoint-text-primary">
							{breadcrumb.label}
						</span>
					) : (
						<Link
							href={breadcrumb.href}
							className="text-shortpoint-secondary transition-colors hover:text-shortpoint-primary"
						>
							{breadcrumb.label}
						</Link>
					)}
				</React.Fragment>
			))}
		</nav>
	);
}
