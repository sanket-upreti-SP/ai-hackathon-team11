"use client";

import {
	Calendar,
	CheckCircle,
	CreditCard,
	Database,
	Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LicensingPage() {
	const currentPlan = {
		name: "Professional",
		type: "PREMIUM",
		maxSites: 50,
		maxUsers: 500,
		maxStorageGb: 100,
		startDate: new Date("2024-01-01"),
		endDate: new Date("2024-12-31"),
		isActive: true,
		features: [
			"Unlimited Sites",
			"Advanced User Management",
			"Custom Branding",
			"SSO Integration",
			"Priority Support",
			"Advanced Analytics",
		],
	};

	const plans = [
		{
			name: "Basic",
			price: "$29",
			period: "per month",
			maxSites: 5,
			maxUsers: 50,
			maxStorageGb: 10,
			features: [
				"Up to 5 Sites",
				"Basic User Management",
				"Standard Support",
				"Basic Templates",
			],
			current: false,
		},
		{
			name: "Professional",
			price: "$99",
			period: "per month",
			maxSites: 50,
			maxUsers: 500,
			maxStorageGb: 100,
			features: [
				"Up to 50 Sites",
				"Advanced User Management",
				"Custom Branding",
				"SSO Integration",
				"Priority Support",
				"Advanced Analytics",
			],
			current: true,
			popular: true,
		},
		{
			name: "Enterprise",
			price: "$299",
			period: "per month",
			maxSites: "Unlimited",
			maxUsers: "Unlimited",
			maxStorageGb: "Unlimited",
			features: [
				"Unlimited Sites",
				"Advanced User Management",
				"Custom Branding",
				"SSO Integration",
				"Dedicated Support",
				"Advanced Analytics",
				"API Access",
				"Custom Integrations",
			],
			current: false,
		},
	];

	return (
		<div className="h-full space-y-6">
			{/* Page Header */}
			<div className="mb-8">
				<h1 className="mb-2 font-semibold text-2xl text-shortpoint-text-primary">
					Licensing Configuration
				</h1>
				<p className="text-shortpoint-text-subtle">
					Manage your subscription plan and billing information
				</p>
			</div>

			{/* Current Plan Overview */}
			<Card className="border-shortpoint-border-light">
				<CardHeader>
					<CardTitle className="flex items-center space-x-2">
						<CreditCard className="h-5 w-5 text-shortpoint-primary" />
						<span>Current Plan</span>
						<Badge className="bg-green-100 text-green-800 hover:bg-green-100">
							Active
						</Badge>
					</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
						<div className="space-y-2">
							<div className="font-bold text-2xl text-shortpoint-text-primary">
								{currentPlan.name}
							</div>
							<div className="text-shortpoint-text-subtle text-sm">
								Plan Type: {currentPlan.type}
							</div>
						</div>

						<div className="space-y-2">
							<div className="flex items-center space-x-2">
								<Database className="h-4 w-4 text-shortpoint-secondary" />
								<span className="font-medium text-sm">
									Sites: {currentPlan.maxSites}
								</span>
							</div>
							<div className="flex items-center space-x-2">
								<Users className="h-4 w-4 text-shortpoint-secondary" />
								<span className="font-medium text-sm">
									Users: {currentPlan.maxUsers}
								</span>
							</div>
						</div>

						<div className="space-y-2">
							<div className="flex items-center space-x-2">
								<Database className="h-4 w-4 text-shortpoint-secondary" />
								<span className="font-medium text-sm">
									Storage: {currentPlan.maxStorageGb}GB
								</span>
							</div>
							<div className="text-shortpoint-text-placeholder text-xs">
								85GB used (85%)
							</div>
						</div>

						<div className="space-y-2">
							<div className="flex items-center space-x-2">
								<Calendar className="h-4 w-4 text-shortpoint-secondary" />
								<span className="font-medium text-sm">
									Expires: {currentPlan.endDate.toLocaleDateString()}
								</span>
							</div>
							<div className="text-shortpoint-text-placeholder text-xs">
								11 months remaining
							</div>
						</div>
					</div>

					<div className="mt-6 border-gray-200 border-t pt-6">
						<h4 className="mb-3 font-medium text-shortpoint-text-primary">
							Included Features
						</h4>
						<div className="grid grid-cols-1 gap-2 md:grid-cols-2">
							{currentPlan.features.map((feature) => (
								<div key={feature} className="flex items-center space-x-2">
									<CheckCircle className="h-4 w-4 text-green-500" />
									<span className="text-shortpoint-text-neutral text-sm">
										{feature}
									</span>
								</div>
							))}
						</div>
					</div>
				</CardContent>
			</Card>

			{/* Available Plans */}
			<div>
				<h2 className="mb-6 font-semibold text-shortpoint-text-primary text-xl">
					Available Plans
				</h2>
				<div className="grid grid-cols-1 gap-6 md:grid-cols-3">
					{plans.map((plan) => (
						<Card
							key={plan.name}
							className={`relative border-shortpoint-border-light ${plan.current ? "ring-2 ring-shortpoint-primary" : ""}
                                ${plan.popular ? "border-shortpoint-primary" : ""}
                            `}
						>
							{plan.popular && (
								<div className="-top-3 -translate-x-1/2 absolute left-1/2 transform">
									<Badge className="bg-shortpoint-primary text-white">
										Most Popular
									</Badge>
								</div>
							)}

							<CardHeader className="text-center">
								<CardTitle className="text-lg">{plan.name}</CardTitle>
								<div className="space-y-1">
									<div className="font-bold text-3xl text-shortpoint-primary">
										{plan.price}
									</div>
									<div className="text-shortpoint-text-subtle text-sm">
										{plan.period}
									</div>
								</div>
							</CardHeader>

							<CardContent className="space-y-4">
								<div className="space-y-2 text-sm">
									<div className="flex justify-between">
										<span>Sites:</span>
										<span className="font-medium">{plan.maxSites}</span>
									</div>
									<div className="flex justify-between">
										<span>Users:</span>
										<span className="font-medium">{plan.maxUsers}</span>
									</div>
									<div className="flex justify-between">
										<span>Storage:</span>
										<span className="font-medium">{plan.maxStorageGb}GB</span>
									</div>
								</div>

								<div className="border-gray-200 border-t pt-4">
									<div className="space-y-2">
										{plan.features.map((feature) => (
											<div
												key={feature}
												className="flex items-center space-x-2"
											>
												<CheckCircle className="h-3 w-3 text-green-500" />
												<span className="text-shortpoint-text-neutral text-xs">
													{feature}
												</span>
											</div>
										))}
									</div>
								</div>

								<Button
									className={`mt-6 w-full ${
										plan.current
											? "cursor-not-allowed bg-gray-100 text-gray-500"
											: "bg-shortpoint-primary hover:bg-shortpoint-primary/90"
									}
                                    `}
									disabled={plan.current}
								>
									{plan.current ? "Current Plan" : `Upgrade to ${plan.name}`}
								</Button>
							</CardContent>
						</Card>
					))}
				</div>
			</div>

			{/* Billing History */}
			<Card className="border-shortpoint-border-light">
				<CardHeader>
					<CardTitle>Billing History</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="space-y-3">
						{[
							{
								date: "2024-01-01",
								amount: "$99.00",
								status: "Paid",
								plan: "Professional",
							},
							{
								date: "2023-12-01",
								amount: "$99.00",
								status: "Paid",
								plan: "Professional",
							},
							{
								date: "2023-11-01",
								amount: "$99.00",
								status: "Paid",
								plan: "Professional",
							},
						].map((invoice) => (
							<div
								key={invoice.date}
								className="flex items-center justify-between border-gray-100 border-b py-3 last:border-b-0"
							>
								<div className="flex items-center space-x-4">
									<div className="font-medium text-sm">
										{new Date(invoice.date).toLocaleDateString()}
									</div>
									<div className="text-shortpoint-text-subtle text-sm">
										{invoice.plan} Plan
									</div>
								</div>
								<div className="flex items-center space-x-4">
									<div className="font-medium text-sm">{invoice.amount}</div>
									<Badge className="bg-green-100 text-green-800 hover:bg-green-100">
										{invoice.status}
									</Badge>
									<Button variant="outline" size="sm">
										Download
									</Button>
								</div>
							</div>
						))}
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
