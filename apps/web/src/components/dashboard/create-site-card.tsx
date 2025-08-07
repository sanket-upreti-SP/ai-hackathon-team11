"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface CreateSiteCardProps {
	onClick: () => void;
}

export function CreateSiteCard({ onClick }: CreateSiteCardProps) {
	return (
		<Card className="group cursor-pointer border-2 border-shortpoint-border border-dashed transition-all duration-200 hover:border-shortpoint-primary hover:shadow-lg">
			<CardContent className="flex min-h-[280px] flex-col items-center justify-center p-8 text-center">
				<Button
					onClick={onClick}
					variant="ghost"
					className="flex h-full w-full flex-col items-center justify-center space-y-4 hover:bg-shortpoint-light/50"
				>
					<div className="flex h-12 w-12 items-center justify-center rounded-full bg-shortpoint-light transition-colors group-hover:bg-shortpoint-primary group-hover:text-white">
						<Plus className="h-6 w-6 text-shortpoint-primary group-hover:text-white" />
					</div>

					<div>
						<h3 className="mb-2 font-semibold text-lg text-shortpoint-text-primary">
							Create New Site
						</h3>
						<p className="text-shortpoint-text-subtle text-sm">
							Add a new departmental site to your tenant
						</p>
					</div>
				</Button>
			</CardContent>
		</Card>
	);
}
