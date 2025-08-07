"use client";

import { usePathname } from "next/navigation";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { SiteLayout } from "@/components/layout/site-layout";

export default function Layout({ children }: { children: React.ReactNode }) {
	const pathname = usePathname();

	// Check if we're on a site-specific route
	const siteRouteMatch = pathname.match(/^\/dashboard\/site\/([^/]+)/);

	if (siteRouteMatch) {
		const siteId = siteRouteMatch[1];
		return <SiteLayout siteId={siteId}>{children}</SiteLayout>;
	}

	// Default dashboard layout for other routes
	return <DashboardLayout>{children}</DashboardLayout>;
}
