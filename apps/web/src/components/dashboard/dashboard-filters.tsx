"use client";

import { Filter, Grid, List, Search, SortAsc, SortDesc } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { useDashboardStore } from "@/stores/dashboard-store";

export function DashboardFilters() {
	const {
		searchQuery,
		filterBy,
		sortBy,
		sortOrder,
		viewMode,
		setSearchQuery,
		setFilter,
		setSorting,
		setViewMode,
	} = useDashboardStore();

	const handleSortChange = (value: string) => {
		const [newSortBy, newSortOrder] = value.split("-") as [
			typeof sortBy,
			typeof sortOrder,
		];
		setSorting(newSortBy, newSortOrder);
	};

	const sortOptions = [
		{ value: "lastModified-desc", label: "Last Modified (Newest)" },
		{ value: "lastModified-asc", label: "Last Modified (Oldest)" },
		{ value: "name-asc", label: "Name (A-Z)" },
		{ value: "name-desc", label: "Name (Z-A)" },
		{ value: "department-asc", label: "Department (A-Z)" },
		{ value: "created-desc", label: "Created (Newest)" },
		{ value: "created-asc", label: "Created (Oldest)" },
	];

	return (
		<div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
			{/* Left Section - Search and Filters */}
			<div className="flex flex-1 flex-col items-start gap-4 sm:flex-row sm:items-center">
				{/* Search */}
				<div className="relative w-full sm:w-80">
					<Search className="-translate-y-1/2 absolute top-1/2 left-3 h-4 w-4 transform text-shortpoint-text-placeholder" />
					<Input
						type="search"
						placeholder="Search sites by name, department, or description..."
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						className="border-shortpoint-border-light bg-white pl-10 focus:border-shortpoint-primary"
					/>
				</div>

				{/* Status Filter */}
				<Select value={filterBy} onValueChange={setFilter}>
					<SelectTrigger className="w-full border-shortpoint-border-light bg-white sm:w-40">
						<Filter className="mr-2 h-4 w-4" />
						<SelectValue placeholder="Filter by status" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="all">All Sites</SelectItem>
						<SelectItem value="active">Active</SelectItem>
						<SelectItem value="draft">Draft</SelectItem>
						<SelectItem value="archived">Archived</SelectItem>
					</SelectContent>
				</Select>

				{/* Sort */}
				<Select
					value={`${sortBy}-${sortOrder}`}
					onValueChange={handleSortChange}
				>
					<SelectTrigger className="w-full border-shortpoint-border-light bg-white sm:w-48">
						{sortOrder === "asc" ? (
							<SortAsc className="mr-2 h-4 w-4" />
						) : (
							<SortDesc className="mr-2 h-4 w-4" />
						)}
						<SelectValue placeholder="Sort by" />
					</SelectTrigger>
					<SelectContent>
						{sortOptions.map((option) => (
							<SelectItem key={option.value} value={option.value}>
								{option.label}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>

			{/* Right Section - View Mode Toggle */}
			<div className="flex items-center rounded-md border border-shortpoint-border-light bg-white p-1">
				<Button
					variant={viewMode === "cards" ? "default" : "ghost"}
					size="sm"
					onClick={() => setViewMode("cards")}
					className={`px-3 py-1 ${
						viewMode === "cards"
							? "bg-shortpoint-primary text-white"
							: "text-shortpoint-secondary hover:text-shortpoint-primary"
					}`}
				>
					<Grid className="h-4 w-4" />
				</Button>
				<Button
					variant={viewMode === "list" ? "default" : "ghost"}
					size="sm"
					onClick={() => setViewMode("list")}
					className={`px-3 py-1 ${
						viewMode === "list"
							? "bg-shortpoint-primary text-white"
							: "text-shortpoint-secondary hover:text-shortpoint-primary"
					}`}
				>
					<List className="h-4 w-4" />
				</Button>
			</div>
		</div>
	);
}
