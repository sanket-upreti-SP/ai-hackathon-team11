"use client";

import { ArrowLeft, ExternalLink, Settings, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HRPortalTemplatePage() {
	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex items-center justify-between">
				<div className="flex items-center space-x-4">
					<Link href="/dashboard">
						<Button variant="ghost" size="sm">
							<ArrowLeft className="mr-2 h-4 w-4" />
							Back to Sites
						</Button>
					</Link>
					<div>
						<h1 className="font-semibold text-2xl text-shortpoint-text-primary">
							HR Portal Template
						</h1>
						<p className="text-shortpoint-text-subtle text-sm">
							Employee-focused HR portal with resources and benefits information
						</p>
					</div>
				</div>
				<div className="flex items-center space-x-3">
					<Button variant="outline">
						<Settings className="mr-2 h-4 w-4" />
						Customize
					</Button>
					<Button>
						<ExternalLink className="mr-2 h-4 w-4" />
						Preview Live
					</Button>
				</div>
			</div>

			{/* Template Preview */}
			<Card>
				<CardHeader>
					<CardTitle>Template Preview</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="relative aspect-video w-full overflow-hidden rounded-lg border">
						<Image
							src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=450&fit=crop"
							alt="HR Portal Template Preview"
							fill
							className="object-cover"
						/>
						<div className="absolute inset-0 flex items-center justify-center bg-black/20">
							<Button
								size="lg"
								className="bg-white text-black hover:bg-gray-100"
							>
								<ExternalLink className="mr-2 h-5 w-5" />
								View Full Template
							</Button>
						</div>
					</div>
				</CardContent>
			</Card>

			{/* Template Details */}
			<div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
				<div className="lg:col-span-2">
					<Card>
						<CardHeader>
							<CardTitle>About This Template</CardTitle>
						</CardHeader>
						<CardContent className="space-y-4">
							<p className="text-shortpoint-text-neutral">
								The HR Portal template is designed specifically for Human
								Resources departments. It provides a comprehensive solution for
								employee resources, company policies, benefits information, and
								HR services.
							</p>

							<div>
								<h4 className="mb-2 font-semibold text-shortpoint-text-primary">
									Key Features
								</h4>
								<ul className="space-y-2 text-shortpoint-text-neutral text-sm">
									<li>• Employee directory and contact information</li>
									<li>• Company policies and procedures</li>
									<li>• Benefits enrollment and management</li>
									<li>• Time-off request system</li>
									<li>• Performance review tracking</li>
									<li>• HR forms and document library</li>
									<li>• Onboarding checklists for new employees</li>
									<li>• Training and development resources</li>
								</ul>
							</div>

							<div>
								<h4 className="mb-2 font-semibold text-shortpoint-text-primary">
									Perfect For
								</h4>
								<ul className="space-y-2 text-shortpoint-text-neutral text-sm">
									<li>• HR departments of any size</li>
									<li>• Employee self-service portals</li>
									<li>• Internal company communications</li>
									<li>• Policy and procedure management</li>
								</ul>
							</div>
						</CardContent>
					</Card>
				</div>

				<div>
					<Card>
						<CardHeader>
							<CardTitle>Template Info</CardTitle>
						</CardHeader>
						<CardContent className="space-y-4">
							<div>
								<div className="text-shortpoint-text-subtle text-sm">
									Category
								</div>
								<div className="font-medium">Human Resources</div>
							</div>
							<div>
								<div className="text-shortpoint-text-subtle text-sm">
									Last Updated
								</div>
								<div className="font-medium">January 20, 2024</div>
							</div>
							<div>
								<div className="text-shortpoint-text-subtle text-sm">
									Used By
								</div>
								<div className="flex items-center space-x-1">
									<Users className="h-4 w-4 text-shortpoint-text-placeholder" />
									<span className="font-medium">6 team members</span>
								</div>
							</div>
							<div>
								<div className="text-shortpoint-text-subtle text-sm">Pages</div>
								<div className="font-medium">15 pages</div>
							</div>
						</CardContent>
					</Card>

					<Card className="mt-6">
						<CardHeader>
							<CardTitle>Quick Actions</CardTitle>
						</CardHeader>
						<CardContent className="space-y-3">
							<Button className="w-full" variant="outline">
								Clone Template
							</Button>
							<Button className="w-full" variant="outline">
								Export Template
							</Button>
							<Button className="w-full" variant="outline">
								Share Template
							</Button>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}
