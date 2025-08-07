import { AuthGuard } from "@/components/auth/auth-guard";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { SiteLayout } from "@/components/layout/site-layout";

export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<AuthGuard requireAuth={true} redirectTo="/login">
			<DashboardLayout>{children}</DashboardLayout>
		</AuthGuard>
	);
}
