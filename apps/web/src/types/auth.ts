export interface AuthUser {
	id: string;
	clerkId: string;
	email: string;
	role: "ADMIN" | "NORMAL";
	tenantId: string;
	firstName?: string;
	lastName?: string;
	avatar?: string;
}

export interface AuthState {
	user: AuthUser | null;
	isLoading: boolean;
	isAuthenticated: boolean;
	error: string | null;
}

export interface LoginCredentials {
	email: string;
	password: string;
}

export interface RegisterCredentials {
	email: string;
	password: string;
	firstName: string;
	lastName: string;
}
