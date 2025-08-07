"use client";

import { StoreInitializer } from "./store-initializer";
import { ThemeProvider } from "./theme-provider";
import { Toaster } from "./ui/sonner";

export default function Providers({ children }: { children: React.ReactNode }) {
	return (
		<ThemeProvider
			attribute="class"
			defaultTheme="light"
			enableSystem={false}
			disableTransitionOnChange
		>
			<StoreInitializer />
			{children}
			<Toaster richColors />
		</ThemeProvider>
	);
}
