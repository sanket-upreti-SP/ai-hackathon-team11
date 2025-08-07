"use client";

import {
	DndContext,
	type DragEndEvent,
	DragOverlay,
	type DragStartEvent,
	PointerSensor,
	useSensor,
	useSensors,
} from "@dnd-kit/core";
import {
	arrayMove,
	SortableContext,
	verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Eye, GripVertical, Save } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "../ui/card";
import { ComponentEditor } from "./component-editor";
import { ComponentSidebar } from "./component-sidebar";
import { PageCanvas } from "./page-canvas";

export interface PageComponent {
	id: string;
	type: string;
	content: Record<string, unknown>;
	settings: Record<string, unknown>;
	order: number;
}

export interface ComponentTemplate {
	type: string;
	name: string;
	icon: string;
	description: string;
	defaultContent: Record<string, unknown>;
	defaultSettings: Record<string, unknown>;
}

const componentTemplates: ComponentTemplate[] = [
	{
		type: "hero",
		name: "Hero Section",
		icon: "🎯",
		description: "Large banner section with title and call-to-action",
		defaultContent: {
			title: "Welcome to Our Site",
			subtitle: "Discover amazing content and features",
			buttonText: "Get Started",
			buttonLink: "#",
		},
		defaultSettings: {
			backgroundColor: "#3161D1",
			textColor: "#ffffff",
			alignment: "center",
		},
	},
	{
		type: "text",
		name: "Text Block",
		icon: "📝",
		description: "Rich text content with formatting options",
		defaultContent: {
			text: "Enter your content here...",
		},
		defaultSettings: {
			fontSize: "16px",
			textAlign: "left",
			color: "#202224",
		},
	},
	{
		type: "image",
		name: "Image",
		icon: "🖼️",
		description: "Display images with caption and styling",
		defaultContent: {
			src: "/placeholder-image.jpg",
			alt: "Image description",
			caption: "Image caption",
		},
		defaultSettings: {
			width: "100%",
			height: "auto",
			borderRadius: "8px",
		},
	},
	{
		type: "card",
		name: "Card",
		icon: "🃏",
		description: "Content card with title, description, and image",
		defaultContent: {
			title: "Card Title",
			description: "Card description goes here",
			image: "/placeholder-image.jpg",
			buttonText: "Learn More",
		},
		defaultSettings: {
			backgroundColor: "#ffffff",
			borderRadius: "12px",
			shadow: "medium",
		},
	},
	{
		type: "grid",
		name: "Grid Layout",
		icon: "📊",
		description: "Multi-column grid for organizing content",
		defaultContent: {
			columns: 3,
			items: [
				{ title: "Item 1", content: "Content 1" },
				{ title: "Item 2", content: "Content 2" },
				{ title: "Item 3", content: "Content 3" },
			],
		},
		defaultSettings: {
			gap: "24px",
			alignment: "start",
		},
	},
	{
		type: "form",
		name: "Contact Form",
		icon: "📋",
		description: "Contact form with customizable fields",
		defaultContent: {
			title: "Contact Us",
			fields: ["name", "email", "message"],
			submitText: "Send Message",
		},
		defaultSettings: {
			backgroundColor: "#f5f6fa",
			borderRadius: "8px",
		},
	},
];

