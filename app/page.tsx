import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

// Render on every request. The site runs on Cloudflare without an ISR cache set
// up, so a timed "revalidate" page can 404 there.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Signal",
  description:
    "Trends, tools, ports and projects from the people building and breaking security. Curated and written by the community.",
};

export default HomePage;