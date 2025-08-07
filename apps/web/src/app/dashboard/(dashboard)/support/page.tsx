"use client";

import {
	AlertCircle,
	BookOpen,
	Clock,
	FileText,
	HelpCircle,
	Mail,
	MessageCircle,
	Phone,
} from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function SupportPage() {
	const [ticketForm, setTicketForm] = useState({
		subject: "",
		priority: "medium",
		description: "",
	});

	const supportTickets = [
		{
			id: "SP-2024-001",
			subject: "Site navigation not updating",
			status: "Open",
			priority: "High",
			created: new Date("2024-01-20"),
			updated: new Date("2024-01-21"),
		},
		{
			id: "SP-2024-002",
			subject: "User permissions question",
			status: "Resolved",
			priority: "Medium",
			created: new Date("2024-01-15"),
			updated: new Date("2024-01-16"),
		},
		{
			id: "SP-2024-003",
			subject: "Theme customization help",
			status: "In Progress",
			priority: "Low",
			created: new Date("2024-01-10"),
			updated: new Date("2024-01-18"),
		},
	];

	const faqItems = [
		{
			question: "How do I create a new site?",
			answer:
				'Click the "Create New Site" card from your dashboard, fill in the site details, and configure your initial settings.',
		},
		{
			question: "Can I customize the appearance of my sites?",
			answer:
				"Yes! Each site has a Theme section where you can customize colors, fonts, and layout options.",
		},
		{
			question: "How do I manage user permissions?",
			answer:
				"Go to Site Team in the left navigation to invite users and assign roles (Admin or Member).",
		},
		{
			question: "What file types can I upload to the Assets Library?",
			answer:
				"You can upload images (PNG, JPG, SVG), documents (PDF, DOC, DOCX), and videos (MP4, MOV).",
		},
	];

	const getStatusColor = (status: string) => {
		switch (status.toLowerCase()) {
			case "open":
				return "bg-blue-100 text-blue-800";
			case "in progress":
				return "bg-yellow-100 text-yellow-800";
			case "resolved":
				return "bg-green-100 text-green-800";
			default:
				return "bg-gray-100 text-gray-800";
		}
	};

	const getPriorityColor = (priority: string) => {
		switch (priority.toLowerCase()) {
			case "high":
				return "bg-red-100 text-red-800";
			case "medium":
				return "bg-orange-100 text-orange-800";
			case "low":
				return "bg-green-100 text-green-800";
			default:
				return "bg-gray-100 text-gray-800";
		}
	};

	return (
		<div className="h-full space-y-6">
			{/* Page Header */}
			<div className="mb-8">
				<h1 className="mb-2 font-semibold text-2xl text-shortpoint-text-primary">
					Support Center
				</h1>
				<p className="text-shortpoint-text-subtle">
					Get help with ShortPoint Standalone and manage your support tickets
				</p>
			</div>

			<div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
				{/* Left Column - Support Options */}
				<div className="space-y-6 lg:col-span-1">
					{/* Contact Information */}
					<Card className="border-shortpoint-border-light">
						<CardHeader>
							<CardTitle className="flex items-center space-x-2">
								<HelpCircle className="h-5 w-5 text-shortpoint-primary" />
								<span>Get Help</span>
							</CardTitle>
						</CardHeader>
						<CardContent className="space-y-4">
							<div className="space-y-3">
								<div className="flex items-center space-x-3 rounded-lg bg-shortpoint-light/50 p-3">
									<MessageCircle className="h-5 w-5 text-shortpoint-primary" />
									<div>
										<div className="font-medium text-sm">Live Chat</div>
										<div className="text-shortpoint-text-subtle text-xs">
											Available 24/7
										</div>
									</div>
								</div>

								<div className="flex items-center space-x-3 rounded-lg p-3 hover:bg-shortpoint-light/20">
									<Mail className="h-5 w-5 text-shortpoint-secondary" />
									<div>
										<div className="font-medium text-sm">Email Support</div>
										<div className="text-shortpoint-text-subtle text-xs">
											support@shortpoint.com
										</div>
									</div>
								</div>

								<div className="flex items-center space-x-3 rounded-lg p-3 hover:bg-shortpoint-light/20">
									<Phone className="h-5 w-5 text-shortpoint-secondary" />
									<div>
										<div className="font-medium text-sm">Phone Support</div>
										<div className="text-shortpoint-text-subtle text-xs">
											+1 (555) 123-4567
										</div>
									</div>
								</div>

								<div className="flex items-center space-x-3 rounded-lg p-3 hover:bg-shortpoint-light/20">
									<BookOpen className="h-5 w-5 text-shortpoint-secondary" />
									<div>
										<div className="font-medium text-sm">Documentation</div>
										<div className="text-shortpoint-text-subtle text-xs">
											Help articles & guides
										</div>
									</div>
								</div>
							</div>
						</CardContent>
					</Card>

					{/* FAQ Section */}
					<Card className="border-shortpoint-border-light">
						<CardHeader>
							<CardTitle>Frequently Asked Questions</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="space-y-4">
								{faqItems.map((faq, faqIndex) => (
									<div key={faq.question} className="space-y-2">
										<div className="font-medium text-shortpoint-text-primary text-sm">
											{faq.question}
										</div>
										<div className="text-shortpoint-text-subtle text-xs leading-relaxed">
											{faq.answer}
										</div>
										{faqIndex < faqItems.length - 1 && (
											<div className="border-gray-100 border-b pt-2" />
										)}
									</div>
								))}
							</div>
						</CardContent>
					</Card>
				</div>

				{/* Right Column - Create Ticket & Ticket History */}
				<div className="space-y-6 lg:col-span-2">
					{/* Create Support Ticket */}
					<Card className="border-shortpoint-border-light">
						<CardHeader>
							<CardTitle className="flex items-center space-x-2">
								<FileText className="h-5 w-5 text-shortpoint-primary" />
								<span>Create Support Ticket</span>
							</CardTitle>
						</CardHeader>
						<CardContent className="space-y-4">
							<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
								<div className="md:col-span-2">
									<Label htmlFor="subject">Subject</Label>
									<Input
										id="subject"
										placeholder="Brief description of your issue"
										value={ticketForm.subject}
										onChange={(e) =>
											setTicketForm((prev) => ({
												...prev,
												subject: e.target.value,
											}))
										}
										className="mt-1"
									/>
								</div>

								<div>
									<Label htmlFor="priority">Priority</Label>
									<select
										id="priority"
										value={ticketForm.priority}
										onChange={(e) =>
											setTicketForm((prev) => ({
												...prev,
												priority: e.target.value,
											}))
										}
										className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-shortpoint-primary"
									>
										<option value="low">Low</option>
										<option value="medium">Medium</option>
										<option value="high">High</option>
									</select>
								</div>

								<div className="md:col-span-2">
									<Label htmlFor="description">Description</Label>
									<Textarea
										id="description"
										placeholder="Please provide detailed information about your issue..."
										rows={4}
										value={ticketForm.description}
										onChange={(e) =>
											setTicketForm((prev) => ({
												...prev,
												description: e.target.value,
											}))
										}
										className="mt-1"
									/>
								</div>
							</div>

							<Button className="w-full bg-shortpoint-primary hover:bg-shortpoint-primary/90">
								Submit Support Ticket
							</Button>
						</CardContent>
					</Card>

					{/* Support Ticket History */}
					<Card className="border-shortpoint-border-light">
						<CardHeader>
							<CardTitle>Your Support Tickets</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="space-y-4">
								{supportTickets.map((ticket) => (
									<div
										key={ticket.id}
										className="rounded-lg border border-gray-200 p-4 transition-colors hover:border-shortpoint-border"
									>
										<div className="mb-3 flex items-start justify-between">
											<div>
												<div className="font-medium text-shortpoint-text-primary">
													{ticket.subject}
												</div>
												<div className="text-shortpoint-text-subtle text-sm">
													Ticket #{ticket.id}
												</div>
											</div>
											<div className="flex space-x-2">
												<Badge className={getPriorityColor(ticket.priority)}>
													{ticket.priority}
												</Badge>
												<Badge className={getStatusColor(ticket.status)}>
													{ticket.status}
												</Badge>
											</div>
										</div>

										<div className="flex items-center justify-between text-shortpoint-text-placeholder text-xs">
											<div className="flex items-center space-x-4">
												<div className="flex items-center space-x-1">
													<Clock className="h-3 w-3" />
													<span>
														Created: {ticket.created.toLocaleDateString()}
													</span>
												</div>
												<div className="flex items-center space-x-1">
													<AlertCircle className="h-3 w-3" />
													<span>
														Updated: {ticket.updated.toLocaleDateString()}
													</span>
												</div>
											</div>
											<Button variant="outline" size="sm">
												View Details
											</Button>
										</div>
									</div>
								))}
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}