export function PageBuilder() {
	const [components, setComponents] = useState<PageComponent[]>([]);
	const [activeComponent, setActiveComponent] = useState<PageComponent | null>(
		null,
	);
	const [_isDragging, setIsDragging] = useState(false);
	const [dragOverlay, setDragOverlay] = useState<PageComponent | null>(null);
	const [isPreviewMode, setIsPreviewMode] = useState(false);

	const sensors = useSensors(
		useSensor(PointerSensor, {
			activationConstraint: {
				distance: 8,
			},
		}),
	);

	const handleDragStart = (event: DragStartEvent) => {
		const { active } = event;
		const draggedComponent = components.find((comp) => comp.id === active.id);

		if (draggedComponent) {
			setDragOverlay(draggedComponent);
			setIsDragging(true);
		}
	};

	const handleDragEnd = (event: DragEndEvent) => {
		const { active, over } = event;

		setIsDragging(false);
		setDragOverlay(null);

		if (over && active.id !== over.id) {
			const oldIndex = components.findIndex((comp) => comp.id === active.id);
			const newIndex = components.findIndex((comp) => comp.id === over.id);

			setComponents((prev) => arrayMove(prev, oldIndex, newIndex));
		}
	};

	const addComponent = (template: ComponentTemplate) => {
		const newComponent: PageComponent = {
			id: `component-${Date.now()}`,
			type: template.type,
			content: { ...template.defaultContent },
			settings: { ...template.defaultSettings },
			order: components.length,
		};

		setComponents((prev) => [...prev, newComponent]);
		setActiveComponent(newComponent);
	};

	const updateComponent = (id: string, updates: Partial<PageComponent>) => {
		setComponents((prev) =>
			prev.map((comp) => (comp.id === id ? { ...comp, ...updates } : comp)),
		);

		if (activeComponent?.id === id) {
			setActiveComponent((prev) => (prev ? { ...prev, ...updates } : null));
		}
	};

	const deleteComponent = (id: string) => {
		setComponents((prev) => prev.filter((comp) => comp.id !== id));
		if (activeComponent?.id === id) {
			setActiveComponent(null);
		}
	};

	const duplicateComponent = (id: string) => {
		const component = components.find((comp) => comp.id === id);
		if (component) {
			const newComponent: PageComponent = {
				...component,
				id: `component-${Date.now()}`,
				order: components.length,
			};
			setComponents((prev) => [...prev, newComponent]);
		}
	};

	return (
		<div className="flex h-full bg-shortpoint-background">
			{/* Component Sidebar */}
			<div className="w-80 overflow-y-auto border-shortpoint-border border-r bg-white">
				<ComponentSidebar
					templates={componentTemplates}
					onAddComponent={addComponent}
				/>
			</div>

			{/* Main Canvas Area */}
			<div className="flex flex-1 flex-col">
				{/* Canvas Header */}
				<div className="flex h-16 items-center justify-between border-shortpoint-border border-b bg-white px-6">
					<div className="flex items-center space-x-4">
						<h2 className="font-semibold text-lg text-shortpoint-text-primary">
							Page Builder
						</h2>
						<Badge variant="secondary">{components.length} components</Badge>
					</div>

					<div className="flex items-center space-x-2">
						<Button
							variant="outline"
							size="sm"
							onClick={() => setIsPreviewMode(!isPreviewMode)}
						>
							<Eye className="mr-2 h-4 w-4" />
							{isPreviewMode ? "Edit Mode" : "Preview"}
						</Button>
						<Button size="sm">
							<Save className="mr-2 h-4 w-4" />
							Save Page
						</Button>
					</div>
				</div>

				{/* Canvas Content */}
				<div className="flex flex-1 overflow-hidden">
					{/* Page Canvas */}
					<div className="flex-1 overflow-y-auto p-6">
						<DndContext
							sensors={sensors}
							onDragStart={handleDragStart}
							onDragEnd={handleDragEnd}
						>
							<SortableContext
								items={components.map((comp) => comp.id)}
								strategy={verticalListSortingStrategy}
							>
								<PageCanvas
									components={components}
									activeComponent={activeComponent}
									onSelectComponent={setActiveComponent}
									onUpdateComponent={updateComponent}
									onDeleteComponent={deleteComponent}
									onDuplicateComponent={duplicateComponent}
									isPreviewMode={isPreviewMode}
								/>
							</SortableContext>

							<DragOverlay>
								{dragOverlay && (
									<div className="opacity-50">
										<ComponentPreview component={dragOverlay} />
									</div>
								)}
							</DragOverlay>
						</DndContext>
					</div>

					{/* Component Editor Sidebar */}
					{activeComponent && !isPreviewMode && (
						<div className="w-80 overflow-y-auto border-shortpoint-border border-l bg-white">
							<ComponentEditor
								component={activeComponent}
								onUpdate={updateComponent}
								onDelete={deleteComponent}
								onDuplicate={duplicateComponent}
							/>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}

// Component Preview for drag overlay
function ComponentPreview({ component }: { component: PageComponent }) {
	return (
		<Card className="w-full">
			<CardContent className="p-4">
				<div className="flex items-center space-x-2">
					<GripVertical className="h-4 w-4 text-shortpoint-text-placeholder" />
					<span className="font-medium text-sm">
						{componentTemplates.find((t) => t.type === component.type)?.name}
					</span>
				</div>
			</CardContent>
		</Card>
	);
}
