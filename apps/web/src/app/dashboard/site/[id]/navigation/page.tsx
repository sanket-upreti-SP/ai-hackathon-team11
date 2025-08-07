"use client";

import { Edit, GripVertical, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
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

// Mock navigation data
const mockNavigation = [
	{
		id: "1",
		label: "Home",
		url: "/",
		type: "page",
		order: 1,
		children: [],
	},
	{
		id: "2",
		label: "About",
		url: "/about",
		type: "page",
		order: 2,
		children: [
			{
				id: "2-1",
				label: "Our Team",
				url: "/about/team",
				type: "page",
				order: 1,
			},
			{
				id: "2-2",
				label: "Company History",
				url: "/about/history",
				type: "page",
				order: 2,
			},
		],
	},
	{
		id: "3",
		label: "Services",
		url: "/services",
		type: "page",
		order: 3,
		children: [],
	},
	{
		id: "4",
		label: "Contact",
		url: "/contact",
		type: "page",
		order: 4,
		children: [],
	},
];

export default function NavigationPage() {
	const [navigation, setNavigation] = useState(mockNavigation);
	const [editingItem, setEditingItem] = useState<string | null>(null);
	const [editForm, setEditForm] = useState({
		label: "",
		url: "",
		type: "page",
	});

	const handleEdit = (item: {
		id: string;
		label: string;
		url: string;
		type: string;
	}) => {
		setEditingItem(item.id);
		setEditForm({
			label: item.label,
			url: item.url,
			type: item.type,
		});
	};

	const handleSave = () => {
		if (editingItem) {
			setNavigation((prev) =>
				prev.map((item) =>
					item.id === editingItem ? { ...item, ...editForm } : item,
				),
			);
			setEditingItem(null);
			setEditForm({ label: "", url: "", type: "page" });
		}
	};

	const handleCancel = () => {
		setEditingItem(null);
		setEditForm({ label: "", url: "", type: "page" });
	};

	const renderNavigationItem = (
		item: {
			id: string;
			label: string;
			url: string;
			type: string;
			children?: Array<{
				id: string;
				label: string;
				url: string;
				type: string;
				order: number;
			}>;
		},
		level = 0,
	) => {
		const isEditing = editingItem === item.id;

		return (
			<div
				key={item.id}
				className={`rounded-lg border border-shortpoint-border ${level > 0 ? "ml-6" : ""}`}
			>
				<div className="flex items-center justify-between p-4">
					<div className="flex items-center space-x-3">
						<GripVertical className="h-4 w-4 cursor-move text-shortpoint-text-placeholder" />

						{isEditing ? (
							<div className="flex items-center space-x-2">
								<Input
									value={editForm.label}
									onChange={(e) =>
										setEditForm((prev) => ({ ...prev, label: e.target.value }))
									}
									placeholder="Navigation label"
									className="w-32"
								/>
								<Input
									value={editForm.url}
									onChange={(e) =>
										setEditForm((prev) => ({ ...prev, url: e.target.value }))
									}
									placeholder="URL"
									className="w-32"
								/>
								<Select
									value={editForm.type}
									onValueChange={(value) =>
										setEditForm((prev) => ({ ...prev, type: value }))
									}
								>
									<SelectTrigger className="w-24">
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="page">Page</SelectItem>
										<SelectItem value="link">Link</SelectItem>
									</SelectContent>
								</Select>
								<Button size="sm" onClick={handleSave}>
									Save
								</Button>
								<Button size="sm" variant="outline" onClick={handleCancel}>
									Cancel
								</Button>
							</div>
						) : (
							<div className="flex items-center space-x-3">
								<span className="font-medium text-shortpoint-text-primary">
									{item.label}
								</span>
								<span className="text-shortpoint-text-subtle text-sm">
									{item.url}
								</span>
								<span className="rounded bg-shortpoint-light px-2 py-1 text-shortpoint-text-subtle text-xs">
									{item.type}
								</span>
							</div>
						)}
					</div>

					{!isEditing && (
						<div className="flex items-center space-x-2">
							<Button
								variant="ghost"
								size="sm"
								onClick={() => handleEdit(item)}
							>
								<Edit className="h-4 w-4" />
							</Button>
							<Button variant="ghost" size="sm">
								<Trash2 className="h-4 w-4" />
							</Button>
						</div>
					)}
				</div>

				{/* Render children */}
				{item.children && item.children.length > 0 && (
					<div className="border-shortpoint-border border-t">
						{item.children.map((child) =>
							renderNavigationItem(child, level + 1),
						)}
					</div>
				)}
			</div>
		);
	};

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="font-bold text-2xl text-shortpoint-text-primary">
						Navigation
					</h1>
					<p className="text-shortpoint-text-subtle">
						Configure your site's navigation structure
					</p>
				</div>
				<Button>
					<Plus className="mr-2 h-4 w-4" />
					Add Navigation Item
				</Button>
			</div>

			{/* Navigation Structure */}
			<Card>
				<CardHeader>
					<CardTitle>Navigation Structure</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="space-y-3">
						{navigation.map((item) => renderNavigationItem(item))}
					</div>
				</CardContent>
			</Card>

			{/* Navigation Settings */}
			<Card>
				<CardHeader>
					<CardTitle>Navigation Settings</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
						<div>
							<Label htmlFor="navStyle">Navigation Style</Label>
							<Select defaultValue="horizontal">
								<SelectTrigger>
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="horizontal">Horizontal</SelectItem>
									<SelectItem value="vertical">Vertical</SelectItem>
									<SelectItem value="dropdown">Dropdown</SelectItem>
								</SelectContent>
							</Select>
						</div>
						<div>
							<Label htmlFor="navPosition">Navigation Position</Label>
							<Select defaultValue="top">
								<SelectTrigger>
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="top">Top</SelectItem>
									<SelectItem value="sidebar">Sidebar</SelectItem>
									<SelectItem value="footer">Footer</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
