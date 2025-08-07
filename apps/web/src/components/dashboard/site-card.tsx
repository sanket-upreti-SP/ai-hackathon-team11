"use client";

import {
	Calendar,
	Edit,
	Eye,
	FileText,
	MoreVertical,
	Settings,
	Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
} from "@/components/ui/card";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { departmentIcons, statusColors } from "@/data/mock/mock-data";
import type { Site } from "@/types/tenant";

interface SiteCardProps {
	site: Site;
	onEdit?: (site: Site) => void;
	onDelete?: (site: Site) => void;
}

export function SiteCard({ site, onEdit, onDelete }: SiteCardProps) {
	const departmentIcon =
		departmentIcons[site.department as keyof typeof departmentIcons] || "📁";
	const statusConfig = statusColors[site.status];

	const formatDate = (date: Date) => {
		return new Intl.DateTimeFormat("en-US", {
			month: "short",
			day: "numeric",
			year: "numeric",
		}).format(new Date(date));
	};

	const handleCardClick = (e: React.MouseEvent) => {
		if (
			(e.target as HTMLElement).closest('[role="menuitem"]') ||
			(e.target as HTMLElement).closest("[data-radix-popper-content-wrapper]")
		) {
			e.preventDefault();
			e.stopPropagation();
		}
		if (site.template?.url) {
			// Navigate to the template page
			window.location.href = site.template.url;
			// Prevent navigation if clicking on dropdown menu
		}
	};

	return (
		<Link href={`/dashboard/site/${site.id}`} onClick={handleCardClick}>
			<Card className="group cursor-pointer border-shortpoint-border-light transition-all duration-200 hover:shadow-lg">
				<CardHeader className="pb-3">
					<div className="flex items-start justify-between">
						<div className="flex items-center space-x-3">
							<div className="text-2xl">{departmentIcon}</div>
							<div>
								<h3 className="font-semibold text-lg text-shortpoint-text-primary leading-tight">
									{site.name}
								</h3>
								<p className="text-shortpoint-text-subtle text-sm">
									{site.department}
								</p>
							</div>
						</div>

						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<Button
									variant="ghost"
									size="sm"
									className="h-auto p-1 opacity-0 transition-opacity group-hover:opacity-100"
									onClick={(e) => e.stopPropagation()}
								>
									<MoreVertical className="h-4 w-4" />
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent align="end">
								<DropdownMenuItem asChild>
									<Link href={`/dashboard/site/${site.id}`}>
										<Eye className="mr-2 h-4 w-4" />
										View Site
									</Link>
								</DropdownMenuItem>
								<DropdownMenuItem onClick={() => onEdit?.(site)}>
									<Edit className="mr-2 h-4 w-4" />
									Edit Site
								</DropdownMenuItem>
								<DropdownMenuItem asChild>
									<Link href={`/dashboard/site/${site.id}/settings`}>
										<Settings className="mr-2 h-4 w-4" />
										Settings
									</Link>
								</DropdownMenuItem>
								<DropdownMenuSeparator />
								<DropdownMenuItem
									onClick={() => onDelete?.(site)}
									className="text-red-600 focus:text-red-600"
								>
									Delete Site
								</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
					</div>
				</CardHeader>

				<CardContent className="pb-4">
					{site.description && (
						<p className="mb-4 line-clamp-2 text-shortpoint-text-neutral text-sm">
							{site.description}
						</p>
					)}

					<div className="flex items-center justify-between text-sm">
						<div className="flex items-center space-x-4">
							<div className="flex items-center space-x-1">
								<FileText className="h-4 w-4 text-shortpoint-text-placeholder" />
								<span className="text-shortpoint-text-neutral">
									{site.pageCount}
								</span>
							</div>
							<div className="flex items-center space-x-1">
								<Users className="h-4 w-4 text-shortpoint-text-placeholder" />
								<span className="text-shortpoint-text-neutral">
									{site.teamMembers}
								</span>
							</div>
						</div>

						<div
							className={`inline-flex items-center rounded-full px-2 py-1 font-medium text-xs ${statusConfig.bg} ${statusConfig.text}
          `}
						>
							<div
								className={`mr-1.5 h-1.5 w-1.5 rounded-full ${statusConfig.dot}`}
							/>
							{site.status.charAt(0).toUpperCase() + site.status.slice(1)}
						</div>
					</div>
				</CardContent>

				<CardFooter className="pt-0">
					<div className="flex w-full items-center justify-between text-shortpoint-text-placeholder text-xs">
						<div className="flex items-center space-x-1">
							<Calendar className="h-3 w-3" />
							<span>Updated {formatDate(site.lastModified)}</span>
						</div>
						<div>Created {formatDate(site.createdAt)}</div>
					</div>
				</CardFooter>
			</Card>
		</Link>
	);
}
