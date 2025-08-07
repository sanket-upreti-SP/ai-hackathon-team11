"use client";

import { Globe } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function TenantConfigPage() {
	const [domainUrl, setDomainUrl] = useState("");

	const handleSave = () => {
		// TODO: Implement save functionality
		console.log("Saving domain URL:", domainUrl);
	};

	return (
		<div className="space-y-6">
			{/* Header with Save Button */}
			<div className="flex items-center justify-between">
				<h1 className="font-semibold text-2xl text-shortpoint-text-primary">
					Tenant Settings
				</h1>
				<Button
					onClick={handleSave}
					className="bg-shortpoint-primary font-semibold text-white hover:bg-shortpoint-primary/90 focus:ring-2 focus:ring-shortpoint-primary"
				>
					Save
				</Button>
			</div>

			{/* Domain Configuration Card */}
			<Card className="rounded-xl border border-shortpoint-border-light bg-white shadow-sm">
				<CardContent className="space-y-4 p-6 py-2">
					<div className="space-y-2">
						<Label
							htmlFor="domain-url"
							className="font-medium text-shortpoint-text-primary"
						>
							Domain URL
						</Label>
						<Input
							id="domain-url"
							value={domainUrl}
							onChange={(e) => setDomainUrl(e.target.value)}
							placeholder="m365X501263.sharepoint.com"
							className="w-full focus:ring-2 focus:ring-shortpoint-primary"
						/>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
