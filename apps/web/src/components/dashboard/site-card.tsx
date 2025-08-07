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

	const handleCardClick = () => {
		if (site.template?.url) {
			// Navigate to the template page
			window.location.href = site.template.url;
		}
	};

	return (
		<Card
			className="group cursor-pointer rounded-xl border border-shortpoint-border-light bg-white shadow-sm transition-all duration-200 hover:shadow-lg"
			onClick={handleCardClick}
		>
			{/* Template Preview Image */}
			{site.template && (
				<div className="relative h-40 w-full overflow-hidden rounded-t-xl border-shortpoint-border-light border-b">
					<Image
						src={site.template.previewImage}
						alt={site.template.name}
						fill
						className="object-cover transition-transform duration-200 group-hover:scale-105"
					/>
					<div className="absolute top-2 right-2">
						<DropdownMenu>
							<DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
								<Button
									variant="secondary"
									size="sm"
									className="h-8 w-8 bg-white/90 p-0 opacity-0 transition-opacity hover:bg-shortpoint-primary/10 focus:ring-2 focus:ring-shortpoint-primary group-hover:opacity-100"
								>
									<MoreVertical className="h-4 w-4 text-shortpoint-primary" />
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent align="end">
								<DropdownMenuItem asChild>
									<Link href={`/sites/${site.id}`}>
										<Eye className="mr-2 h-4 w-4" />
										View Site
									</Link>
								</DropdownMenuItem>
								<DropdownMenuItem
									onClick={(e) => {
										e.stopPropagation();
										onEdit?.(site);
									}}
								>
									<Edit className="mr-2 h-4 w-4" />
									Edit Site
								</DropdownMenuItem>
								<DropdownMenuItem asChild>
									<Link href={`/sites/${site.id}/settings`}>
										<Settings className="mr-2 h-4 w-4" />
										Settings
									</Link>
								</DropdownMenuItem>
								<DropdownMenuSeparator />
								<DropdownMenuItem
									onClick={(e) => {
										e.stopPropagation();
										onDelete?.(site);
									}}
									className="text-red-600 focus:text-red-600"
								>
									Delete Site
								</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
					</div>
					{/* Status Badge */}
					<div className="absolute bottom-2 left-2">
						<div
							className={`inline-flex items-center rounded-full px-2 py-1 font-medium text-xs ${statusConfig.bg} ${statusConfig.text}`}
						>
							<div
								className={`mr-1.5 h-1.5 w-1.5 rounded-full ${statusConfig.dot}`}
							/>
							{site.status.charAt(0).toUpperCase() + site.status.slice(1)}
						</div>
					</div>
				</div>
			)}

			<CardHeader className="px-6 pt-4 pb-3">
				<div className="space-y-1">
					<div className="flex items-center justify-between">
						<h3 className="font-semibold text-lg text-shortpoint-text-primary leading-tight">
							{site.name}
						</h3>
						<div className="text-lg text-shortpoint-primary">
							{departmentIcon}
						</div>
					</div>
					<p className="text-shortpoint-text-subtle text-sm">
						{site.department}
					</p>
					{/* Template Name */}
					{site.template && (
						<div className="flex items-center space-x-1 text-shortpoint-text-neutral text-xs">
							<span>Template:</span>
							<span className="font-medium">{site.template.name}</span>
						</div>
					)}
				</div>
			</CardHeader>

			<CardContent className="px-6 pb-4">
				{site.description && (
					<p className="mb-3 line-clamp-2 text-shortpoint-text-neutral text-sm">
						{site.description}
					</p>
				)}

				{/* Site URL */}
				<div className="mb-3 text-shortpoint-text-placeholder text-xs">
					<span className="truncate">https://{site.slug}.shortpoint.com</span>
				</div>

				<div className="flex items-center space-x-4 text-sm">
					<div className="flex items-center space-x-1">
						<FileText className="h-4 w-4 text-shortpoint-text-placeholder" />
						<span className="text-shortpoint-text-neutral">
							{site.pageCount} pages
						</span>
					</div>
					<div className="flex items-center space-x-1">
						<Users className="h-4 w-4 text-shortpoint-text-placeholder" />
						<span className="text-shortpoint-text-neutral">
							{site.teamMembers} members
						</span>
					</div>
				</div>
			</CardContent>

			<CardFooter className="px-6 pt-0 pb-4">
				<div className="flex w-full items-center justify-between text-shortpoint-text-placeholder text-xs">
					<div className="flex items-center space-x-1">
						<Calendar className="h-3 w-3" />
						<span>Updated {formatDate(site.lastModified)}</span>
					</div>
					<div>Created {formatDate(site.createdAt)}</div>
				</div>
			</CardFooter>
		</Card>
	);
}
