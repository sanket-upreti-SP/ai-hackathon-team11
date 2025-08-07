"use client";

import { Building2, CreditCard, HelpCircle, Settings } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type React from "react";

interface NavigationItem {
	label: string;
	href: string;
	icon: React.ComponentType<{ className?: string }>;
	active?: boolean;
}

export function Sidebar() {
	const pathname = usePathname();

	const navigationItems: NavigationItem[] = [
		{
			label: "Sites",
			href: "/dashboard",
			icon: Building2,
			active: pathname === "/dashboard",
		},
		{
			label: "Licensing",
			href: "/dashboard/licensing",
			icon: CreditCard,
			active: pathname.startsWith("/dashboard/licensing"),
		},
		{
			label: "Tenant Settings",
			href: "/dashboard/tenant-config",
			icon: Settings,
			active: pathname.startsWith("/dashboard/tenant-config"),
		},
		{
			label: "Support",
			href: "/dashboard/support",
			icon: HelpCircle,
			active: pathname.startsWith("/dashboard/support"),
		},
	];

	return (
		<div className="flex h-full flex-col">
			{/* Sidebar Header with Logo - matches dashboard.svg positioning */}
			<div className="px-5 py-6">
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
			</div>

			{/* Navigation Menu - positioned to match dashboard.svg */}
			<nav className="flex-1 px-5 pt-4">
				<ul className="space-y-1">
					{navigationItems.map((item) => {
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
		</div>
	);
}
