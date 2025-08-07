import { create } from "zustand";
import type { Notification, UIState } from "@/types/ui";

interface UIActions {
	toggleSidebar: () => void;
	setSidebarCollapsed: (collapsed: boolean) => void;
	setActiveModal: (modal: string | null) => void;
	addNotification: (
		notification: Omit<Notification, "id" | "timestamp" | "read">,
	) => void;
	markNotificationRead: (notificationId: string) => void;
	removeNotification: (notificationId: string) => void;
	clearNotifications: () => void;
	setTheme: (theme: "light" | "dark") => void;
	setLoading: (loading: boolean) => void;
}

type UIStore = UIState & UIActions;

export const useUIStore = create<UIStore>((set, get) => ({
	// Initial state
	sidebarCollapsed: false,
	activeModal: null,
	notifications: [],
	theme: "light",
	isLoading: false,

	// Actions
	toggleSidebar: () =>
		set((state) => ({
			sidebarCollapsed: !state.sidebarCollapsed,
		})),

	setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),

	setActiveModal: (activeModal) => set({ activeModal }),

	addNotification: (notificationData) => {
		const notification: Notification = {
			...notificationData,
			id: `notification_${Date.now()}_${Math.random()}`,
			timestamp: new Date(),
			read: false,
		};

		set((state) => ({
			notifications: [notification, ...state.notifications],
		}));

		// Auto-remove success notifications after 5 seconds
		if (notificationData.type === "success") {
			setTimeout(() => {
				get().removeNotification(notification.id);
			}, 5000);
		}
	},

	markNotificationRead: (notificationId) =>
		set((state) => ({
			notifications: state.notifications.map((notification) =>
				notification.id === notificationId
					? { ...notification, read: true }
					: notification,
			),
		})),

	removeNotification: (notificationId) =>
		set((state) => ({
			notifications: state.notifications.filter(
				(notification) => notification.id !== notificationId,
			),
		})),

	clearNotifications: () => set({ notifications: [] }),

	setTheme: (theme) => {
		set({ theme });
		// Persist theme preference to localStorage
		if (typeof window !== "undefined") {
			localStorage.setItem("shortpoint-theme", theme);
		}
	},

	setLoading: (isLoading) => set({ isLoading }),
}));

// Helper function to show toast notifications
export const showNotification = (
	type: Notification["type"],
	title: string,
	message: string,
	actionUrl?: string,
) => {
	useUIStore.getState().addNotification({
		type,
		title,
		message,
		actionUrl,
	});
};
