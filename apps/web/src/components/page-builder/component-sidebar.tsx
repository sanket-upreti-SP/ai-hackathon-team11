"use client";

import { Plus, Search } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { ComponentTemplate } from "./page-builder";

interface ComponentSidebarProps {
	templates: ComponentTemplate[];
	onAddComponent: (template: ComponentTemplate) => void;
}

export function ComponentSidebar({
	templates,
	onAddComponent,
}: ComponentSidebarProps) {
	const [searchTerm, setSearchTerm] = useState("");

	const filteredTemplates = templates.filter(
		(template) =>
			template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
			template.description.toLowerCase().includes(searchTerm.toLowerCase()),
	);

	return (
		<div className="flex h-full flex-col">
			{/* Header */}
			<div className="border-shortpoint-border border-b p-4">
				<h3 className="mb-3 font-semibold text-lg text-shortpoint-text-primary">
					Components
				</h3>
				<div className="relative">
					<Search className="-translate-y-1/2 absolute top-1/2 left-3 h-4 w-4 transform text-shortpoint-text-placeholder" />
					<Input
						placeholder="Search components..."
						value={searchTerm}
						onChange={(e) => setSearchTerm(e.target.value)}
						className="pl-10"
					/>
				</div>
			</div>

			{/* Component List */}
			<div className="flex-1 space-y-3 overflow-y-auto p-4">
				{filteredTemplates.map((template) => (
					<Card
						key={template.type}
						className="group cursor-pointer transition-all hover:border-shortpoint-primary/50 hover:shadow-md"
						onClick={() => onAddComponent(template)}
					>
						<CardContent className="p-4">
							<div className="flex items-start space-x-3">
								<div className="flex-shrink-0 text-2xl">{template.icon}</div>
								<div className="min-w-0 flex-1">
									<div className="mb-1 flex items-center justify-between">
										<h4 className="truncate font-medium text-shortpoint-text-primary">
											{template.name}
										</h4>
										<Button
											size="sm"
											variant="ghost"
											className="opacity-0 transition-opacity group-hover:opacity-100"
											onClick={(e) => {
												e.stopPropagation();
												onAddComponent(template);
											}}
										>
											<Plus className="h-4 w-4" />
										</Button>
									</div>
									<p className="line-clamp-2 text-shortpoint-text-subtle text-sm">
										{template.description}
									</p>
								</div>
							</div>
						</CardContent>
					</Card>
				))}

				{filteredTemplates.length === 0 && (
					<div className="py-8 text-center">
						<div className="text-shortpoint-text-placeholder text-sm">
							No components found
						</div>
					</div>
				)}
			</div>

			{/* Footer */}
			<div className="border-shortpoint-border border-t p-4">
				<div className="text-center text-shortpoint-text-subtle text-xs">
					Click on a component to add it to your page
				</div>
			</div>
		</div>
	);
}
