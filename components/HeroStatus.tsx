"use client";
import { useEffect, useState } from "react";

// Thin "system status" bar at the very top of the homepage hero.
export default function HeroStatus({ posts }: { posts: number }) {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mo flex items-center justify-between gap-4 border-b border-paper/25 px-5 py-3">
      <span className="flex min-w-0 items-center gap-3">
        <span className="flex items-center gap-2 text-ac">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ac opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-ac" />
          </span>
          Sys_online
        </span>
        <span className="hidden truncate sm:inline">
          Loc: community_feed · {posts} signals indexed
        </span>
      </span>
      <span className="tabular-nums">{time}</span>
    </div>
  );
}