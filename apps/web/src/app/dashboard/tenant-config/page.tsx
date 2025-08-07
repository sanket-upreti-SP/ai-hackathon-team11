"use client";

import { Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTenantStore } from "@/stores/tenant-store";

export default function TenantConfigPage() {
	const { currentTenant } = useTenantStore();

	if (!currentTenant) {
		return (
			<div className="flex h-full items-center justify-center">
				<div className="text-center">
					<div className="mb-2 text-lg text-shortpoint-text-subtle">
						Loading tenant configuration...
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="h-full space-y-6">
			{/* Page Header */}
			<div className="mb-8">
				<h1 className="mb-2 font-semibold text-2xl text-shortpoint-text-primary">
					Tenant Configuration
				</h1>
				<p className="text-shortpoint-text-subtle">
					Manage your organization's settings and preferences
				</p>
			</div>

			{/* Configuration Cards Grid */}
			<div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
				{/* Company Information */}
				<Card className="border-shortpoint-border-light">
					<CardHeader>
						<CardTitle className="flex items-center space-x-2">
							<Building2 className="h-5 w-5 text-shortpoint-primary" />
							<span>Company Information</span>
						</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="grid grid-cols-1 gap-4">
							<div>
								<Label htmlFor="company-name">Company Name</Label>
								<Input
									id="company-name"
									defaultValue={currentTenant.name}
									className="mt-1"
								/>
							</div>
							<div>
								<Label htmlFor="company-slug">Company Slug</Label>
								<Input
									id="company-slug"
									defaultValue={currentTenant.slug}
									className="mt-1"
								/>
							</div>
							<div>
								<Label htmlFor="industry">Industry</Label>
								<Input
									id="industry"
									defaultValue={currentTenant.industry}
									className="mt-1"
								/>
							</div>
							<div>
								<Label htmlFor="website">Website</Label>
								<Input
									id="website"
									defaultValue={currentTenant.website || ""}
									placeholder="https://company.com"
									className="mt-1"
								/>
							</div>
						</div>
						<Button className="w-full bg-shortpoint-primary hover:bg-shortpoint-primary/90">
							Save Company Information
						</Button>
					</CardContent>
				</Card>

				{/* Organization Stats */}
				<Card className="border-shortpoint-border-light">
					<CardHeader>
						<CardTitle className="flex items-center space-x-2">
							<span>Organization Overview</span>
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="space-y-4">
							<div className="flex items-center justify-between border-gray-100 border-b py-2">
								<span className="text-shortpoint-text-subtle text-sm">
									Created
								</span>
								<span className="font-medium text-sm">
									{new Date(currentTenant.createdAt).toLocaleDateString()}
								</span>
							</div>
							<div className="flex items-center justify-between border-gray-100 border-b py-2">
								<span className="text-shortpoint-text-subtle text-sm">
									Last Updated
								</span>
								<span className="font-medium text-sm">
									{new Date(currentTenant.updatedAt).toLocaleDateString()}
								</span>
							</div>
							<div className="flex items-center justify-between border-gray-100 border-b py-2">
								<span className="text-shortpoint-text-subtle text-sm">
									Tenant ID
								</span>
								<span className="font-medium font-mono text-shortpoint-text-placeholder text-sm">
									{currentTenant.id}
								</span>
							</div>
							<div className="flex items-center justify-between py-2">
								<span className="text-shortpoint-text-subtle text-sm">
									Status
								</span>
								<span className="inline-flex items-center rounded-full bg-green-100 px-2 py-1 font-medium text-green-800 text-xs">
									<div className="mr-1.5 h-1.5 w-1.5 rounded-full bg-green-500" />
									Active
								</span>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Security Settings */}
				<Card className="border-shortpoint-border-light">
					<CardHeader>
						<CardTitle>Security Settings</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="space-y-3">
							<div className="flex items-center justify-between">
								<div>
									<div className="font-medium text-sm">
										Two-Factor Authentication
									</div>
									<div className="text-shortpoint-text-subtle text-xs">
										Require 2FA for all admin users
									</div>
								</div>
								<Button variant="outline" size="sm">
									Configure
								</Button>
							</div>
							<div className="flex items-center justify-between">
								<div>
									<div className="font-medium text-sm">SSO Integration</div>
									<div className="text-shortpoint-text-subtle text-xs">
										Connect with your identity provider
									</div>
								</div>
								<Button variant="outline" size="sm">
									Setup
								</Button>
							</div>
							<div className="flex items-center justify-between">
								<div>
									<div className="font-medium text-sm">Session Management</div>
									<div className="text-shortpoint-text-subtle text-xs">
										Configure session timeouts
									</div>
								</div>
								<Button variant="outline" size="sm">
									Manage
								</Button>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Branding Settings */}
				<Card className="border-shortpoint-border-light">
					<CardHeader>
						<CardTitle>Branding & Appearance</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="space-y-3">
							<div className="flex items-center justify-between">
								<div>
									<div className="font-medium text-sm">Custom Logo</div>
									<div className="text-shortpoint-text-subtle text-xs">
										Upload your company logo
									</div>
								</div>
								<Button variant="outline" size="sm">
									Upload
								</Button>
							</div>
							<div className="flex items-center justify-between">
								<div>
									<div className="font-medium text-sm">Color Theme</div>
									<div className="text-shortpoint-text-subtle text-xs">
										Customize brand colors
									</div>
								</div>
								<Button variant="outline" size="sm">
									Customize
								</Button>
							</div>
							<div className="flex items-center justify-between">
								<div>
									<div className="font-medium text-sm">Custom Domain</div>
									<div className="text-shortpoint-text-subtle text-xs">
										Use your own domain
									</div>
								</div>
								<Button variant="outline" size="sm">
									Configure
								</Button>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
