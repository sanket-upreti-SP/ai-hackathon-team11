"use client";

import { LogOut, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore } from "@/stores/auth-store";

export function Header() {
	const { user, logout } = useAuthStore();
	const router = useRouter();

	const handleLogout = () => {
		logout();
		router.push("/login");
	};

	return (
		<header className="h-[60px] flex-shrink-0 border-shortpoint-border border-b bg-white">
			<div className="flex h-full items-center justify-between px-6">
				{/* Left Section - Empty or Logo */}
				<div className="flex items-center">
					{/* Empty for now - matches dashboard.svg */}
				</div>

				{/* Right Section - Notifications + User Avatar */}
				<div className="flex items-center space-x-4">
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

							<DropdownMenuItem asChild>
								<Link href="/dashboard/profile">
									<User className="mr-2 h-4 w-4" />
									Account
								</Link>
							</DropdownMenuItem>

							<DropdownMenuSeparator />

							<DropdownMenuItem
								onClick={handleLogout}
								className="text-red-600 focus:text-red-600"
							>
								<LogOut className="mr-2 h-4 w-4" />
								Sign Out
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				</div>
			</div>
		</header>
	);
}
