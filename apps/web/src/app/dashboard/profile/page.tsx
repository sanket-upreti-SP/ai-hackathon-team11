"use client";

import { Camera, LogOut, Trash2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/stores/auth-store";

export default function AccountSettingsPage() {
	const { user } = useAuthStore();

	const [formData, setFormData] = useState({
		firstName: user?.firstName || "",
		lastName: user?.lastName || "",
		email: user?.email || "",
		password: "",
	});

	const handleInputChange = (field: string, value: string) => {
		setFormData((prev) => ({
			...prev,
			[field]: value,
		}));
	};

	const handleSave = () => {
		// TODO: Implement save functionality
		console.log("Saving account changes:", formData);
	};

	const handleSignOut = () => {
		// TODO: Implement sign out
		console.log("Signing out...");
	};

	const handleDeleteAccount = () => {
		// TODO: Implement delete account
		console.log("Deleting account...");
	};

	return (
		<div className="space-y-6">
			{/* Header with Save Button */}
			<div className="flex items-center justify-between">
				<h1 className="font-semibold text-2xl text-shortpoint-text-primary">
					Account Settings
				</h1>
				<Button
					onClick={handleSave}
					className="bg-shortpoint-primary font-semibold text-white hover:bg-shortpoint-primary/90 focus:ring-2 focus:ring-shortpoint-primary"
				>
					Save
				</Button>
			</div>

			{/* Main Account Information Card */}
			<Card className="rounded-xl border border-shortpoint-border-light bg-white shadow-sm">
				<CardHeader className="pb-2">
					<CardTitle className="font-semibold text-lg text-shortpoint-text-primary">
						Account Information
					</CardTitle>
				</CardHeader>
				<CardContent className="space-y-6 p-6">
					{/* Profile Picture */}
					<div className="flex items-center justify-center space-x-6">
						<div className="relative">
							{user?.avatar ? (
								<Image
									src={user.avatar}
									alt={user.firstName || "User"}
									width={80}
									height={80}
									className="h-20 w-20 rounded-full border border-gray-200 bg-shortpoint-background object-cover"
								/>
							) : (
								<div className="flex h-20 w-20 items-center justify-center rounded-full border border-gray-200 bg-shortpoint-primary">
									<span className="font-semibold text-white text-xl">
										{user?.firstName?.[0]}
										{user?.lastName?.[0]}
									</span>
								</div>
							)}
							<button
								type="button"
								className="absolute right-0 bottom-0 flex h-6 w-6 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-shortpoint-primary"
							>
								<Camera className="h-3 w-3 text-gray-600" />
							</button>
						</div>
						<div>
							<Button
								variant="outline"
								size="sm"
								className="border-shortpoint-primary text-shortpoint-primary hover:bg-shortpoint-primary/10 focus:ring-2 focus:ring-shortpoint-primary"
							>
								Add Image
							</Button>
							<p className="mt-1 text-shortpoint-text-placeholder text-xs">
								JPG, PNG or GIF. Max 1MB.
							</p>
						</div>
					</div>

					{/* Form Fields */}
					<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
						<div className="space-y-2">
							<Label
								htmlFor="firstName"
								className="font-medium text-shortpoint-text-primary"
							>
								First Name
							</Label>
							<Input
								id="firstName"
								value={formData.firstName}
								onChange={(e) => handleInputChange("firstName", e.target.value)}
								placeholder="Enter your first name"
								className="focus:ring-2 focus:ring-shortpoint-primary"
							/>
						</div>
						<div className="space-y-2">
							<Label
								htmlFor="lastName"
								className="font-medium text-shortpoint-text-primary"
							>
								Last Name
							</Label>
							<Input
								id="lastName"
								value={formData.lastName}
								onChange={(e) => handleInputChange("lastName", e.target.value)}
								placeholder="Enter your last name"
								className="focus:ring-2 focus:ring-shortpoint-primary"
							/>
						</div>
					</div>

					<div className="space-y-2">
						<Label
							htmlFor="email"
							className="font-medium text-shortpoint-text-primary"
						>
							Email
						</Label>
						<Input
							id="email"
							type="email"
							value={formData.email}
							onChange={(e) => handleInputChange("email", e.target.value)}
							placeholder="Enter your email address"
							className="focus:ring-2 focus:ring-shortpoint-primary"
						/>
					</div>

					<div className="space-y-2">
						<Label
							htmlFor="password"
							className="font-medium text-shortpoint-text-primary"
						>
							Password
						</Label>
						<Input
							id="password"
							type="password"
							value={formData.password}
							onChange={(e) => handleInputChange("password", e.target.value)}
							placeholder="Enter new password"
							className="focus:ring-2 focus:ring-shortpoint-primary"
						/>
					</div>
				</CardContent>
			</Card>

			<div className="border-shortpoint-border-light border-t" />

			{/* Account Actions Card */}
			<Card className="rounded-xl border border-shortpoint-border-light bg-white shadow-sm">
				<CardContent className="p-6 pt-6">
					<div className="flex items-center justify-between space-x-4">
						<Button
							variant="outline"
							onClick={handleSignOut}
							className="flex-1 border-shortpoint-primary text-shortpoint-primary hover:bg-shortpoint-primary/10 focus:ring-2 focus:ring-shortpoint-primary"
						>
							<LogOut className="mr-2 h-4 w-4" />
							Sign Out
						</Button>
						<Button
							variant="destructive"
							onClick={handleDeleteAccount}
							className="flex-1 bg-red-600 text-white hover:bg-red-700 focus:ring-2 focus:ring-red-400"
						>
							<Trash2 className="mr-2 h-4 w-4" />
							Delete Account
						</Button>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
