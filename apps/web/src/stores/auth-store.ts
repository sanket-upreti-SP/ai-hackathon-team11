import { create } from "zustand";
import type { AuthState, LoginCredentials, User } from "@/types/auth";
import {
	authenticateUser,
	clearUserSession,
	getUserBySession,
	setUserSession,
} from "@/utils/auth";

interface AuthActions {
	login: (credentials: LoginCredentials) => Promise<User>;
	logout: () => void;
	checkAuth: () => User | null;
	setUser: (user: User | null) => void;
	setIsAuthenticated: (isAuthenticated: boolean) => void;
	setIsLoading: (isLoading: boolean) => void;
	setError: (error: string | null) => void;
	clearError: () => void;
}

interface AuthStore extends AuthState, AuthActions {
	error: string | null;
}

export const useAuthStore = create<AuthStore>((set, _get) => ({
	// Initial state
	user: null,
	isAuthenticated: false,
	isLoading: false,
	error: null,

	// Actions
	login: async (credentials: LoginCredentials) => {
		set({ isLoading: true, error: null });
		try {
			const user = authenticateUser(credentials);

			if (!user) {
				throw new Error("Invalid email or password");
			}

			// Set session
			setUserSession(user);

			set({
				user,
				isAuthenticated: true,
				isLoading: false,
				error: null,
			});

			return user;
		} catch (error) {
			const errorMessage =
				error instanceof Error ? error.message : "Login failed";
			set({
				user: null,
				isAuthenticated: false,
				isLoading: false,
				error: errorMessage,
			});
			throw error;
		}
	},

	logout: () => {
		clearUserSession();
		set({
			user: null,
			isAuthenticated: false,
			isLoading: false,
			error: null,
		});
	},

	checkAuth: () => {
		const user = getUserBySession();
		set({
			user,
			isAuthenticated: !!user,
			isLoading: false,
		});
		return user;
	},

	setUser: (user: User | null) => {
		set({
			user,
			isAuthenticated: !!user,
			error: null,
		});
	},

	setIsAuthenticated: (isAuthenticated: boolean) => {
		set({ isAuthenticated });
	},

	setIsLoading: (isLoading: boolean) => {
		set({ isLoading });
	},

	setError: (error: string | null) => {
		set({ error, isLoading: false });
	},

	clearError: () => {
		set({ error: null });
	},
}));
