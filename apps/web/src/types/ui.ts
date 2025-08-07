export interface UIState {
	sidebarCollapsed: boolean;
	activeModal: string | null;
	notifications: Notification[];
	theme: "light" | "dark";
	isLoading: boolean;
}

export interface Notification {
	id: string;
	type: "success" | "error" | "warning" | "info";
	title: string;
	message: string;
	timestamp: Date;
	read: boolean;
	actionUrl?: string;
}

export interface Modal {
	id: string;
	type:
		| "create-site"
		| "edit-site"
		| "delete-site"
		| "user-settings"
		| "confirm";
	title: string;
	data?: Record<string, unknown>;
}

export interface BreadcrumbItem {
	label: string;
	href?: string;
	active?: boolean;
}

export type ViewMode = "cards" | "list" | "table";
