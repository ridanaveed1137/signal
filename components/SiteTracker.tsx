"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";

const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit/i;

function send(kind: "visit" | "scroll", page: string) {
  supabase.rpc("track_site_view", { p_kind: kind, p_page: page }).then(
    () => {},
    () => {}
  );
}

// Counts one visit per browser session (when the site is opened) and one
// "scroll" per session the first time the visitor scrolls. Own data in
// Supabase, nothing to do with Cloudflare analytics.
export default function SiteTracker() {
  const path = usePathname();

  useEffect(() => {
    if (BOT.test(navigator.userAgent) || (navigator as Navigator).webdriver) return;
    if (path.startsWith("/admin")) return;

    let seen = false;
    try {
      seen = !!sessionStorage.getItem("sig:visit");
      if (!seen) sessionStorage.setItem("sig:visit", "1");
    } catch {}
    if (!seen) send("visit", path);

    let scrolled = false;
    try {
      scrolled = !!sessionStorage.getItem("sig:scroll");
    } catch {}
    if (scrolled) return;

    const onScroll = () => {
      if (window.scrollY < 200) return;
      window.removeEventListener("scroll", onScroll);
      try {
        sessionStorage.setItem("sig:scroll", "1");
      } catch {}
      send("scroll", path);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  return null;
}
