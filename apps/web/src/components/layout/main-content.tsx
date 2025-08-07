"use client";

import type React from "react";

interface MainContentProps {
	children: React.ReactNode;
}

export function MainContent({ children }: MainContentProps) {
	return (
		<main className="flex-1 overflow-auto bg-shortpoint-background">
			<div className="h-full p-8">{children}</div>
		</main>
	);
}
