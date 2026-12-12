import type { Metadata } from "next";
import SiteTracker from "@/components/SiteTracker";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/inter";
import "@fontsource/bebas-neue";
import "@fontsource-variable/caveat";
import "@fontsource/instrument-serif";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/unbounded";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import HideOnScroll from "@/components/HideOnScroll";

export const metadata: Metadata = {
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  title: "Signal",
  description:
    "Signal: trends, tools, research, and projects from the cybersecurity community.",
  // served from public/site-icon.png
  icons: {
    icon: [{ url: "/site-icon.png", type: "image/png", sizes: "512x512" }],
    shortcut: "/site-icon.png",
    apple: "/site-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col bg-bg text-tx">
        <SiteTracker />
        <HideOnScroll>
          <Header />
        </HideOnScroll>
        {children}
        <Footer />
        <CommandPalette />
      </body>
    </html>
  );
}