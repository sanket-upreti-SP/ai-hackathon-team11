"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { PageBuilder } from "@/components/page-builder/page-builder";
import { useTenantStore } from "@/stores/tenant-store";
import type { Site } from "@/types/tenant";

export default function SitePage() {
	const params = useParams();
	const siteId = params.id as string;
	const { sites, isLoading } = useTenantStore();
	const [site, setSite] = useState<Site | null>(null);

	useEffect(() => {
		if (sites.length > 0 && siteId) {
			const foundSite = sites.find((s) => s.id === siteId);
			if (foundSite) {
				setSite(foundSite);
			}
		}
	}, [sites, siteId]);

	if (isLoading) {
		return (
			<div className="flex h-64 items-center justify-center">
				<div className="text-shortpoint-text-subtle">Loading site...</div>
			</div>
		);
	}

	if (!site) {
		return (
			<div className="flex h-64 items-center justify-center">
				<div className="text-center">
					<div className="mb-2 text-lg text-shortpoint-text-subtle">
						Site not found
					</div>
				</div>
			</div>
		);
	}

	return <PageBuilder />;
}
