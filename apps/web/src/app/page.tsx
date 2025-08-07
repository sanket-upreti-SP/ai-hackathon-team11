"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
	const router = useRouter();

	useEffect(() => {
		// Redirect to dashboard
		router.push("/dashboard");
	}, [router]);

	return (
		<div className="flex min-h-screen items-center justify-center bg-shortpoint-background">
			<div className="text-center">
				<div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-shortpoint-primary border-b-2" />
				<p className="text-shortpoint-text-subtle">
					Redirecting to dashboard...
				</p>
			</div>
		</div>
	);
}
