import { create } from "zustand";
import type { AuthState, AuthUser } from "@/types/auth";

interface AuthActions {
	setUser: (user: AuthUser | null) => void;
	setLoading: (loading: boolean) => void;
	setError: (error: string | null) => void;
	login: (email: string, password: string) => Promise<void>;
	logout: () => void;
	clearError: () => void;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>((set, _get) => ({
	// Initial state
	user: null,
	isLoading: false,
	isAuthenticated: false,
	error: null,

	// Actions
	setUser: (user) =>
		set({
			user,
			isAuthenticated: !!user,
			error: null,
		}),

	setLoading: (isLoading) => set({ isLoading }),

	setError: (error) => set({ error, isLoading: false }),

	clearError: () => set({ error: null }),

	// Mock login function - will be replaced with Clerk integration
	login: async (email: string, _password: string) => {
		set({ isLoading: true, error: null });

		try {
			// Simulate API call delay
			await new Promise((resolve) => setTimeout(resolve, 1000));

			// Mock successful login
			const mockUser: AuthUser = {
				id: "1",
				clerkId: "clerk_123",
				email,
				role: "ADMIN",
				tenantId: "tenant_1",
				firstName: "John",
				lastName: "Doe",
				avatar: undefined,
			};

			set({
				user: mockUser,
				isAuthenticated: true,
				isLoading: false,
				error: null,
			});
		} catch (_error) {
			set({
				error: "Login failed. Please try again.",
				isLoading: false,
			});
		}
	},

	logout: () =>
		set({
			user: null,
			isAuthenticated: false,
			error: null,
		}),
}));
