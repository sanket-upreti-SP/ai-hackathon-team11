"use client";

import { Calendar, CreditCard, Plus, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LicensingPage() {
	return (
		<div className="space-y-6">
			{/* Header with Save Button */}
			<div className="flex items-center justify-between">
				<h1 className="font-semibold text-2xl text-shortpoint-text-primary">
					Licensing
				</h1>
				<Button className="bg-shortpoint-primary font-semibold text-white hover:bg-shortpoint-primary/90 focus:ring-2 focus:ring-shortpoint-primary">
					Save
				</Button>
			</div>

			<div className="mx-auto grid w-1/2 justify-center gap-6">
				{/* Plan Card */}
				<Card className="rounded-xl border border-shortpoint-border-light bg-white shadow-sm">
					<CardHeader>
						<CardTitle className="flex items-center space-x-2 font-semibold text-lg text-shortpoint-text-primary">
							<Calendar className="h-5 w-5 text-shortpoint-primary" />
							<span>Current Plan</span>
						</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4 p-6">
						<div className="text-center">
							<div className="font-bold text-3xl text-shortpoint-text-primary">
								$535 USD
							</div>
							<div className="text-shortpoint-text-subtle text-sm">/year</div>
						</div>

						<div className="space-y-2">
							<div className="flex justify-between text-sm">
								<span className="text-shortpoint-text-subtle">Plan</span>
								<span className="font-medium">Professional</span>
							</div>
							<div className="flex justify-between text-sm">
								<span className="text-shortpoint-text-subtle">Expires</span>
								<span className="font-medium">Dec 31, 2024</span>
							</div>
							<div className="flex justify-between text-sm">
								<span className="text-shortpoint-text-subtle">Status</span>
								<Badge
									variant="secondary"
									className="bg-green-100 text-green-800"
								>
									Active
								</Badge>
							</div>
							<Button className="w-full bg-shortpoint-primary font-semibold text-white hover:bg-shortpoint-primary/90 focus:ring-2 focus:ring-shortpoint-primary">
								Buy License
							</Button>
						</div>
					</CardContent>
				</Card>

				{/* Billing Information Card */}
				<Card className="rounded-xl border border-shortpoint-border-light bg-white shadow-sm">
					<CardHeader>
						<CardTitle className="flex items-center space-x-2 font-semibold text-lg text-shortpoint-text-primary">
							<CreditCard className="h-5 w-5 text-shortpoint-primary" />
							<span>Billing Information</span>
						</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4 p-6">
						<div className="flex items-center space-x-3">
							<div className="flex h-8 w-12 items-center justify-center rounded bg-gradient-to-r from-red-500 to-yellow-500">
								<span className="font-bold text-white text-xs">MC</span>
							</div>
							<div className="flex-1">
								<div className="font-medium text-sm">Mastercard</div>
								<div className="text-shortpoint-text-subtle text-xs">
									**** **** **** 4532
								</div>
							</div>
						</div>

						<div className="space-y-2">
							<div className="flex justify-between text-sm">
								<span className="text-shortpoint-text-subtle">Cardholder</span>
								<span className="font-medium">John Doe</span>
							</div>
							<div className="flex justify-between text-sm">
								<span className="text-shortpoint-text-subtle">Expires</span>
								<span className="font-medium">12/26</span>
							</div>
							<div className="flex justify-between text-sm">
								<span className="text-shortpoint-text-subtle">
									Billing Address
								</span>
								<span className="text-right font-medium">
									123 Main St
									<br />
									New York, NY 10001
								</span>
							</div>
						</div>

						<Button
							variant="outline"
							className="w-full border-shortpoint-primary text-shortpoint-primary hover:bg-shortpoint-primary/10 focus:ring-2 focus:ring-shortpoint-primary"
						>
							Change
						</Button>
					</CardContent>
				</Card>

				{/* Designers Card */}
				<Card className="rounded-xl border border-shortpoint-border-light bg-white shadow-sm">
					<CardHeader>
						<CardTitle className="flex items-center space-x-2 font-semibold text-lg text-shortpoint-text-primary">
							<Users className="h-5 w-5 text-shortpoint-primary" />
							<span>Designers</span>
						</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4 p-6">
						<div className="space-y-3">
							{/* Designer 1 */}
							<div className="flex items-center space-x-3">
								<div className="flex h-8 w-8 items-center justify-center rounded-full bg-shortpoint-primary">
									<span className="font-medium text-sm text-white">JD</span>
								</div>
								<div className="flex-1">
									<div className="font-medium text-sm">John Doe</div>
									<div className="text-shortpoint-text-subtle text-xs">
										john.doe@acme-corp.com
									</div>
								</div>
								<Badge>Admin</Badge>
							</div>

							{/* Designer 2 */}
							<div className="flex items-center space-x-3">
								<div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200">
									<span className="font-medium text-gray-600 text-sm">SJ</span>
								</div>
								<div className="flex-1">
									<div className="font-medium text-sm">Sarah Johnson</div>
									<div className="text-shortpoint-text-subtle text-xs">
										sarah.johnson@acme-corp.com
									</div>
								</div>
								<Badge variant="secondary">Designer</Badge>
							</div>

							{/* Designer 3 */}
							<div className="flex items-center space-x-3">
								<div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200">
									<span className="font-medium text-gray-600 text-sm">MC</span>
								</div>
								<div className="flex-1">
									<div className="font-medium text-sm">Mike Chen</div>
									<div className="text-shortpoint-text-subtle text-xs">
										mike.chen@acme-corp.com
									</div>
								</div>
								<Badge variant="outline">Viewer</Badge>
							</div>
						</div>

						<div className="border-t pt-3">
							<div className="mb-2 text-shortpoint-text-subtle text-xs">
								3 of 5 designers used
							</div>
							<Button
								variant="outline"
								className="w-full border-shortpoint-primary text-shortpoint-primary hover:bg-shortpoint-primary/10 focus:ring-2 focus:ring-shortpoint-primary"
							>
								<Plus className="mr-2 h-4 w-4" />
								Add More Designers
							</Button>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
