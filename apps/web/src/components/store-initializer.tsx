"use client";

import { useEffect } from "react";
import { getCurrentUser, mockTenant } from "@/data/mock/mock-data";
import { useAuthStore } from "@/stores/auth-store";
import { useTenantStore } from "@/stores/tenant-store";

export function StoreInitializer() {
	const { setUser } = useAuthStore();
	const { setCurrentTenant } = useTenantStore();

	useEffect(() => {
		// Initialize with mock data
		const mockUser = getCurrentUser();
		setUser({
			id: mockUser.id,
			clerkId: mockUser.clerkId,
			email: mockUser.email,
			role: mockUser.role,
			tenantId: mockUser.tenantId,
			firstName: mockUser.firstName,
			lastName: mockUser.lastName,
			avatar: mockUser.avatar,
		});

		setCurrentTenant(mockTenant);
	}, [setUser, setCurrentTenant]);

	return null;
}
