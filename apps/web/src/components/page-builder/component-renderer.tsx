"use client";

import Image from "next/image";
import type { PageComponent } from "./page-builder";

interface ComponentRendererProps {
	component: PageComponent;
}

export function ComponentRenderer({ component }: ComponentRendererProps) {
	switch (component.type) {
		case "hero":
			return (
				<HeroComponent
					content={component.content}
					settings={component.settings}
				/>
			);
		case "text":
			return (
				<TextComponent
					content={component.content}
					settings={component.settings}
				/>
			);
		case "image":
			return (
				<ImageComponent
					content={component.content}
					settings={component.settings}
				/>
			);
		case "card":
			return (
				<CardComponent
					content={component.content}
					settings={component.settings}
				/>
			);
		case "grid":
			return (
				<GridComponent
					content={component.content}
					settings={component.settings}
				/>
			);
		case "form":
			return (
				<FormComponent
					content={component.content}
					settings={component.settings}
				/>
			);
		default:
			return (
				<div className="text-shortpoint-text-subtle">
					Unknown component type: {component.type}
				</div>
			);
	}
}

function HeroComponent({
	content,
	settings,
}: {
	content: Record<string, unknown>;
	settings: Record<string, unknown>;
}) {
	return (
		<div
			className="relative rounded-lg px-6 py-16"
			style={{
				backgroundColor: settings.backgroundColor,
				color: settings.textColor,
				textAlign: settings.alignment as "left" | "center" | "right",
			}}
		>
			<div className="mx-auto max-w-4xl">
				<h1 className="mb-4 font-bold text-4xl">{content.title}</h1>
				<p className="mb-8 text-xl opacity-90">{content.subtitle}</p>
				<button
					type="button"
					className="rounded-lg bg-white px-6 py-3 font-medium text-gray-900 transition-colors hover:bg-gray-100"
				>
					{content.buttonText}
				</button>
			</div>
		</div>
	);
}

function TextComponent({
	content,
	settings,
}: {
	content: Record<string, unknown>;
	settings: Record<string, unknown>;
}) {
	return (
		<div
			style={{
				fontSize: settings.fontSize,
				textAlign: settings.textAlign as
					| "left"
					| "center"
					| "right"
					| "justify",
				color: settings.color,
			}}
		>
			{content.text}
		</div>
	);
}

function ImageComponent({
	content,
	settings,
}: {
	content: Record<string, unknown>;
	settings: Record<string, unknown>;
}) {
	return (
		<div className="space-y-2">
			<Image
				src={content.src as string}
				alt={(content.alt as string) || ""}
				width={800}
				height={600}
				style={{
					width: settings.width,
					height: settings.height,
					borderRadius: settings.borderRadius,
				}}
				className="w-full"
			/>
			{content.caption && (
				<p className="text-center text-shortpoint-text-subtle text-sm">
					{content.caption}
				</p>
			)}
		</div>
	);
}

function CardComponent({
	content,
	settings,
}: {
	content: Record<string, unknown>;
	settings: Record<string, unknown>;
}) {
	return (
		<div
			className="rounded-lg border p-6"
			style={{
				backgroundColor: settings.backgroundColor,
				borderRadius: settings.borderRadius,
				boxShadow:
					settings.shadow === "medium"
						? "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
						: "none",
			}}
		>
			{content.image && (
				<Image
					src={content.image as string}
					alt=""
					width={400}
					height={128}
					className="mb-4 h-32 w-full rounded object-cover"
				/>
			)}
			<h3 className="mb-2 font-semibold text-lg">{content.title}</h3>
			<p className="mb-4 text-shortpoint-text-subtle">{content.description}</p>
			<button type="button" className="text-shortpoint-primary hover:underline">
				{content.buttonText}
			</button>
		</div>
	);
}

function GridComponent({
	content,
	settings,
}: {
	content: Record<string, unknown>;
	settings: Record<string, unknown>;
}) {
	return (
		<div
			className="grid gap-6"
			style={{
				gridTemplateColumns: `repeat(${content.columns}, 1fr)`,
				gap: settings.gap,
				alignItems: settings.alignment,
			}}
		>
			{content.items.map((item: Record<string, unknown>, index: number) => (
				<div
					key={`grid-item-${index}-${item.title}`}
					className="rounded-lg border p-4"
				>
					<h4 className="mb-2 font-medium">{item.title}</h4>
					<p className="text-shortpoint-text-subtle text-sm">{item.content}</p>
				</div>
			))}
		</div>
	);
}

function FormComponent({
	content,
	settings,
}: {
	content: Record<string, unknown>;
	settings: Record<string, unknown>;
}) {
	return (
		<div
			className="rounded-lg border p-6"
			style={{
				backgroundColor: settings.backgroundColor,
				borderRadius: settings.borderRadius,
			}}
		>
			<h3 className="mb-4 font-semibold text-lg">{content.title}</h3>
			<div className="space-y-4">
				{content.fields.map((field: string, index: number) => (
					<div key={`form-field-${index}-${field}`}>
						<label
							htmlFor={`field-${index}`}
							className="mb-1 block font-medium text-sm capitalize"
						>
							{field}
						</label>
						{field === "message" ? (
							<textarea
								id={`field-${index}`}
								className="w-full rounded-md border p-2"
								rows={4}
								placeholder={`Enter your ${field}...`}
							/>
						) : (
							<input
								id={`field-${index}`}
								type={field === "email" ? "email" : "text"}
								className="w-full rounded-md border p-2"
								placeholder={`Enter your ${field}...`}
							/>
						)}
					</div>
				))}
				<button
					type="button"
					className="w-full rounded-md bg-shortpoint-primary px-4 py-2 text-white transition-colors hover:bg-shortpoint-primary/90"
				>
					{content.submitText}
				</button>
			</div>
		</div>
	);
}
