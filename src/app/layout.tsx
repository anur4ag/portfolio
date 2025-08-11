import type { Metadata } from "next";
import { Fira_Code } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { loadSiteData } from "@/lib/data";

const fira = Fira_Code({
  variable: "--font-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const site = loadSiteData();
  return {
    title: `${site.meta.name} — ${site.meta.title}`,
    description: site.meta.tagline,
  } satisfies Metadata;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = loadSiteData();
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${fira.variable} antialiased`}>
        <style>{`:root{--bg:${site.meta.theme.colors.bg};--fg:#e6edf3;--accent:${site.meta.theme.colors.accent};--muted:${site.meta.theme.colors.muted};}`}</style>
        <ThemeProvider defaultTheme={site.meta.theme.default}>{children}</ThemeProvider>
      </body>
    </html>
  );
}
