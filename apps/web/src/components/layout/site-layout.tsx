"use client";

import type React from "react";
import { MainContent } from "./main-content";
import { SiteHeader } from "./site-header";
import { SiteSidebar } from "./site-sidebar";

interface SiteLayoutProps {
	children: React.ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
	return (
		<div className="flex h-screen overflow-hidden bg-shortpoint-background">
			{/* Fixed Left Sidebar - 230px width, full height */}
			<aside className="h-full w-[230px] flex-shrink-0 border-shortpoint-border border-r bg-white">
				<SiteSidebar />
			</aside>

			{/* Main Content Area */}
			<div className="flex h-full flex-1 flex-col overflow-hidden">
				{/* Top Header with site context and action buttons */}
				<SiteHeader />

				{/* Main Content - Fill remaining height */}
				<MainContent>{children}</MainContent>
			</div>
		</div>
	);
}
