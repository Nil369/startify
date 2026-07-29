import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { AppToaster } from "@/components/toaster";
import { ScrollToTop } from "@/components/scroll-to-top";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: {
		default: "Startify",
		template: "%s | Startify",
	},
	metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
	description:
		"Startify is the business operating system for modern teams building websites, CRM workflows, bookings, invoices, and analytics in one place.",
	applicationName: "Startify",
	keywords: ["SaaS", "CRM", "bookings", "invoices", "analytics", "website builder"],
	creator: "Startify",
	authors: [{ name: "Startify" }],
	icons: {
		icon: "/favicon/startify_logo_192x192.png",
		apple: "/favicon/startify_logo_192x192.png",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans")}
			suppressHydrationWarning
		>
			<body className="min-h-screen flex flex-col bg-background text-foreground">
				<ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
					{children}
					<AppToaster />
					<ScrollToTop />
				</ThemeProvider>
			</body>
		</html>
	);
}
