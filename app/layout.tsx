import "./globals.css";
import type { Metadata } from "next";
// import Footer from "./ui/footer/Footer";
import NextTopLoader from 'nextjs-toploader';
import { SettingsProvider } from "./utils/providers/SettingsProvider";
import { getSiteSettings } from "./lib/settings";

export const metadata: Metadata = {
	title: {
		template: "%s | Kaktoos Tour",
		default: "Kaktoos Tour"
	}
}

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const settings = await getSiteSettings();
	return (
		<html lang="fa" dir="rtl" className="w-screen overflow-x-hidden">
			<body
				className={`subpixel-antialiased overflow-x-hidden w-full`}
			>
				<NextTopLoader color="#173F29" />
				<SettingsProvider settings={settings}>
					{children}
				</SettingsProvider>
			</body>
		</html>
	);
}
