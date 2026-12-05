import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

// Render on every request (the site runs on Cloudflare without an ISR cache).
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Signal",
  description:
    "Trends, tools, ports and projects from the people building and breaking security. Curated and written by the community.",
};

export default async function Page() {
  return <HomePage />;
}