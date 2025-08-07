import { AuthGuard } from "@/components/auth/auth-guard";
import { DashboardLayout } from "@/components/layout/dashboard-layout";

export default function DashboardLayoutWrapper({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<AuthGuard requireAuth={true} redirectTo="/login">
			<DashboardLayout>{children}</DashboardLayout>
		</AuthGuard>
	);
}
