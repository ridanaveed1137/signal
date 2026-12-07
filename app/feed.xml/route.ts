import { supabase } from "@/lib/supabase";

export const revalidate = 3600;

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export async function GET() {
  const { data } = await supabase
    .from("posts")
    .select("slug, title, summary, created_at")
    .order("created_at", { ascending: false })
    .limit(50);

  const posts = data ?? [];

  const items = posts
    .map(
      (p) => `<item>
<title>${esc(p.title ?? "")}</title>
<link>https://ridasec.com/post/${p.slug}</link>
<guid>https://ridasec.com/post/${p.slug}</guid>
<pubDate>${new Date(p.created_at).toUTCString()}</pubDate>
<description>${esc(p.summary ?? "")}</description>
</item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
<title>Signal</title>
<link>https://ridasec.com</link>
<description>Trends, tools, ports and projects from the people building and breaking security.</description>
${items}
</channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}