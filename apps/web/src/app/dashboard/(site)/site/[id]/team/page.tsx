"use client";

import { Crown, Plus, Search, Shield, User, UserPlus } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

// Mock team data
const mockTeamMembers = [
	{
		id: "1",
		name: "John Smith",
		email: "john.smith@company.com",
		role: "admin",
		avatar: "/api/avatars/1",
		joinedAt: new Date("2024-01-01"),
		lastActive: new Date("2024-01-20"),
	},
	{
		id: "2",
		name: "Sarah Johnson",
		email: "sarah.johnson@company.com",
		role: "member",
		avatar: "/api/avatars/2",
		joinedAt: new Date("2024-01-05"),
		lastActive: new Date("2024-01-19"),
	},
	{
		id: "3",
		name: "Mike Davis",
		email: "mike.davis@company.com",
		role: "member",
		avatar: "/api/avatars/3",
		joinedAt: new Date("2024-01-10"),
		lastActive: new Date("2024-01-18"),
	},
];

export default function TeamPage() {
	const [teamMembers, _setTeamMembers] = useState(mockTeamMembers);
	const [searchTerm, setSearchTerm] = useState("");
	const [roleFilter, setRoleFilter] = useState("all");

	const filteredMembers = teamMembers.filter((member) => {
		const matchesSearch =
			member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
			member.email.toLowerCase().includes(searchTerm.toLowerCase());
		const matchesRole = roleFilter === "all" || member.role === roleFilter;
		return matchesSearch && matchesRole;
	});

	const formatDate = (date: Date) => {
		return new Intl.DateTimeFormat("en-US", {
			month: "short",
			day: "numeric",
			year: "numeric",
		}).format(date);
	};

	const getRoleIcon = (role: string) => {
		switch (role) {
			case "admin":
				return <Crown className="h-4 w-4" />;
			case "member":
				return <User className="h-4 w-4" />;
			default:
				return <Shield className="h-4 w-4" />;
		}
	};

	const getRoleBadge = (role: string) => {
		const variants = {
			admin: "default",
			member: "secondary",
		} as const;

		return (
			<Badge variant={variants[role as keyof typeof variants]}>
				{role.charAt(0).toUpperCase() + role.slice(1)}
			</Badge>
		);
	};

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex items-center justify-between">
				<div>
					<h1 className="font-bold text-2xl text-shortpoint-text-primary">
						Site Team
					</h1>
					<p className="text-shortpoint-text-subtle">
						Manage team members and permissions
					</p>
				</div>
				<Button>
					<UserPlus className="mr-2 h-4 w-4" />
					Invite Member
				</Button>
			</div>

			{/* Team Stats */}
			<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
				<Card>
					<CardContent className="p-6">
						<div className="flex items-center space-x-3">
							<div className="rounded-lg bg-shortpoint-light p-2">
								<User className="h-6 w-6 text-shortpoint-primary" />
							</div>
							<div>
								<div className="font-bold text-2xl text-shortpoint-text-primary">
									{teamMembers.length}
								</div>
								<div className="text-shortpoint-text-subtle text-sm">
									Total Members
								</div>
							</div>
						</div>
					</CardContent>
				</Card>
				<Card>
					<CardContent className="p-6">
						<div className="flex items-center space-x-3">
							<div className="rounded-lg bg-shortpoint-light p-2">
								<Crown className="h-6 w-6 text-shortpoint-primary" />
							</div>
							<div>
								<div className="font-bold text-2xl text-shortpoint-text-primary">
									{teamMembers.filter((m) => m.role === "admin").length}
								</div>
								<div className="text-shortpoint-text-subtle text-sm">
									Admins
								</div>
							</div>
						</div>
					</CardContent>
				</Card>
				<Card>
					<CardContent className="p-6">
						<div className="flex items-center space-x-3">
							<div className="rounded-lg bg-shortpoint-light p-2">
								<Shield className="h-6 w-6 text-shortpoint-primary" />
							</div>
							<div>
								<div className="font-bold text-2xl text-shortpoint-text-primary">
									{teamMembers.filter((m) => m.role === "member").length}
								</div>
								<div className="text-shortpoint-text-subtle text-sm">
									Members
								</div>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>

			{/* Filters */}
			<Card>
				<CardContent className="p-4">
					<div className="flex items-center space-x-4">
						<div className="flex-1">
							<div className="relative">
								<Search className="-translate-y-1/2 absolute top-1/2 left-3 h-4 w-4 transform text-shortpoint-text-placeholder" />
								<Input
									placeholder="Search team members..."
									value={searchTerm}
									onChange={(e) => setSearchTerm(e.target.value)}
									className="pl-10"
								/>
							</div>
						</div>
						<div className="w-48">
							<Select value={roleFilter} onValueChange={setRoleFilter}>
								<SelectTrigger>
									<SelectValue placeholder="Filter by role" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="all">All Roles</SelectItem>
									<SelectItem value="admin">Admin</SelectItem>
									<SelectItem value="member">Member</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</div>
				</CardContent>
			</Card>

			{/* Team Members List */}
			<Card>
				<CardHeader>
					<CardTitle>Team Members ({filteredMembers.length})</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="space-y-4">
						{filteredMembers.map((member) => (
							<div
								key={member.id}
								className="flex items-center justify-between rounded-lg border border-shortpoint-border p-4"
							>
								<div className="flex items-center space-x-4">
									<div className="flex h-10 w-10 items-center justify-center rounded-full bg-shortpoint-light">
										{getRoleIcon(member.role)}
									</div>
									<div>
										<div className="font-medium text-shortpoint-text-primary">
											{member.name}
										</div>
										<div className="text-shortpoint-text-subtle text-sm">
											{member.email}
										</div>
									</div>
								</div>

								<div className="flex items-center space-x-4">
									<div className="text-right">
										<div className="text-shortpoint-text-subtle text-sm">
											Joined {formatDate(member.joinedAt)}
										</div>
										<div className="text-shortpoint-text-placeholder text-xs">
											Last active {formatDate(member.lastActive)}
										</div>
									</div>
									{getRoleBadge(member.role)}
									<Button variant="ghost" size="sm">
										<Plus className="h-4 w-4" />
									</Button>
								</div>
							</div>
						))}
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
