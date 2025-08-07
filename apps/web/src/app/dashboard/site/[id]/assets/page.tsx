"use client";

import {
	Download,
	Eye,
	Grid,
	List,
	Plus,
	Search,
	Trash2,
	Upload,
} from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

// Mock assets data
const mockAssets = [
	{
		id: "1",
		name: "company-logo.png",
		type: "image",
		size: "2.4 MB",
		uploadedAt: new Date("2024-01-15"),
		url: "/api/assets/1",
		thumbnail: "/api/assets/1/thumbnail",
	},
	{
		id: "2",
		name: "team-photo.jpg",
		type: "image",
		size: "1.8 MB",
		uploadedAt: new Date("2024-01-16"),
		url: "/api/assets/2",
		thumbnail: "/api/assets/2/thumbnail",
	},
	{
		id: "3",
		name: "presentation.pdf",
		type: "document",
		size: "4.2 MB",
		uploadedAt: new Date("2024-01-17"),
		url: "/api/assets/3",
	},
	{
		id: "4",
		name: "video-demo.mp4",
		type: "video",
		size: "15.7 MB",
		uploadedAt: new Date("2024-01-18"),
		url: "/api/assets/4",
		thumbnail: "/api/assets/4/thumbnail",
	},
];

export default function AssetsPage() {
	const [assets, _setAssets] = useState(mockAssets);
	const [searchTerm, setSearchTerm] = useState("");
	const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
	const [selectedAssets, setSelectedAssets] = useState<string[]>([]);

	const filteredAssets = assets.filter((asset) =>
		asset.name.toLowerCase().includes(searchTerm.toLowerCase()),
	);

	const formatDate = (date: Date) => {
		return new Intl.DateTimeFormat("en-US", {
			month: "short",
			day: "numeric",
			year: "numeric",
		}).format(date);
	};

	const getAssetIcon = (type: string) => {
		switch (type) {
			case "image":
				return "🖼️";
			case "document":
				return "📄";
			case "video":
				return "🎥";
			default:
				return "📁";
		}
	};

	const handleSelectAsset = (assetId: string) => {
		setSelectedAssets((prev) =>
			prev.includes(assetId)
				? prev.filter((id) => id !== assetId)
				: [...prev, assetId],
		);
	};

	const handleSelectAll = () => {
		if (selectedAssets.length === filteredAssets.length) {
			setSelectedAssets([]);
		} else {
			setSelectedAssets(filteredAssets.map((asset) => asset.id));
		}
	};

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="font-bold text-2xl text-shortpoint-text-primary">
						Assets Library
					</h1>
					<p className="text-shortpoint-text-subtle">
						Manage your site's files and images
					</p>
				</div>
				<div className="flex items-center space-x-2">
					<Button variant="outline">
						<Upload className="mr-2 h-4 w-4" />
						Upload Files
					</Button>
					<Button>
						<Plus className="mr-2 h-4 w-4" />
						Add Asset
					</Button>
				</div>
			</div>

			{/* Filters and Controls */}
			<Card>
				<CardContent className="p-4">
					<div className="flex items-center justify-between">
						<div className="flex flex-1 items-center space-x-4">
							<div className="relative max-w-md flex-1">
								<Search className="-translate-y-1/2 absolute top-1/2 left-3 h-4 w-4 transform text-shortpoint-text-placeholder" />
								<Input
									placeholder="Search assets..."
									value={searchTerm}
									onChange={(e) => setSearchTerm(e.target.value)}
									className="pl-10"
								/>
							</div>
							{selectedAssets.length > 0 && (
								<Badge variant="secondary">
									{selectedAssets.length} selected
								</Badge>
							)}
						</div>
						<div className="flex items-center space-x-2">
							<Button
								variant={viewMode === "grid" ? "default" : "outline"}
								size="sm"
								onClick={() => setViewMode("grid")}
							>
								<Grid className="h-4 w-4" />
							</Button>
							<Button
								variant={viewMode === "list" ? "default" : "outline"}
								size="sm"
								onClick={() => setViewMode("list")}
							>
								<List className="h-4 w-4" />
							</Button>
						</div>
					</div>
				</CardContent>
			</Card>

			{/* Assets Grid/List */}
			<Card>
				<CardHeader>
					<div className="flex items-center justify-between">
						<CardTitle>All Assets ({filteredAssets.length})</CardTitle>
						{filteredAssets.length > 0 && (
							<Button variant="outline" size="sm" onClick={handleSelectAll}>
								{selectedAssets.length === filteredAssets.length
									? "Deselect All"
									: "Select All"}
							</Button>
						)}
					</div>
				</CardHeader>
				<CardContent>
					{viewMode === "grid" ? (
						<div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
							{filteredAssets.map((asset) => (
								<button
									key={asset.id}
									type="button"
									className={`cursor-pointer rounded-lg border border-shortpoint-border p-3 transition-colors ${
										selectedAssets.includes(asset.id)
											? "border-shortpoint-primary bg-shortpoint-light"
											: "hover:border-shortpoint-primary/50"
									}`}
									onClick={() => handleSelectAsset(asset.id)}
								>
									<div className="mb-2 flex aspect-square items-center justify-center rounded-md bg-shortpoint-light">
										<span className="text-2xl">{getAssetIcon(asset.type)}</span>
									</div>
									<div className="truncate font-medium text-shortpoint-text-primary text-sm">
										{asset.name}
									</div>
									<div className="text-shortpoint-text-subtle text-xs">
										{asset.size}
									</div>
								</button>
							))}
						</div>
					) : (
						<div className="space-y-2">
							{filteredAssets.map((asset) => (
								<button
									key={asset.id}
									type="button"
									className={`flex cursor-pointer items-center justify-between rounded-lg border border-shortpoint-border p-3 transition-colors ${
										selectedAssets.includes(asset.id)
											? "border-shortpoint-primary bg-shortpoint-light"
											: "hover:border-shortpoint-primary/50"
									}`}
									onClick={() => handleSelectAsset(asset.id)}
								>
									<div className="flex items-center space-x-3">
										<span className="text-xl">{getAssetIcon(asset.type)}</span>
										<div>
											<div className="font-medium text-shortpoint-text-primary">
												{asset.name}
											</div>
											<div className="text-shortpoint-text-subtle text-sm">
												{asset.size} • {formatDate(asset.uploadedAt)}
											</div>
										</div>
									</div>
									<div className="flex items-center space-x-2">
										<Button variant="ghost" size="sm">
											<Eye className="h-4 w-4" />
										</Button>
										<Button variant="ghost" size="sm">
											<Download className="h-4 w-4" />
										</Button>
										<Button variant="ghost" size="sm">
											<Trash2 className="h-4 w-4" />
										</Button>
									</div>
								</button>
							))}
						</div>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
