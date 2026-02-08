import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { CRMProvider } from "@/lib/crm-store";
import { Nav } from "@/components/nav";
import { DemoBanner } from "@/components/demo-banner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI CRM Assistant",
  description:
    "Manage contacts, track deals, and let AI handle lead scoring and follow-ups.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <CRMProvider>
            <DemoBanner />
            <Nav />
            <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
          </CRMProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
