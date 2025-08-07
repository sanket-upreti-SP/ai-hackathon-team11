"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuthStore } from "@/stores/auth-store";
import { getUserBySession, initializeAuth } from "@/utils/auth";

interface AuthGuardProps {
	children: React.ReactNode;
	requireAuth?: boolean;
	redirectTo?: string;
}

export function AuthGuard({
	children,
	requireAuth = true,
	redirectTo = "/login",
}: AuthGuardProps) {
	const [isLoading, setIsLoading] = useState(true);
	const router = useRouter();
	const { user, setUser, setIsAuthenticated } = useAuthStore();

	useEffect(() => {
		const checkAuth = async () => {
			// Initialize auth system
			initializeAuth();

			// Check for existing session
			const sessionUser = getUserBySession();

			if (sessionUser) {
				setUser(sessionUser);
				setIsAuthenticated(true);
			} else {
				setUser(null);
				setIsAuthenticated(false);

				// If auth is required and user is not authenticated, redirect
				if (requireAuth) {
					router.push(redirectTo);
					return;
				}
			}

			setIsLoading(false);
		};

		checkAuth();
	}, [
		requireAuth,
		redirectTo,
		router,
		setUser,
		setIsAuthenticated,
		setIsLoading,
	]);

	// Show loading while checking authentication
	if (isLoading) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-shortpoint-background">
				<div className="flex flex-col items-center space-y-4">
					<div className="h-8 w-8 animate-spin rounded-full border-4 border-shortpoint-primary border-t-transparent" />
					<p className="text-shortpoint-text-subtle text-sm">Loading...</p>
				</div>
			</div>
		);
	}

	// If auth is required but user is not authenticated, don't render children
	if (requireAuth && !user) {
		return null;
	}

	// If auth is not required but user is authenticated, redirect to dashboard
	if (!requireAuth && user) {
		router.push("/dashboard");
		return null;
	}

	return <>{children}</>;
}
