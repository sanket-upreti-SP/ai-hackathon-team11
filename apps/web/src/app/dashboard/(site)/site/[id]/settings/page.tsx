"use client";

import { Globe, Save, Search, Settings, Shield, Trash2 } from "lucide-react";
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

// Mock site settings
const mockSettings = {
	general: {
		siteName: "Company Intranet",
		siteDescription: "Internal communication and collaboration platform",
		siteUrl: "https://intranet.company.com",
		timezone: "UTC-5",
		language: "en",
	},
	seo: {
		metaTitle: "Company Intranet - Internal Communication Platform",
		metaDescription: "Access company resources, news, and collaboration tools",
		metaKeywords: "intranet, company, communication, collaboration",
		robotsTxt: "User-agent: *\nAllow: /",
	},
	security: {
		requireAuth: true,
		allowGuestAccess: false,
		sessionTimeout: 30,
		enableAuditLog: true,
	},
	integrations: {
		googleAnalytics: "",
		slackWebhook: "",
		emailNotifications: true,
	},
};

export default function SettingsPage() {
	const [settings, setSettings] = useState(mockSettings);
	const [activeTab, setActiveTab] = useState("general");

	const handleSettingChange = (
		section: string,
		field: string,
		value: unknown,
	) => {
		setSettings((prev) => ({
			...prev,
			[section]: {
				...prev[section as keyof typeof prev],
				[field]: value,
			},
		}));
	};

	const handleSave = () => {
		// In a real app, this would save to the database
		console.log("Saving settings:", settings);
	};

	const tabs = [
		{ id: "general", label: "General", icon: Settings },
		{ id: "seo", label: "SEO", icon: Search },
		{ id: "security", label: "Security", icon: Shield },
		{ id: "integrations", label: "Integrations", icon: Globe },
	];

	const renderGeneralSettings = () => (
		<div className="space-y-6">
			<Card>
				<CardHeader>
					<CardTitle>Site Information</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div>
						<Label htmlFor="siteName">Site Name</Label>
						<Input
							id="siteName"
							value={settings.general.siteName}
							onChange={(e) =>
								handleSettingChange("general", "siteName", e.target.value)
							}
							placeholder="Enter site name"
						/>
					</div>
					<div>
						<Label htmlFor="siteDescription">Site Description</Label>
						<Textarea
							id="siteDescription"
							value={settings.general.siteDescription}
							onChange={(e) =>
								handleSettingChange(
									"general",
									"siteDescription",
									e.target.value,
								)
							}
							placeholder="Enter site description"
							rows={3}
						/>
					</div>
					<div>
						<Label htmlFor="siteUrl">Site URL</Label>
						<Input
							id="siteUrl"
							value={settings.general.siteUrl}
							onChange={(e) =>
								handleSettingChange("general", "siteUrl", e.target.value)
							}
							placeholder="https://your-site.com"
						/>
					</div>
					<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
						<div>
							<Label htmlFor="timezone">Timezone</Label>
							<Select
								value={settings.general.timezone}
								onValueChange={(value) =>
									handleSettingChange("general", "timezone", value)
								}
							>
								<SelectTrigger>
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="UTC-8">Pacific Time (UTC-8)</SelectItem>
									<SelectItem value="UTC-7">Mountain Time (UTC-7)</SelectItem>
									<SelectItem value="UTC-6">Central Time (UTC-6)</SelectItem>
									<SelectItem value="UTC-5">Eastern Time (UTC-5)</SelectItem>
									<SelectItem value="UTC+0">UTC</SelectItem>
									<SelectItem value="UTC+1">
										Central European Time (UTC+1)
									</SelectItem>
								</SelectContent>
							</Select>
						</div>
						<div>
							<Label htmlFor="language">Language</Label>
							<Select
								value={settings.general.language}
								onValueChange={(value) =>
									handleSettingChange("general", "language", value)
								}
							>
								<SelectTrigger>
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="en">English</SelectItem>
									<SelectItem value="es">Spanish</SelectItem>
									<SelectItem value="fr">French</SelectItem>
									<SelectItem value="de">German</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</div>
				</CardContent>
			</Card>
		</div>
	);

	const renderSEOSettings = () => (
		<div className="space-y-6">
			<Card>
				<CardHeader>
					<CardTitle>SEO Settings</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div>
						<Label htmlFor="metaTitle">Meta Title</Label>
						<Input
							id="metaTitle"
							value={settings.seo.metaTitle}
							onChange={(e) =>
								handleSettingChange("seo", "metaTitle", e.target.value)
							}
							placeholder="Enter meta title"
						/>
					</div>
					<div>
						<Label htmlFor="metaDescription">Meta Description</Label>
						<Textarea
							id="metaDescription"
							value={settings.seo.metaDescription}
							onChange={(e) =>
								handleSettingChange("seo", "metaDescription", e.target.value)
							}
							placeholder="Enter meta description"
							rows={3}
						/>
					</div>
					<div>
						<Label htmlFor="metaKeywords">Meta Keywords</Label>
						<Input
							id="metaKeywords"
							value={settings.seo.metaKeywords}
							onChange={(e) =>
								handleSettingChange("seo", "metaKeywords", e.target.value)
							}
							placeholder="keyword1, keyword2, keyword3"
						/>
					</div>
					<div>
						<Label htmlFor="robotsTxt">Robots.txt Content</Label>
						<Textarea
							id="robotsTxt"
							value={settings.seo.robotsTxt}
							onChange={(e) =>
								handleSettingChange("seo", "robotsTxt", e.target.value)
							}
							placeholder="Enter robots.txt content"
							rows={4}
						/>
					</div>
				</CardContent>
			</Card>
		</div>
	);

	const renderSecuritySettings = () => (
		<div className="space-y-6">
			<Card>
				<CardHeader>
					<CardTitle>Security Settings</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="flex items-center justify-between">
						<div>
							<Label>Require Authentication</Label>
							<p className="text-shortpoint-text-subtle text-sm">
								Users must be logged in to access the site
							</p>
						</div>
						<Select
							value={settings.security.requireAuth.toString()}
							onValueChange={(value) =>
								handleSettingChange("security", "requireAuth", value === "true")
							}
						>
							<SelectTrigger className="w-24">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="true">Yes</SelectItem>
								<SelectItem value="false">No</SelectItem>
							</SelectContent>
						</Select>
					</div>
					<div className="flex items-center justify-between">
						<div>
							<Label>Allow Guest Access</Label>
							<p className="text-shortpoint-text-subtle text-sm">
								Allow unauthenticated users to view certain pages
							</p>
						</div>
						<Select
							value={settings.security.allowGuestAccess.toString()}
							onValueChange={(value) =>
								handleSettingChange(
									"security",
									"allowGuestAccess",
									value === "true",
								)
							}
						>
							<SelectTrigger className="w-24">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="true">Yes</SelectItem>
								<SelectItem value="false">No</SelectItem>
							</SelectContent>
						</Select>
					</div>
					<div>
						<Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
						<Select
							value={settings.security.sessionTimeout.toString()}
							onValueChange={(value) =>
								handleSettingChange(
									"security",
									"sessionTimeout",
									Number.parseInt(value),
								)
							}
						>
							<SelectTrigger>
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="15">15 minutes</SelectItem>
								<SelectItem value="30">30 minutes</SelectItem>
								<SelectItem value="60">1 hour</SelectItem>
								<SelectItem value="120">2 hours</SelectItem>
							</SelectContent>
						</Select>
					</div>
					<div className="flex items-center justify-between">
						<div>
							<Label>Enable Audit Log</Label>
							<p className="text-shortpoint-text-subtle text-sm">
								Track user actions and system changes
							</p>
						</div>
						<Select
							value={settings.security.enableAuditLog.toString()}
							onValueChange={(value) =>
								handleSettingChange(
									"security",
									"enableAuditLog",
									value === "true",
								)
							}
						>
							<SelectTrigger className="w-24">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="true">Yes</SelectItem>
								<SelectItem value="false">No</SelectItem>
							</SelectContent>
						</Select>
					</div>
				</CardContent>
			</Card>
		</div>
	);

	const renderIntegrationSettings = () => (
		<div className="space-y-6">
			<Card>
				<CardHeader>
					<CardTitle>Integration Settings</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div>
						<Label htmlFor="googleAnalytics">Google Analytics ID</Label>
						<Input
							id="googleAnalytics"
							value={settings.integrations.googleAnalytics}
							onChange={(e) =>
								handleSettingChange(
									"integrations",
									"googleAnalytics",
									e.target.value,
								)
							}
							placeholder="G-XXXXXXXXXX"
						/>
					</div>
					<div>
						<Label htmlFor="slackWebhook">Slack Webhook URL</Label>
						<Input
							id="slackWebhook"
							value={settings.integrations.slackWebhook}
							onChange={(e) =>
								handleSettingChange(
									"integrations",
									"slackWebhook",
									e.target.value,
								)
							}
							placeholder="https://hooks.slack.com/services/..."
						/>
					</div>
					<div className="flex items-center justify-between">
						<div>
							<Label>Email Notifications</Label>
							<p className="text-shortpoint-text-subtle text-sm">
								Send email notifications for site updates
							</p>
						</div>
						<Select
							value={settings.integrations.emailNotifications.toString()}
							onValueChange={(value) =>
								handleSettingChange(
									"integrations",
									"emailNotifications",
									value === "true",
								)
							}
						>
							<SelectTrigger className="w-24">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="true">Yes</SelectItem>
								<SelectItem value="false">No</SelectItem>
							</SelectContent>
						</Select>
					</div>
				</CardContent>
			</Card>
		</div>
	);

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="font-bold text-2xl text-shortpoint-text-primary">
						Site Settings
					</h1>
					<p className="text-shortpoint-text-subtle">
						Configure your site's settings and preferences
					</p>
				</div>
				<div className="flex items-center space-x-2">
					<Button variant="outline">
						<Trash2 className="mr-2 h-4 w-4" />
						Delete Site
					</Button>
					<Button onClick={handleSave}>
						<Save className="mr-2 h-4 w-4" />
						Save Changes
					</Button>
				</div>
			</div>

			{/* Settings Tabs */}
			<div className="border-shortpoint-border border-b">
				<div className="flex space-x-8">
					{tabs.map((tab) => {
						const Icon = tab.icon;
						return (
							<button
								key={tab.id}
								type="button"
								onClick={() => setActiveTab(tab.id)}
								className={`flex items-center space-x-2 border-b-2 px-1 py-4 font-medium text-sm transition-colors ${
									activeTab === tab.id
										? "border-shortpoint-primary text-shortpoint-primary"
										: "border-transparent text-shortpoint-text-subtle hover:text-shortpoint-text-primary"
								}`}
							>
								<Icon className="h-4 w-4" />
								<span>{tab.label}</span>
							</button>
						);
					})}
				</div>
			</div>

			{/* Settings Content */}
			{activeTab === "general" && renderGeneralSettings()}
			{activeTab === "seo" && renderSEOSettings()}
			{activeTab === "security" && renderSecuritySettings()}
			{activeTab === "integrations" && renderIntegrationSettings()}
		</div>
	);
}
