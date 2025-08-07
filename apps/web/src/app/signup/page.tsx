"use client";

import { Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/stores/auth-store";
import type { SignupData } from "@/types/auth";
import { setUserSession, storeUser } from "@/utils/auth";

export default function SignupPage() {
	const [formData, setFormData] = useState<SignupData>({
		firstName: "",
		lastName: "",
		email: "",
		password: "",
		confirmPassword: "",
		acceptTerms: false,
	});
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [errors, setErrors] = useState<Record<string, string>>({});
	const [isLoading, setIsLoading] = useState(false);

	const router = useRouter();
	const { setUser, setIsAuthenticated } = useAuthStore();

	const handleInputChange = (
		field: keyof SignupData,
		value: string | boolean,
	) => {
		setFormData((prev) => ({
			...prev,
			[field]: value,
		}));
		// Clear error when user starts typing
		if (errors[field]) {
			setErrors((prev) => ({
				...prev,
				[field]: "",
			}));
		}
	};

	const validateForm = (): boolean => {
		const newErrors: Record<string, string> = {};

		if (!formData.firstName.trim()) {
			newErrors.firstName = "First name is required";
		}

		if (!formData.lastName.trim()) {
			newErrors.lastName = "Last name is required";
		}

		if (!formData.email.trim()) {
			newErrors.email = "Email is required";
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
			newErrors.email = "Please enter a valid email address";
		}

		if (!formData.password.trim()) {
			newErrors.password = "Password is required";
		} else if (formData.password.length < 6) {
			newErrors.password = "Password must be at least 6 characters long";
		}

		if (!formData.confirmPassword.trim()) {
			newErrors.confirmPassword = "Please confirm your password";
		} else if (formData.password !== formData.confirmPassword) {
			newErrors.confirmPassword = "Passwords do not match";
		}

		if (!formData.acceptTerms) {
			newErrors.acceptTerms = "You must accept the terms and conditions";
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!validateForm()) return;

		setIsLoading(true);

		try {
			// Store the new user
			const newUser = storeUser(formData);

			// Convert to User type (without password)
			const { password: _password, ...userWithoutPassword } = newUser;

			// Set session and update store
			setUserSession(userWithoutPassword);
			setUser(userWithoutPassword);
			setIsAuthenticated(true);

			// Redirect to dashboard
			router.push("/dashboard");
		} catch (error) {
			console.error("Signup error:", error);
			if (error instanceof Error) {
				setErrors({ general: error.message });
			} else {
				setErrors({
					general: "An error occurred during registration. Please try again.",
				});
			}
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="flex min-h-screen items-center justify-center bg-shortpoint-background p-4">
			<div className="w-full max-w-md">
				{/* Logo */}
				<div className="mb-8 flex justify-center">
					<Image
						src="/shortpoint-logo.svg"
						alt="ShortPoint"
						width={200}
						height={60}
						className="h-12 w-auto"
					/>
				</div>

				{/* Signup Card */}
				<Card className="rounded-xl border border-shortpoint-border-light bg-white shadow-sm">
					<CardHeader className="pb-2 text-center">
						<CardTitle className="font-semibold text-2xl text-shortpoint-text-primary">
							Create your account
						</CardTitle>
						<p className="mt-2 text-shortpoint-text-subtle text-sm">
							Join ShortPoint and start building amazing sites.
						</p>
					</CardHeader>

					<CardContent className="p-6">
						<form onSubmit={handleSubmit} className="space-y-4">
							{/* General Error */}
							{errors.general && (
								<div className="rounded-lg border border-red-200 bg-red-50 p-3">
									<p className="text-red-600 text-sm">{errors.general}</p>
								</div>
							)}

							{/* Name Fields */}
							<div className="grid grid-cols-2 gap-4">
								<div className="space-y-2">
									<Label
										htmlFor="firstName"
										className="font-medium text-shortpoint-text-primary"
									>
										First Name
									</Label>
									<Input
										id="firstName"
										type="text"
										value={formData.firstName}
										onChange={(e) =>
											handleInputChange("firstName", e.target.value)
										}
										placeholder="Enter your first name"
										className={`focus:ring-2 focus:ring-shortpoint-primary ${
											errors.firstName
												? "border-red-500 focus:border-red-500 focus:ring-red-200"
												: ""
										}`}
										disabled={isLoading}
									/>
									{errors.firstName && (
										<p className="text-red-600 text-sm">{errors.firstName}</p>
									)}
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
										type="text"
										value={formData.lastName}
										onChange={(e) =>
											handleInputChange("lastName", e.target.value)
										}
										placeholder="Enter your last name"
										className={`focus:ring-2 focus:ring-shortpoint-primary ${
											errors.lastName
												? "border-red-500 focus:border-red-500 focus:ring-red-200"
												: ""
										}`}
										disabled={isLoading}
									/>
									{errors.lastName && (
										<p className="text-red-600 text-sm">{errors.lastName}</p>
									)}
								</div>
							</div>

							{/* Email Field */}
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
									placeholder="Enter your email"
									className={`focus:ring-2 focus:ring-shortpoint-primary ${
										errors.email
											? "border-red-500 focus:border-red-500 focus:ring-red-200"
											: ""
									}`}
									disabled={isLoading}
								/>
								{errors.email && (
									<p className="text-red-600 text-sm">{errors.email}</p>
								)}
							</div>

							{/* Password Field */}
							<div className="space-y-2">
								<Label
									htmlFor="password"
									className="font-medium text-shortpoint-text-primary"
								>
									Password
								</Label>
								<div className="relative">
									<Input
										id="password"
										type={showPassword ? "text" : "password"}
										value={formData.password}
										onChange={(e) =>
											handleInputChange("password", e.target.value)
										}
										placeholder="Create a password"
										className={`pr-10 focus:ring-2 focus:ring-shortpoint-primary ${
											errors.password
												? "border-red-500 focus:border-red-500 focus:ring-red-200"
												: ""
										}`}
										disabled={isLoading}
									/>
									<button
										type="button"
										onClick={() => setShowPassword(!showPassword)}
										className="-translate-y-1/2 absolute top-1/2 right-3 text-shortpoint-text-subtle hover:text-shortpoint-text-primary"
									>
										{showPassword ? (
											<EyeOff className="h-4 w-4" />
										) : (
											<Eye className="h-4 w-4" />
										)}
									</button>
								</div>
								{errors.password && (
									<p className="text-red-600 text-sm">{errors.password}</p>
								)}
							</div>

							{/* Confirm Password Field */}
							<div className="space-y-2">
								<Label
									htmlFor="confirmPassword"
									className="font-medium text-shortpoint-text-primary"
								>
									Confirm Password
								</Label>
								<div className="relative">
									<Input
										id="confirmPassword"
										type={showConfirmPassword ? "text" : "password"}
										value={formData.confirmPassword}
										onChange={(e) =>
											handleInputChange("confirmPassword", e.target.value)
										}
										placeholder="Confirm your password"
										className={`pr-10 focus:ring-2 focus:ring-shortpoint-primary ${
											errors.confirmPassword
												? "border-red-500 focus:border-red-500 focus:ring-red-200"
												: ""
										}`}
										disabled={isLoading}
									/>
									<button
										type="button"
										onClick={() => setShowConfirmPassword(!showConfirmPassword)}
										className="-translate-y-1/2 absolute top-1/2 right-3 text-shortpoint-text-subtle hover:text-shortpoint-text-primary"
									>
										{showConfirmPassword ? (
											<EyeOff className="h-4 w-4" />
										) : (
											<Eye className="h-4 w-4" />
										)}
									</button>
								</div>
								{errors.confirmPassword && (
									<p className="text-red-600 text-sm">
										{errors.confirmPassword}
									</p>
								)}
							</div>

							{/* Terms Checkbox */}
							<div className="space-y-2">
								<div className="flex items-start space-x-2">
									<Checkbox
										id="acceptTerms"
										checked={formData.acceptTerms}
										onCheckedChange={(checked) =>
											handleInputChange("acceptTerms", checked === true)
										}
										className="mt-0.5"
										disabled={isLoading}
									/>
									<Label
										htmlFor="acceptTerms"
										className="text-shortpoint-text-primary text-sm leading-tight"
									>
										I accept the{" "}
										<button
											type="button"
											className="text-shortpoint-primary hover:underline"
											onClick={() =>
												alert("Terms and Conditions not implemented in demo")
											}
										>
											Terms and Conditions
										</button>
									</Label>
								</div>
								{errors.acceptTerms && (
									<p className="text-red-600 text-sm">{errors.acceptTerms}</p>
								)}
							</div>

							{/* Register Button */}
							<div className="flex justify-end pt-2">
								<Button
									type="submit"
									disabled={isLoading}
									className="w-full bg-shortpoint-primary font-semibold text-white hover:bg-shortpoint-primary/90 focus:ring-2 focus:ring-shortpoint-primary disabled:cursor-not-allowed disabled:opacity-50"
								>
									{isLoading ? "Creating account..." : "Register"}
								</Button>
							</div>
						</form>

						{/* Login Link */}
						<div className="mt-6 text-center">
							<p className="text-shortpoint-text-subtle text-sm">
								Have an account?{" "}
								<Link
									href="/login"
									className="font-medium text-shortpoint-primary hover:underline"
								>
									Login
								</Link>
							</p>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
