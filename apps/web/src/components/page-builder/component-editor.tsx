"use client";

import { Copy, Settings, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { PageComponent } from "./page-builder";

interface ComponentEditorProps {
	component: PageComponent;
	onUpdate: (id: string, updates: Partial<PageComponent>) => void;
	onDelete: (id: string) => void;
	onDuplicate: (id: string) => void;
}

export function ComponentEditor({
	component,
	onUpdate,
	onDelete,
	onDuplicate,
}: ComponentEditorProps) {
	const [activeTab, setActiveTab] = useState<"content" | "settings">("content");

	const updateContent = (field: string, value: unknown) => {
		onUpdate(component.id, {
			content: { ...component.content, [field]: value },
		});
	};

	const updateSettings = (field: string, value: unknown) => {
		onUpdate(component.id, {
			settings: { ...component.settings, [field]: value },
		});
	};

	const renderContentEditor = () => {
		switch (component.type) {
			case "hero":
				return (
					<div className="space-y-4">
						<div>
							<Label htmlFor="title">Title</Label>
							<Input
								id="title"
								value={component.content.title}
								onChange={(e) => updateContent("title", e.target.value)}
							/>
						</div>
						<div>
							<Label htmlFor="subtitle">Subtitle</Label>
							<Textarea
								id="subtitle"
								value={component.content.subtitle}
								onChange={(e) => updateContent("subtitle", e.target.value)}
								rows={2}
							/>
						</div>
						<div>
							<Label htmlFor="buttonText">Button Text</Label>
							<Input
								id="buttonText"
								value={component.content.buttonText}
								onChange={(e) => updateContent("buttonText", e.target.value)}
							/>
						</div>
						<div>
							<Label htmlFor="buttonLink">Button Link</Label>
							<Input
								id="buttonLink"
								value={component.content.buttonLink}
								onChange={(e) => updateContent("buttonLink", e.target.value)}
							/>
						</div>
					</div>
				);

			case "text":
				return (
					<div>
						<Label htmlFor="text">Text Content</Label>
						<Textarea
							id="text"
							value={component.content.text}
							onChange={(e) => updateContent("text", e.target.value)}
							rows={6}
						/>
					</div>
				);

			case "image":
				return (
					<div className="space-y-4">
						<div>
							<Label htmlFor="src">Image URL</Label>
							<Input
								id="src"
								value={component.content.src}
								onChange={(e) => updateContent("src", e.target.value)}
							/>
						</div>
						<div>
							<Label htmlFor="alt">Alt Text</Label>
							<Input
								id="alt"
								value={component.content.alt}
								onChange={(e) => updateContent("alt", e.target.value)}
							/>
						</div>
						<div>
							<Label htmlFor="caption">Caption</Label>
							<Input
								id="caption"
								value={component.content.caption}
								onChange={(e) => updateContent("caption", e.target.value)}
							/>
						</div>
					</div>
				);

			case "card":
				return (
					<div className="space-y-4">
						<div>
							<Label htmlFor="cardTitle">Title</Label>
							<Input
								id="cardTitle"
								value={component.content.title}
								onChange={(e) => updateContent("title", e.target.value)}
							/>
						</div>
						<div>
							<Label htmlFor="cardDescription">Description</Label>
							<Textarea
								id="cardDescription"
								value={component.content.description}
								onChange={(e) => updateContent("description", e.target.value)}
								rows={3}
							/>
						</div>
						<div>
							<Label htmlFor="cardImage">Image URL</Label>
							<Input
								id="cardImage"
								value={component.content.image}
								onChange={(e) => updateContent("image", e.target.value)}
							/>
						</div>
						<div>
							<Label htmlFor="cardButtonText">Button Text</Label>
							<Input
								id="cardButtonText"
								value={component.content.buttonText}
								onChange={(e) => updateContent("buttonText", e.target.value)}
							/>
						</div>
					</div>
				);

			case "grid":
				return (
					<div className="space-y-4">
						<div>
							<Label htmlFor="columns">Number of Columns</Label>
							<Select
								value={component.content.columns.toString()}
								onValueChange={(value) =>
									updateContent("columns", Number.parseInt(value))
								}
							>
								<SelectTrigger>
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="1">1 Column</SelectItem>
									<SelectItem value="2">2 Columns</SelectItem>
									<SelectItem value="3">3 Columns</SelectItem>
									<SelectItem value="4">4 Columns</SelectItem>
								</SelectContent>
							</Select>
						</div>
						<div>
							<Label>Grid Items</Label>
							<div className="space-y-2">
								{component.content.items.map(
									(item: Record<string, unknown>, index: number) => (
										<div
											key={`${component.id}-item-${index}`}
											className="rounded border p-2"
										>
											<Input
												placeholder="Item title"
												value={item.title}
												onChange={(e) => {
													const newItems = [...component.content.items];
													newItems[index] = { ...item, title: e.target.value };
													updateContent("items", newItems);
												}}
												className="mb-2"
											/>
											<Textarea
												placeholder="Item content"
												value={item.content}
												onChange={(e) => {
													const newItems = [...component.content.items];
													newItems[index] = {
														...item,
														content: e.target.value,
													};
													updateContent("items", newItems);
												}}
												rows={2}
											/>
										</div>
									),
								)}
							</div>
						</div>
					</div>
				);

			case "form":
				return (
					<div className="space-y-4">
						<div>
							<Label htmlFor="formTitle">Form Title</Label>
							<Input
								id="formTitle"
								value={component.content.title}
								onChange={(e) => updateContent("title", e.target.value)}
							/>
						</div>
						<div>
							<Label htmlFor="submitText">Submit Button Text</Label>
							<Input
								id="submitText"
								value={component.content.submitText}
								onChange={(e) => updateContent("submitText", e.target.value)}
							/>
						</div>
					</div>
				);

			default:
				return <div>No content editor available for this component type.</div>;
		}
	};

	const renderSettingsEditor = () => {
		switch (component.type) {
			case "hero":
				return (
					<div className="space-y-4">
						<div>
							<Label htmlFor="bgColor">Background Color</Label>
							<Input
								id="bgColor"
								type="color"
								value={component.settings.backgroundColor}
								onChange={(e) =>
									updateSettings("backgroundColor", e.target.value)
								}
							/>
						</div>
						<div>
							<Label htmlFor="textColor">Text Color</Label>
							<Input
								id="textColor"
								type="color"
								value={component.settings.textColor}
								onChange={(e) => updateSettings("textColor", e.target.value)}
							/>
						</div>
						<div>
							<Label htmlFor="alignment">Alignment</Label>
							<Select
								value={component.settings.alignment}
								onValueChange={(value) => updateSettings("alignment", value)}
							>
								<SelectTrigger>
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="left">Left</SelectItem>
									<SelectItem value="center">Center</SelectItem>
									<SelectItem value="right">Right</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</div>
				);

			case "text":
				return (
					<div className="space-y-4">
						<div>
							<Label htmlFor="fontSize">Font Size</Label>
							<Select
								value={component.settings.fontSize}
								onValueChange={(value) => updateSettings("fontSize", value)}
							>
								<SelectTrigger>
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="14px">Small (14px)</SelectItem>
									<SelectItem value="16px">Medium (16px)</SelectItem>
									<SelectItem value="18px">Large (18px)</SelectItem>
									<SelectItem value="20px">Extra Large (20px)</SelectItem>
								</SelectContent>
							</Select>
						</div>
						<div>
							<Label htmlFor="textAlign">Text Alignment</Label>
							<Select
								value={component.settings.textAlign}
								onValueChange={(value) => updateSettings("textAlign", value)}
							>
								<SelectTrigger>
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="left">Left</SelectItem>
									<SelectItem value="center">Center</SelectItem>
									<SelectItem value="right">Right</SelectItem>
									<SelectItem value="justify">Justify</SelectItem>
								</SelectContent>
							</Select>
						</div>
						<div>
							<Label htmlFor="textColor">Text Color</Label>
							<Input
								id="textColor"
								type="color"
								value={component.settings.color}
								onChange={(e) => updateSettings("color", e.target.value)}
							/>
						</div>
					</div>
				);

			default:
				return <div>No settings editor available for this component type.</div>;
		}
	};

	return (
		<div className="flex h-full flex-col">
			{/* Header */}
			<div className="border-shortpoint-border border-b p-4">
				<div className="mb-3 flex items-center justify-between">
					<h3 className="font-semibold text-lg text-shortpoint-text-primary">
						Component Editor
					</h3>
					<div className="flex items-center space-x-1">
						<Button
							size="sm"
							variant="ghost"
							onClick={() => onDuplicate(component.id)}
						>
							<Copy className="h-4 w-4" />
						</Button>
						<Button
							size="sm"
							variant="ghost"
							onClick={() => onDelete(component.id)}
						>
							<Trash2 className="h-4 w-4" />
						</Button>
					</div>
				</div>

				{/* Tabs */}
				<div className="flex space-x-4">
					<button
						type="button"
						onClick={() => setActiveTab("content")}
						className={`rounded-md px-3 py-2 font-medium text-sm transition-colors ${
							activeTab === "content"
								? "bg-shortpoint-primary text-white"
								: "text-shortpoint-text-subtle hover:text-shortpoint-text-primary"
						}`}
					>
						Content
					</button>
					<button
						type="button"
						onClick={() => setActiveTab("settings")}
						className={`rounded-md px-3 py-2 font-medium text-sm transition-colors ${
							activeTab === "settings"
								? "bg-shortpoint-primary text-white"
								: "text-shortpoint-text-subtle hover:text-shortpoint-text-primary"
						}`}
					>
						<Settings className="mr-1 h-4 w-4" />
						Settings
					</button>
				</div>
			</div>

			{/* Content */}
			<div className="flex-1 overflow-y-auto p-4">
				{activeTab === "content"
					? renderContentEditor()
					: renderSettingsEditor()}
			</div>
		</div>
	);
}
