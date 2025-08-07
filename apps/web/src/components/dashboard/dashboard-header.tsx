"use client";

import { Building2, CheckCircle, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useTenantStore } from "@/stores/tenant-store";

interface DashboardHeaderProps {
	totalSites: number;
	activeSites: number;
	draftSites: number;
}

export function DashboardHeader({
	totalSites,
	activeSites,
	draftSites,
}: DashboardHeaderProps) {
	const { currentTenant } = useTenantStore();

	const stats = [
		{
			label: "Total Sites",
			value: totalSites,
			icon: Building2,
			color: "text-shortpoint-primary",
			bgColor: "bg-shortpoint-light",
		},
		{
			label: "Active Sites",
			value: activeSites,
			icon: CheckCircle,
			color: "text-green-600",
			bgColor: "bg-green-100",
		},
		{
			label: "Draft Sites",
			value: draftSites,
			icon: Clock,
			color: "text-yellow-600",
			bgColor: "bg-yellow-100",
		},
	];

	return (
		<div className="space-y-6">
			{/* Welcome Section */}
			<div>
				<h1 className="mb-2 font-semibold text-3xl text-shortpoint-text-primary">
					Welcome back!
				</h1>
				<p className="text-shortpoint-text-subtle">
					Manage your departmental sites for{" "}
					{currentTenant?.name || "your organization"}
				</p>
			</div>

			{/* Stats Cards */}
			<div className="grid grid-cols-1 gap-6 md:grid-cols-3">
				{stats.map((stat) => {
					const Icon = stat.icon;
					return (
						<Card key={stat.label} className="border-shortpoint-border-light">
							<CardContent className="p-6">
								<div className="flex items-center justify-between">
									<div>
										<p className="mb-1 font-medium text-shortpoint-text-subtle text-sm">
											{stat.label}
										</p>
										<p className="font-bold text-2xl text-shortpoint-text-primary">
											{stat.value}
										</p>
									</div>
									<div className={`rounded-full p-3 ${stat.bgColor}`}>
										<Icon className={`h-6 w-6 ${stat.color}`} />
									</div>
								</div>
							</CardContent>
						</Card>
					);
				})}
			</div>
		</div>
	);
}
