"use client";

import { Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/stores/auth-store";
import type { LoginCredentials } from "@/types/auth";
import { authenticateUser, setUserSession } from "@/utils/auth";

export default function LoginPage() {
	const [formData, setFormData] = useState<LoginCredentials>({
		email: "",
		password: "",
	});
	const [showPassword, setShowPassword] = useState(false);
	const [errors, setErrors] = useState<Record<string, string>>({});
	const [isLoading, setIsLoading] = useState(false);

	const router = useRouter();
	const { setUser, setIsAuthenticated } = useAuthStore();

	const handleInputChange = (field: keyof LoginCredentials, value: string) => {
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

		if (!formData.email.trim()) {
			newErrors.email = "Email is required";
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
			newErrors.email = "Please enter a valid email address";
		}

		if (!formData.password.trim()) {
			newErrors.password = "Password is required";
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!validateForm()) return;

		setIsLoading(true);

		try {
			const user = authenticateUser(formData);

			if (!user) {
				setErrors({ general: "Invalid email or password" });
				return;
			}

			// Set session and update store
			setUserSession(user);
			setUser(user);
			setIsAuthenticated(true);

			// Redirect to dashboard
			router.push("/dashboard");
		} catch (error) {
			console.error("Login error:", error);
			setErrors({
				general: "An error occurred during login. Please try again.",
			});
		} finally {
			setIsLoading(false);
		}
	};

	const fillDefaultCredentials = () => {
		setFormData({
			email: "admin@shortpoint.com",
			password: "shortpoint123",
		});
		setErrors({});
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

				{/* Login Card */}
				<Card className="rounded-xl border border-shortpoint-border-light bg-white shadow-sm">
					<CardHeader className="pb-2 text-center">
						<CardTitle className="font-semibold text-2xl text-shortpoint-text-primary">
							Sign in to your account
						</CardTitle>
						<p className="mt-2 text-shortpoint-text-subtle text-sm">
							Welcome back! Please enter your details.
						</p>
					</CardHeader>

					<CardContent className="p-6">
						{/* Demo Credentials Helper */}
						<div className="mb-4 rounded-lg border border-shortpoint-border-light bg-shortpoint-light p-3">
							<p className="mb-2 text-shortpoint-text-subtle text-xs">
								Demo credentials:
							</p>
							<button
								type="button"
								onClick={fillDefaultCredentials}
								className="text-shortpoint-primary text-xs underline hover:no-underline"
							>
								Use admin@shortpoint.com / shortpoint123
							</button>
						</div>

						<form onSubmit={handleSubmit} className="space-y-4">
							{/* General Error */}
							{errors.general && (
								<div className="rounded-lg border border-red-200 bg-red-50 p-3">
									<p className="text-red-600 text-sm">{errors.general}</p>
								</div>
							)}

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
										placeholder="Enter your password"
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

							{/* Forgot Password Link */}
							<div className="flex justify-end">
								<button
									type="button"
									className="text-shortpoint-primary text-sm hover:underline"
									onClick={() =>
										alert(
											"Forgot password functionality not implemented in demo",
										)
									}
								>
									Forgot password?
								</button>
							</div>

							{/* Login Button */}
							<div className="flex justify-end pt-2">
								<Button
									type="submit"
									disabled={isLoading}
									className="w-full bg-shortpoint-primary font-semibold text-white hover:bg-shortpoint-primary/90 focus:ring-2 focus:ring-shortpoint-primary disabled:cursor-not-allowed disabled:opacity-50"
								>
									{isLoading ? "Signing in..." : "Sign in"}
								</Button>
							</div>
						</form>

						{/* Signup Link */}
						<div className="mt-6 text-center">
							<p className="text-shortpoint-text-subtle text-sm">
								Don&apos;t have an account?{" "}
								<Link
									href="/signup"
									className="font-medium text-shortpoint-primary hover:underline"
								>
									Register
								</Link>
							</p>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
