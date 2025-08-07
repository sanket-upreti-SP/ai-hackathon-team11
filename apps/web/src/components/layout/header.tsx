"use client";

import { Bell, Search, User } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/stores/auth-store";
import { useUIStore } from "@/stores/ui-store";

export function Header() {
	const { user, logout } = useAuthStore();
	const { notifications } = useUIStore();

	const unreadNotifications = notifications.filter((n) => !n.read).length;

	return (
		<header className="h-[60px] flex-shrink-0 border-shortpoint-border border-b bg-white">
			<div className="flex h-full items-center justify-between px-6">
				{/* Left Section - Empty or Logo */}
				<div className="flex items-center">
					{/* Empty for now - matches dashboard.svg */}
				</div>

				{/* Center Section - Search Bar (400px width from dashboard.svg) */}
				<div className="flex justify-center">
					<div className="relative w-[400px]">
						<Search className="-translate-y-1/2 absolute top-1/2 left-4 h-4 w-4 transform text-gray-400" />
						<Input
							type="search"
							placeholder="Search..."
							className="h-[40px] w-full rounded-md border border-gray-200 bg-white pr-4 pl-12 focus:border-shortpoint-primary focus:outline-none"
						/>
					</div>
				</div>

				{/* Right Section - Notifications + User Avatar */}
				<div className="flex items-center space-x-4">
					{/* Notifications Bell */}
					<div className="relative">
						<Button
							variant="ghost"
							size="sm"
							className="h-10 w-10 p-0 hover:bg-gray-100"
						>
							<Bell className="h-5 w-5 text-gray-600" />
							{unreadNotifications > 0 && (
								<span className="-top-1 -right-1 absolute flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white text-xs">
									{unreadNotifications > 9 ? "9+" : unreadNotifications}
								</span>
							)}
						</Button>
					</div>

					{/* User Avatar - matches dashboard.svg dimensions */}
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button
								variant="ghost"
								className="h-[44px] w-[44px] rounded-full p-0 hover:bg-gray-100"
							>
								{user?.avatar ? (
									<Image
										src={user.avatar}
										alt={user.firstName || "User"}
										width={44}
										height={44}
										className="h-[44px] w-[44px] rounded-full border border-gray-200 object-cover"
									/>
								) : (
									<div className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-gray-200 bg-shortpoint-primary">
										<User className="h-5 w-5 text-white" />
									</div>
								)}
							</Button>
						</DropdownMenuTrigger>

						<DropdownMenuContent align="end" className="w-56">
							<DropdownMenuLabel>
								<div>
									<div className="font-medium">
										{user?.firstName} {user?.lastName}
									</div>
									<div className="font-normal text-shortpoint-text-subtle text-xs">
										{user?.email}
									</div>
								</div>
							</DropdownMenuLabel>

							<DropdownMenuSeparator />

							<DropdownMenuItem>
								<User className="mr-2 h-4 w-4" />
								Profile Settings
							</DropdownMenuItem>

							<DropdownMenuItem>
								<Bell className="mr-2 h-4 w-4" />
								Notifications
							</DropdownMenuItem>

							<DropdownMenuSeparator />

							<DropdownMenuItem
								onClick={logout}
								className="text-red-600 focus:text-red-600"
							>
								Sign Out
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				</div>
			</div>
		</header>
	);
}
