"use client";

import { Copy, Edit, Eye, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

// Mock data for pages
const mockPages = [
	{
		id: "1",
		title: "Home",
		slug: "home",
		status: "published",
		createdAt: new Date("2024-01-15"),
		updatedAt: new Date("2024-01-20"),
	},
	{
		id: "2",
		title: "About Us",
		slug: "about",
		status: "draft",
		createdAt: new Date("2024-01-16"),
		updatedAt: new Date("2024-01-19"),
	},
	{
		id: "3",
		title: "Contact",
		slug: "contact",
		status: "published",
		createdAt: new Date("2024-01-17"),
		updatedAt: new Date("2024-01-18"),
	},
];

export default function PagesPage() {
	const [pages, _setPages] = useState(mockPages);
	const [searchTerm, setSearchTerm] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");

	const filteredPages = pages.filter((page) => {
		const matchesSearch =
			page.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
			page.slug.toLowerCase().includes(searchTerm.toLowerCase());
		const matchesStatus =
			statusFilter === "all" || page.status === statusFilter;
		return matchesSearch && matchesStatus;
	});

	const formatDate = (date: Date) => {
		return new Intl.DateTimeFormat("en-US", {
			month: "short",
			day: "numeric",
			year: "numeric",
		}).format(date);
	};

	const getStatusBadge = (status: string) => {
		const variants = {
			published: "default",
			draft: "secondary",
			archived: "outline",
		} as const;

		return (
			<Badge variant={variants[status as keyof typeof variants]}>
				{status.charAt(0).toUpperCase() + status.slice(1)}
			</Badge>
		);
	};

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="font-bold text-2xl text-shortpoint-text-primary">
						Pages
					</h1>
					<p className="text-shortpoint-text-subtle">
						Manage your site pages and content
					</p>
				</div>
				<Button>
					<Plus className="mr-2 h-4 w-4" />
					Add Page
				</Button>
			</div>

			{/* Filters */}
			<Card>
				<CardContent className="p-4">
					<div className="flex items-center space-x-4">
						<div className="flex-1">
							<Label htmlFor="search" className="sr-only">
								Search pages
							</Label>
							<Input
								id="search"
								placeholder="Search pages..."
								value={searchTerm}
								onChange={(e) => setSearchTerm(e.target.value)}
							/>
						</div>
						<div className="w-48">
							<Select value={statusFilter} onValueChange={setStatusFilter}>
								<SelectTrigger>
									<SelectValue placeholder="Filter by status" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="all">All Status</SelectItem>
									<SelectItem value="published">Published</SelectItem>
									<SelectItem value="draft">Draft</SelectItem>
									<SelectItem value="archived">Archived</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</div>
				</CardContent>
			</Card>

			{/* Pages Table */}
			<Card>
				<CardHeader>
					<CardTitle>All Pages ({filteredPages.length})</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="overflow-x-auto">
						<table className="w-full">
							<thead>
								<tr className="border-shortpoint-border border-b">
									<th className="px-4 py-3 text-left font-medium text-shortpoint-text-subtle">
										Page Name
									</th>
									<th className="px-4 py-3 text-left font-medium text-shortpoint-text-subtle">
										Status
									</th>
									<th className="px-4 py-3 text-left font-medium text-shortpoint-text-subtle">
										Created
									</th>
									<th className="px-4 py-3 text-left font-medium text-shortpoint-text-subtle">
										Modified
									</th>
									<th className="px-4 py-3 text-right font-medium text-shortpoint-text-subtle">
										Actions
									</th>
								</tr>
							</thead>
							<tbody>
								{filteredPages.map((page) => (
									<tr
										key={page.id}
										className="border-shortpoint-border border-b hover:bg-shortpoint-light/20"
									>
										<td className="px-4 py-3">
											<div>
												<div className="font-medium text-shortpoint-text-primary">
													{page.title}
												</div>
												<div className="text-shortpoint-text-subtle text-sm">
													/{page.slug}
												</div>
											</div>
										</td>
										<td className="px-4 py-3">{getStatusBadge(page.status)}</td>
										<td className="px-4 py-3 text-shortpoint-text-neutral text-sm">
											{formatDate(page.createdAt)}
										</td>
										<td className="px-4 py-3 text-shortpoint-text-neutral text-sm">
											{formatDate(page.updatedAt)}
										</td>
										<td className="px-4 py-3">
											<div className="flex items-center justify-end space-x-2">
												<Button variant="ghost" size="sm">
													<Eye className="h-4 w-4" />
												</Button>
												<Button variant="ghost" size="sm">
													<Edit className="h-4 w-4" />
												</Button>
												<Button variant="ghost" size="sm">
													<Copy className="h-4 w-4" />
												</Button>
												<Button variant="ghost" size="sm">
													<Trash2 className="h-4 w-4" />
												</Button>
											</div>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
