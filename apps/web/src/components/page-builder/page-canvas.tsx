"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Copy, GripVertical, Settings, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ComponentRenderer } from "./component-renderer";
import type { PageComponent } from "./page-builder";

interface PageCanvasProps {
	components: PageComponent[];
	activeComponent: PageComponent | null;
	onSelectComponent: (component: PageComponent) => void;
	onUpdateComponent: (id: string, updates: Partial<PageComponent>) => void;
	onDeleteComponent: (id: string) => void;
	onDuplicateComponent: (id: string) => void;
	isPreviewMode: boolean;
}

export function PageCanvas({
	components,
	activeComponent,
	onSelectComponent,
	onUpdateComponent,
	onDeleteComponent,
	onDuplicateComponent,
	isPreviewMode,
}: PageCanvasProps) {
	if (components.length === 0) {
		return (
			<div className="flex h-full items-center justify-center">
				<div className="text-center">
					<div className="mb-4 text-6xl">📄</div>
					<h3 className="mb-2 font-medium text-lg text-shortpoint-text-primary">
						Start Building Your Page
					</h3>
					<p className="mb-4 text-shortpoint-text-subtle">
						Drag components from the sidebar to create your page
					</p>
					<div className="text-shortpoint-text-placeholder text-sm">
						Your page will appear here as you add components
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="mx-auto w-full max-w-4xl space-y-4">
			{components.map((component) => (
				<SortableComponent
					key={component.id}
					component={component}
					isActive={activeComponent?.id === component.id}
					isPreviewMode={isPreviewMode}
					onSelect={() => onSelectComponent(component)}
					onUpdate={onUpdateComponent}
					onDelete={onDeleteComponent}
					onDuplicate={onDuplicateComponent}
				/>
			))}
		</div>
	);
}

interface SortableComponentProps {
	component: PageComponent;
	isActive: boolean;
	isPreviewMode: boolean;
	onSelect: () => void;
	onUpdate: (id: string, updates: Partial<PageComponent>) => void;
	onDelete: (id: string) => void;
	onDuplicate: (id: string) => void;
}

function SortableComponent({
	component,
	isActive,
	isPreviewMode,
	onSelect,
	onUpdate: _onUpdate,
	onDelete,
	onDuplicate,
}: SortableComponentProps) {
	const {
		attributes,
		listeners,
		setNodeRef,
		transform,
		transition,
		isDragging,
	} = useSortable({ id: component.id });

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
	};

	if (isPreviewMode) {
		return (
			<div ref={setNodeRef} style={style}>
				<ComponentRenderer component={component} />
			</div>
		);
	}

	return (
		<div
			ref={setNodeRef}
			style={style}
			className={`group relative ${isDragging ? "opacity-50" : ""}`}
		>
			<Card
				className={`cursor-pointer transition-all ${
					isActive
						? "border-shortpoint-primary ring-2 ring-shortpoint-primary"
						: "hover:border-shortpoint-primary/50"
				}`}
				onClick={onSelect}
			>
				<CardContent className="p-0">
					{/* Component Header */}
					<div className="flex items-center justify-between border-shortpoint-border border-b bg-shortpoint-light/20 p-3">
						<div className="flex items-center space-x-2">
							<button
								{...attributes}
								{...listeners}
								className="cursor-grab rounded p-1 hover:bg-shortpoint-light active:cursor-grabbing"
							>
								<GripVertical className="h-4 w-4 text-shortpoint-text-placeholder" />
							</button>
							<span className="font-medium text-shortpoint-text-primary text-sm">
								{getComponentTypeName(component.type)}
							</span>
							<Badge variant="outline" className="text-xs">
								{component.type}
							</Badge>
						</div>

						<div className="flex items-center space-x-1 opacity-0 transition-opacity group-hover:opacity-100">
							<Button
								size="sm"
								variant="ghost"
								onClick={(e) => {
									e.stopPropagation();
									onDuplicate(component.id);
								}}
							>
								<Copy className="h-3 w-3" />
							</Button>
							<Button
								size="sm"
								variant="ghost"
								onClick={(e) => {
									e.stopPropagation();
									onSelect();
								}}
							>
								<Settings className="h-3 w-3" />
							</Button>
							<Button
								size="sm"
								variant="ghost"
								onClick={(e) => {
									e.stopPropagation();
									onDelete(component.id);
								}}
							>
								<Trash2 className="h-3 w-3" />
							</Button>
						</div>
					</div>

					{/* Component Content */}
					<div className="p-4">
						<ComponentRenderer component={component} />
					</div>
				</CardContent>
			</Card>
		</div>
	);
}

function getComponentTypeName(type: string): string {
	const typeNames: Record<string, string> = {
		hero: "Hero Section",
		text: "Text Block",
		image: "Image",
		card: "Card",
		grid: "Grid Layout",
		form: "Contact Form",
	};

	return typeNames[type] || type;
}
