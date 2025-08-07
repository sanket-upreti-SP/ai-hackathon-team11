import { AuthGuard } from "@/components/auth/auth-guard";
import { SiteLayout } from "@/components/layout/site-layout";

export default function SiteLayoutWrapper({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<AuthGuard requireAuth={true} redirectTo="/login">
			<SiteLayout>{children}</SiteLayout>
		</AuthGuard>
	);
}
