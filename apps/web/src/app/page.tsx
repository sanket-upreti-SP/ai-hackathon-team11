"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { isAuthenticated } from "@/utils/auth";

export default function Home() {
	const router = useRouter();

	useEffect(() => {
		// Check if user is authenticated and redirect accordingly
		if (isAuthenticated()) {
			router.push("/dashboard");
		} else {
			router.push("/login");
		}
	}, [router]);

	return (
		<div className="flex min-h-screen items-center justify-center bg-shortpoint-background">
			<div className="text-center">
				<div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-shortpoint-primary border-b-2" />
				<p className="text-shortpoint-text-subtle">Loading...</p>
			</div>
		</div>
	);
}
