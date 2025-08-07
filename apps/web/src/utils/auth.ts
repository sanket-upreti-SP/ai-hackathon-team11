import type {
	AuthSession,
	LoginCredentials,
	SignupData,
	StoredUser,
	User,
} from "@/types/auth";

const USERS_KEY = "shortpoint_users";
const SESSION_KEY = "shortpoint_session";

// Default admin user for demo
const DEFAULT_USER: StoredUser = {
	id: "user_admin_default",
	email: "admin@shortpoint.com",
	firstName: "Admin",
	lastName: "User",
	role: "admin",
	password: "shortpoint123",
	createdAt: new Date("2024-01-01"),
};

// Initialize localStorage with default user if empty
export const initializeAuth = (): void => {
	if (typeof window === "undefined") return;

	const existingUsers = getStoredUsers();
	if (existingUsers.length === 0) {
		localStorage.setItem(USERS_KEY, JSON.stringify([DEFAULT_USER]));
	}
};

// Get all stored users
export const getStoredUsers = (): StoredUser[] => {
	if (typeof window === "undefined") return [];

	try {
		const users = localStorage.getItem(USERS_KEY);
		return users ? JSON.parse(users) : [];
	} catch (error) {
		console.error("Error reading users from localStorage:", error);
		return [];
	}
};

// Store a new user
export const storeUser = (userData: SignupData): StoredUser => {
	const users = getStoredUsers();

	// Check if user already exists
	const existingUser = users.find(
		(user) => user.email.toLowerCase() === userData.email.toLowerCase(),
	);
	if (existingUser) {
		throw new Error("User with this email already exists");
	}

	// Create new user
	const newUser: StoredUser = {
		id: `user_${Date.now()}`,
		email: userData.email,
		firstName: userData.firstName,
		lastName: userData.lastName,
		role: "user",
		password: userData.password,
		createdAt: new Date(),
	};

	// Add to users array and save
	users.push(newUser);
	localStorage.setItem(USERS_KEY, JSON.stringify(users));

	return newUser;
};

// Authenticate user
export const authenticateUser = (
	credentials: LoginCredentials,
): User | null => {
	const users = getStoredUsers();
	const user = users.find(
		(u) =>
			u.email.toLowerCase() === credentials.email.toLowerCase() &&
			u.password === credentials.password,
	);

	if (!user) return null;

	// Return user without password
	const { password: _password, ...userWithoutPassword } = user;
	return userWithoutPassword;
};

// Set user session
export const setUserSession = (user: User): void => {
	if (typeof window === "undefined") return;

	const session: AuthSession = {
		userId: user.id,
		email: user.email,
		timestamp: Date.now(),
	};

	localStorage.setItem(SESSION_KEY, JSON.stringify(session));
};

// Get current session
export const getUserSession = (): AuthSession | null => {
	if (typeof window === "undefined") return null;

	try {
		const session = localStorage.getItem(SESSION_KEY);
		if (!session) return null;

		const parsedSession: AuthSession = JSON.parse(session);

		// Check if session is expired (24 hours)
		const twentyFourHours = 24 * 60 * 60 * 1000;
		if (Date.now() - parsedSession.timestamp > twentyFourHours) {
			clearUserSession();
			return null;
		}

		return parsedSession;
	} catch (error) {
		console.error("Error reading session from localStorage:", error);
		return null;
	}
};

// Get user by session
export const getUserBySession = (): User | null => {
	const session = getUserSession();
	if (!session) return null;

	const users = getStoredUsers();
	const user = users.find((u) => u.id === session.userId);

	if (!user) {
		clearUserSession();
		return null;
	}

	// Return user without password
	const { password: _password, ...userWithoutPassword } = user;
	return userWithoutPassword;
};

// Clear user session
export const clearUserSession = (): void => {
	if (typeof window === "undefined") return;
	localStorage.removeItem(SESSION_KEY);
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
	return getUserSession() !== null;
};
