import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ARTICLES, getArticle } from "@/lib/learn";

const wrap = "mx-auto w-full max-w-7xl px-5";
const serif = {
  fontFamily: "'Instrument Serif', Georgia, 'Times New Roman', serif",
} as const;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return { title: a.title, description: a.summary };
}

export default async function LearnPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const i = ARTICLES.findIndex((x) => x.slug === a.slug);
  const next = ARTICLES[i + 1];

  return (
    <main className="flex-1">
      <article className={`${wrap} py-12 md:py-20`}>
        <Link href="/#start" className="mo transition-opacity hover:opacity-70">
          ← Back to the beginner guide
        </Link>

        <header className="mt-8 border-b border-paper/30 pb-10">
          <p className="mo text-ac">
            ({a.kicker}) · {a.minutes} min read
          </p>
          <h1
            style={serif}
            className="mt-4 max-w-[18ch] text-[clamp(44px,7vw,110px)] leading-[0.92]"
          >
            {a.title}
          </h1>
          <p className="mt-6 max-w-[56ch] text-mu md:text-lg">{a.summary}</p>
        </header>

        <div className="mt-10 max-w-[68ch] space-y-5 text-[17px] leading-relaxed">
          {a.blocks.map((b, n) => {
            if (b.t === "h")
              return (
                <h2
                  key={n}
                  style={serif}
                  className="!mt-12 text-[clamp(28px,3.4vw,44px)] leading-[1]"
                >
                  {b.text}
                </h2>
              );
            if (b.t === "ul")
              return (
                <ul key={n} className="space-y-3 text-mu">
                  {b.items.map((it) => (
                    <li key={it} className="flex gap-3">
                      <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-ac" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              );
            if (b.t === "tip")
              return (
                <div
                  key={n}
                  className="rounded-2xl border border-ac/60 p-5 text-base"
                >
                  <span className="mo mb-2 block text-ac">(Try this)</span>
                  {b.text}
                </div>
              );
            if (b.t === "code")
              return (
                <pre
                  key={n}
                  className="overflow-x-auto rounded-xl border border-paper/20 bg-paper/5 p-4 font-mono text-sm"
                >
                  <code>{b.text}</code>
                </pre>
              );
            return (
              <p key={n} className="text-mu">
                {b.text}
              </p>
            );
          })}
        </div>

        <div className="mt-16 border-t border-paper/30 pt-10">
          <p className="mo">(Next up)</p>
          {next ? (
            <Link href={`/learn/${next.slug}`} className="group mt-4 block">
              <span className="mo text-ac">{next.kicker}</span>
              <span
                style={serif}
                className="mt-2 block text-[clamp(32px,4.4vw,64px)] leading-[0.98] group-hover:text-ac"
              >
                {next.title}
              </span>
              <span className="mo mt-4 block transition-transform group-hover:translate-x-1">
                Read →
              </span>
            </Link>
          ) : (
            <Link href="/ports" className="group mt-4 block">
              <span className="mo text-ac">Step 01 of the path</span>
              <span
                style={serif}
                className="mt-2 block text-[clamp(32px,4.4vw,64px)] leading-[0.98] group-hover:text-ac"
              >
                Now meet the doors: networks and ports.
              </span>
              <span className="mo mt-4 block transition-transform group-hover:translate-x-1">
                Browse the ports →
              </span>
            </Link>
          )}
        </div>
      </article>
    </main>
  );
}
