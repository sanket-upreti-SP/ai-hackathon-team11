export interface User {
	id: string;
	email: string;
	firstName: string;
	lastName: string;
	avatar?: string;
	role: "admin" | "user";
	createdAt: Date;
}

export interface LoginCredentials {
	email: string;
	password: string;
}

export interface SignupData {
	firstName: string;
	lastName: string;
	email: string;
	password: string;
	confirmPassword: string;
	acceptTerms: boolean;
}

export interface AuthState {
	user: User | null;
	isAuthenticated: boolean;
	isLoading: boolean;
}

export interface StoredUser extends User {
	password: string; // Only stored locally for demo purposes
}

export interface AuthSession {
	userId: string;
	email: string;
	timestamp: number;
}
