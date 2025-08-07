"use client";

import { Eye, Palette, RotateCcw, Save } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";

// Mock theme data
const mockTheme = {
	primaryColor: "#3161D1",
	secondaryColor: "#5774A8",
	backgroundColor: "#F5F6FA",
	textColor: "#202224",
	fontFamily: "Inter",
	fontSize: "16px",
	customCSS: "",
};

export default function ThemePage() {
	const [theme, setTheme] = useState(mockTheme);
	const [previewMode, setPreviewMode] = useState(false);

	const handleColorChange = (property: string, value: string) => {
		setTheme((prev) => ({ ...prev, [property]: value }));
	};

	const handleReset = () => {
		setTheme(mockTheme);
	};

	const handleSave = () => {
		// In a real app, this would save to the database
		console.log("Saving theme:", theme);
	};

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="font-bold text-2xl text-shortpoint-text-primary">
						Theme Customization
					</h1>
					<p className="text-shortpoint-text-subtle">
						Customize your site's appearance and branding
					</p>
				</div>
				<div className="flex items-center space-x-2">
					<Button
						variant="outline"
						onClick={() => setPreviewMode(!previewMode)}
					>
						<Eye className="mr-2 h-4 w-4" />
						{previewMode ? "Hide Preview" : "Preview"}
					</Button>
					<Button variant="outline" onClick={handleReset}>
						<RotateCcw className="mr-2 h-4 w-4" />
						Reset
					</Button>
					<Button onClick={handleSave}>
						<Save className="mr-2 h-4 w-4" />
						Save Changes
					</Button>
				</div>
			</div>

			<div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
				{/* Theme Settings */}
				<div className="space-y-6">
					{/* Colors */}
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center">
								<Palette className="mr-2 h-5 w-5" />
								Colors
							</CardTitle>
						</CardHeader>
						<CardContent className="space-y-4">
							<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
								<div>
									<Label htmlFor="primaryColor">Primary Color</Label>
									<div className="mt-1 flex items-center space-x-2">
										<Input
											id="primaryColor"
											type="color"
											value={theme.primaryColor}
											onChange={(e) =>
												handleColorChange("primaryColor", e.target.value)
											}
											className="h-10 w-12 p-1"
										/>
										<Input
											value={theme.primaryColor}
											onChange={(e) =>
												handleColorChange("primaryColor", e.target.value)
											}
											placeholder="#3161D1"
										/>
									</div>
								</div>
								<div>
									<Label htmlFor="secondaryColor">Secondary Color</Label>
									<div className="mt-1 flex items-center space-x-2">
										<Input
											id="secondaryColor"
											type="color"
											value={theme.secondaryColor}
											onChange={(e) =>
												handleColorChange("secondaryColor", e.target.value)
											}
											className="h-10 w-12 p-1"
										/>
										<Input
											value={theme.secondaryColor}
											onChange={(e) =>
												handleColorChange("secondaryColor", e.target.value)
											}
											placeholder="#5774A8"
										/>
									</div>
								</div>
								<div>
									<Label htmlFor="backgroundColor">Background Color</Label>
									<div className="mt-1 flex items-center space-x-2">
										<Input
											id="backgroundColor"
											type="color"
											value={theme.backgroundColor}
											onChange={(e) =>
												handleColorChange("backgroundColor", e.target.value)
											}
											className="h-10 w-12 p-1"
										/>
										<Input
											value={theme.backgroundColor}
											onChange={(e) =>
												handleColorChange("backgroundColor", e.target.value)
											}
											placeholder="#F5F6FA"
										/>
									</div>
								</div>
								<div>
									<Label htmlFor="textColor">Text Color</Label>
									<div className="mt-1 flex items-center space-x-2">
										<Input
											id="textColor"
											type="color"
											value={theme.textColor}
											onChange={(e) =>
												handleColorChange("textColor", e.target.value)
											}
											className="h-10 w-12 p-1"
										/>
										<Input
											value={theme.textColor}
											onChange={(e) =>
												handleColorChange("textColor", e.target.value)
											}
											placeholder="#202224"
										/>
									</div>
								</div>
							</div>
						</CardContent>
					</Card>

					{/* Typography */}
					<Card>
						<CardHeader>
							<CardTitle>Typography</CardTitle>
						</CardHeader>
						<CardContent className="space-y-4">
							<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
								<div>
									<Label htmlFor="fontFamily">Font Family</Label>
									<Select
										value={theme.fontFamily}
										onValueChange={(value) =>
											handleColorChange("fontFamily", value)
										}
									>
										<SelectTrigger>
											<SelectValue />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="Inter">Inter</SelectItem>
											<SelectItem value="Roboto">Roboto</SelectItem>
											<SelectItem value="Open Sans">Open Sans</SelectItem>
											<SelectItem value="Arial">Arial</SelectItem>
										</SelectContent>
									</Select>
								</div>
								<div>
									<Label htmlFor="fontSize">Base Font Size</Label>
									<Select
										value={theme.fontSize}
										onValueChange={(value) =>
											handleColorChange("fontSize", value)
										}
									>
										<SelectTrigger>
											<SelectValue />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="14px">14px</SelectItem>
											<SelectItem value="16px">16px</SelectItem>
											<SelectItem value="18px">18px</SelectItem>
											<SelectItem value="20px">20px</SelectItem>
										</SelectContent>
									</Select>
								</div>
							</div>
						</CardContent>
					</Card>

					{/* Custom CSS */}
					<Card>
						<CardHeader>
							<CardTitle>Custom CSS</CardTitle>
						</CardHeader>
						<CardContent>
							<Label htmlFor="customCSS">Additional CSS styles</Label>
							<Textarea
								id="customCSS"
								placeholder="Enter custom CSS styles..."
								value={theme.customCSS}
								onChange={(e) => handleColorChange("customCSS", e.target.value)}
								rows={6}
								className="mt-2"
							/>
						</CardContent>
					</Card>
				</div>

				{/* Preview */}
				<div className="space-y-6">
					<Card>
						<CardHeader>
							<CardTitle>Live Preview</CardTitle>
						</CardHeader>
						<CardContent>
							<div
								className="rounded-lg border border-shortpoint-border p-6"
								style={{
									backgroundColor: theme.backgroundColor,
									color: theme.textColor,
									fontFamily: theme.fontFamily,
									fontSize: theme.fontSize,
								}}
							>
								<div className="space-y-4">
									<div>
										<h2 style={{ color: theme.primaryColor }}>
											Sample Heading
										</h2>
										<p style={{ color: theme.secondaryColor }}>
											This is a sample paragraph showing how your theme will
											look.
										</p>
									</div>

									<div className="space-y-2">
										<button
											type="button"
											className="rounded px-4 py-2 text-white"
											style={{ backgroundColor: theme.primaryColor }}
										>
											Primary Button
										</button>
										<button
											type="button"
											className="rounded border px-4 py-2"
											style={{
												borderColor: theme.secondaryColor,
												color: theme.secondaryColor,
											}}
										>
											Secondary Button
										</button>
									</div>

									<div
										className="rounded p-4"
										style={{ backgroundColor: `${theme.primaryColor}10` }}
									>
										<p>This is a sample card with a light background.</p>
									</div>
								</div>
							</div>
						</CardContent>
					</Card>

					{/* Color Palette */}
					<Card>
						<CardHeader>
							<CardTitle>Color Palette</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="grid grid-cols-2 gap-4">
								<div>
									<div className="mb-2 font-medium text-sm">Primary</div>
									<div className="flex items-center space-x-2">
										<div
											className="h-8 w-8 rounded border"
											style={{ backgroundColor: theme.primaryColor }}
										/>
										<span className="text-sm">{theme.primaryColor}</span>
									</div>
								</div>
								<div>
									<div className="mb-2 font-medium text-sm">Secondary</div>
									<div className="flex items-center space-x-2">
										<div
											className="h-8 w-8 rounded border"
											style={{ backgroundColor: theme.secondaryColor }}
										/>
										<span className="text-sm">{theme.secondaryColor}</span>
									</div>
								</div>
								<div>
									<div className="mb-2 font-medium text-sm">Background</div>
									<div className="flex items-center space-x-2">
										<div
											className="h-8 w-8 rounded border"
											style={{ backgroundColor: theme.backgroundColor }}
										/>
										<span className="text-sm">{theme.backgroundColor}</span>
									</div>
								</div>
								<div>
									<div className="mb-2 font-medium text-sm">Text</div>
									<div className="flex items-center space-x-2">
										<div
											className="h-8 w-8 rounded border"
											style={{ backgroundColor: theme.textColor }}
										/>
										<span className="text-sm">{theme.textColor}</span>
									</div>
								</div>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}
