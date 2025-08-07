"use client";

import type React from "react";
import { Header } from "./header";
import { MainContent } from "./main-content";
import { Sidebar } from "./sidebar";

interface DashboardLayoutProps {
	children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
	return (
		<div className="flex h-screen overflow-hidden bg-shortpoint-background">
			{/* Fixed Left Sidebar - Exact dimensions from dashboard.svg: 230px width, full height */}
			<aside className="h-full w-[230px] flex-shrink-0 border-shortpoint-border border-r bg-white">
				<Sidebar />
			</aside>

			{/* Main Content Area - Starts at 230px from left */}
			<div className="flex h-full flex-1 flex-col overflow-hidden">
				{/* Top Header - Exact height from dashboard.svg: 60px */}
				<Header />

				{/* Main Content - Fill remaining height */}
				<MainContent>{children}</MainContent>
			</div>
		</div>
	);
}
