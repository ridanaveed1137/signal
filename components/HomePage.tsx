import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { TOPICS } from "@/lib/topics";
import { FIELD_NOTES } from "@/lib/fieldNotes";
import type { Post } from "@/lib/types";
import IntelFeed, { type FeedEvent } from "@/components/IntelFeed";
import TopicDial from "@/components/TopicDial";
import Visual from "@/components/Visual";
import ToolFeature from "@/components/story/ToolFeature";
import { colorFor, labelFor, readMinutes, stamp } from "@/lib/editorial";
import ArchiveList from "@/components/ArchiveList";
import HeroScene from "@/components/HeroScene";
import HeroStatus from "@/components/HeroStatus";
import Reveal from "@/components/Reveal";
import ExploreIntel from "@/components/ExploreIntel";

const wrap = "mx-auto w-full max-w-7xl px-5";

// serif used only for editorial article headlines (already loaded in layout.tsx)
const serif = {
  fontFamily: "'Instrument Serif', Georgia, 'Times New Roman', serif",
} as const;

// image treatment shared by every article picture: greyscale until hovered
const img =
  "overflow-hidden [&_svg]:h-full [&_svg]:w-full [&_svg]:object-cover [&_svg]:grayscale [&_svg]:transition-[filter,transform] [&_svg]:duration-700 group-hover:[&_svg]:scale-105 group-hover:[&_svg]:grayscale-0";

function SectionHead({
  title,
  aside,
  index,
}: {
  title: string;
  aside?: string;
  index?: string;
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-3 border-b border-paper/30 pb-3">
      <h2 className="font-display text-[clamp(36px,7vw,110px)] uppercase leading-[0.85]">
        {index && <sup className="mo mr-3 align-top">({index})</sup>}
        {title}
      </h2>
      {aside && <span className="mo shrink-0">({aside})</span>}
    </div>
  );
}

function Meta({ post, className = "" }: { post: Post; className?: string }) {
  return (
    <p className={`mo flex flex-wrap items-center gap-x-3 gap-y-1 ${className}`}>
      <span className="flex items-center gap-2">
        <span
          className="h-2 w-2 rounded-full"
          style={{ background: colorFor(post) }}
        />
        {labelFor(post)}
      </span>
      <span>{stamp(post.created_at)}</span>
      <span>{readMinutes(post.body)} min read</span>
    </p>
  );
}

function Story({ post, tall = false }: { post: Post; tall?: boolean }) {
  return (
    <Link
      href={`/post/${post.slug}`}
      className="group flex min-w-0 flex-col gap-4"
    >
      <div
        className={`${img} border border-paper/25 ${
          tall ? "aspect-[4/5]" : "aspect-[16/10]"
        }`}
      >
        <Visual post={post} />
      </div>
      <Meta post={post} className="text-mu" />
      <h3
        style={serif}
        className="text-[clamp(26px,2.6vw,38px)] leading-[1.02] [overflow-wrap:anywhere] group-hover:underline group-hover:decoration-ac group-hover:underline-offset-4"
      >
        {post.title}
      </h3>
      {post.summary && (
        <p className="line-clamp-3 max-w-[48ch] text-sm text-mu">
          {post.summary}
        </p>
      )}
      <span className="mo text-ac transition-transform group-hover:translate-x-1">
        Read article →
      </span>
    </Link>
  );
}

const TYPE_PREFIX = {
  trends: "trend",
  tools: "tool",
  ports: "port",
  projects: "project",
} as const;

export default async function HomePage() {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .neq("type", "paper")
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) console.log(error);

  const list = (data ?? []) as Post[];

  const lead = list[0];
  const deskSide = list.slice(1, 3);
  const latest = list.slice(3, 11);
  const rest = list.slice(11);
  const tool = rest.find((p) => p.type === "tool");
  const archive = rest.filter((p) => p !== tool).slice(0, 12);

  // longest write-ups, excluding the cover story
  const deep = list
    .filter((p) => p !== lead && (p.body?.length ?? 0) > 0)
    .sort((a, b) => (b.body?.length ?? 0) - (a.body?.length ?? 0))
    .slice(0, 3);

  const events: FeedEvent[] = [
    { stamp: "SYNC", text: `ok · ${list.length} posts indexed` },
    ...list.slice(0, 12).map((p) => ({
      stamp: new Date(p.created_at)
        .toLocaleDateString("en-GB", { day: "2-digit", month: "short" })
        .toUpperCase(),
      text: `new ${p.type} indexed · ${p.title}`,
    })),
  ];

  const counts: Record<string, number> = {};
  list.forEach((p) => {
    if (p.topic) counts[p.topic] = (counts[p.topic] ?? 0) + 1;
  });

  const explore = (
    Object.keys(TYPE_PREFIX) as (keyof typeof TYPE_PREFIX)[]
  ).map((key) => {
    const matches = list.filter((p) =>
      String(p.type ?? "").toLowerCase().startsWith(TYPE_PREFIX[key])
    );
    return {
      key,
      href: `/${key}`,
      count: matches.length,
      latest: matches[0]?.title ?? null,
    };
  });

  return (
    <main className="flex-1 overflow-x-clip">
      {/* ------------- hero ------------- */}
      <section className="border-b border-paper/30">
        <HeroStatus posts={list.length} />

        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 lg:grid-cols-12">
          {/* left: copy */}
          <div className="flex flex-col justify-between gap-12 px-5 py-10 md:px-10 md:py-14 lg:col-span-5 lg:border-r lg:border-paper/25">
            <div className="inline-flex w-fit flex-col border border-paper/30 px-4 py-3">
              <span className="mo text-mu">Classification</span>
              <span className="mo mt-1 text-paper">
                Cybersecurity // Community
              </span>
            </div>

            <h1 className="font-display text-[clamp(52px,9vw,150px)] uppercase leading-[0.86] lg:text-[clamp(52px,6.6vw,120px)]">
              Find the
              <br />
              <span className="text-ac">signal</span>
              <br />
              in the noise
            </h1>

            <div>
              <p className="mo max-w-[46ch] normal-case leading-relaxed text-mu">
                Trends, tools, ports and projects from the people building and
                breaking security. Written up, reviewed and timestamped.
              </p>

              <div className="mt-8 grid max-w-md grid-cols-2 border border-paper/30">
                <Link
                  href="/trends"
                  className="mo px-4 py-4 text-center text-paper transition-colors hover:bg-paper hover:text-ink"
                >
                  Explore trends
                </Link>
                <Link
                  href="/submit"
                  className="mo border-l border-paper/30 px-4 py-4 text-center text-ac transition-colors hover:bg-ac hover:text-ink"
                >
                  Submit a post
                </Link>
              </div>

              <div className="mt-6 grid max-w-md grid-cols-3 gap-2">
                {[
                  ["Signals", String(list.length)],
                  ["Topics", String(TOPICS.length)],
                  ["Sections", "04"],
                ].map(([k, v]) => (
                  <div key={k} className="border border-paper/20 px-3 py-2">
                    <span className="mo block text-mu">{k}</span>
                    <span className="font-display text-2xl leading-none">
                      {v}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* right: illustration + featured signal (stacked, never overlapping) */}
          <div className="flex min-w-0 flex-col lg:col-span-7">
            <div className="relative min-h-[340px] flex-1 overflow-hidden sm:min-h-[420px]">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.14]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right,#f5efe3 1px,transparent 1px),linear-gradient(to bottom,#f5efe3 1px,transparent 1px)",
                  backgroundSize: "56px 56px",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(closest-side at 50% 55%, rgba(255,59,48,.28), rgba(255,59,48,0))",
                }}
              />

              {[
                "left-5 top-5 border-l border-t",
                "right-5 top-5 border-r border-t",
                "bottom-5 left-5 border-b border-l",
                "bottom-5 right-5 border-b border-r",
              ].map((c) => (
                <span
                  key={c}
                  aria-hidden="true"
                  className={`absolute h-5 w-5 border-paper/70 ${c}`}
                />
              ))}

              <div className="absolute inset-0 flex items-center justify-center px-6 py-10">
                <HeroScene className="h-auto w-full max-w-[720px]" />
              </div>

              <span className="mo absolute left-8 top-14 -rotate-6 rounded-full bg-paper px-4 py-2 text-ink">
                ● Live feed
              </span>
              <span className="mo absolute right-10 top-24 hidden rotate-6 rounded-full border border-paper/60 bg-bg/70 px-4 py-2 backdrop-blur sm:block">
                Ports // CVEs
              </span>
            </div>

            {lead && (
              <Link
                href={`/post/${lead.slug}`}
                className="group grid grid-cols-1 gap-5 border-t border-paper/25 bg-bg px-5 py-6 transition-colors duration-300 hover:bg-ac hover:text-ink md:grid-cols-[1fr_auto] md:items-end md:px-8"
              >
                <div className="min-w-0">
                  <p className="mo flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-ac group-hover:text-ink">
                      ● Featured signal
                    </span>
                    <span>{labelFor(lead)}</span>
                    <span>{stamp(lead.created_at)}</span>
                  </p>
                  <h2
                    style={serif}
                    className="mt-3 text-[clamp(28px,3.4vw,52px)] leading-[1] [overflow-wrap:anywhere]"
                  >
                    {lead.title}
                  </h2>
                  {lead.summary && (
                    <p className="mt-3 line-clamp-2 max-w-[60ch] text-sm opacity-75">
                      {lead.summary}
                    </p>
                  )}
                </div>
                <span className="mo inline-flex items-center gap-3 whitespace-nowrap">
                  Read article
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-current text-lg transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ------------- A · the signal desk ------------- */}
      {lead && (
        <Reveal>
          <section className={`${wrap} py-16 md:py-24`}>
            <SectionHead
              title="The signal desk"
              index="01"
              aside="Editor's picks"
            />
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
              {/* the investigation */}
              <Link
                href={`/post/${lead.slug}`}
                className="group flex min-w-0 flex-col gap-6 lg:col-span-8"
              >
                <div className={`${img} aspect-[16/9] border border-paper/25`}>
                  <Visual post={lead} big />
                </div>
                <Meta post={lead} className="text-mu" />
                <h3
                  style={serif}
                  className="max-w-[18ch] text-[clamp(40px,5.6vw,92px)] leading-[0.96] [overflow-wrap:anywhere] group-hover:underline group-hover:decoration-ac group-hover:decoration-2 group-hover:underline-offset-8"
                >
                  {lead.title}
                </h3>
                <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
                  {lead.summary && (
                    <p className="max-w-[56ch] text-base text-mu md:text-lg">
                      {lead.summary}
                    </p>
                  )}
                  <span className="mo whitespace-nowrap text-ac transition-transform group-hover:translate-x-1">
                    Read the investigation →
                  </span>
                </div>
                <p className="mo text-mu">By {lead.author_name}</p>
              </Link>

              {/* two supporting stories, staggered */}
              {deskSide.length > 0 && (
                <div className="flex flex-col gap-12 lg:col-span-4 lg:border-l lg:border-paper/25 lg:pl-10">
                  {deskSide.map((p, i) => (
                    <div key={p.id} className={i === 1 ? "lg:ml-6" : ""}>
                      <Story post={p} tall={i === 0} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </Reveal>
      )}

      {/* ------------- B · latest signals ------------- */}
      {latest.length > 0 && (
        <section className="border-t border-paper/30">
          <Reveal>
            <div className={`${wrap} py-14`}>
              <SectionHead
                title="Latest signals"
                index="02"
                aside={`${latest.length} stories`}
              />
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <ol className="min-w-0 lg:col-span-8">
                  {latest.map((p) => (
                    <li key={p.id} className="border-b border-paper/25">
                      <Link
                        href={`/post/${p.slug}`}
                        className="group grid grid-cols-1 gap-2 py-6 transition-all duration-300 hover:bg-paper/[0.05] md:grid-cols-[130px_1fr_auto] md:gap-6 md:px-3 md:hover:pl-5"
                      >
                        <div className="mo flex flex-row justify-between gap-2 text-mu md:flex-col md:justify-start">
                          <span>{stamp(p.created_at)}</span>
                          <span className="flex items-center gap-2">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ background: colorFor(p) }}
                            />
                            {labelFor(p)}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <h3
                            style={serif}
                            className="text-[clamp(24px,2.6vw,38px)] leading-[1.05] [overflow-wrap:anywhere]"
                          >
                            {p.title}
                          </h3>
                          {p.summary && (
                            <p className="mt-2 line-clamp-2 max-w-[62ch] text-sm text-mu">
                              {p.summary}
                            </p>
                          )}
                        </div>
                        <span className="mo hidden items-center gap-2 self-center text-ac transition-transform group-hover:translate-x-1 md:flex">
                          Read →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
                <aside className="min-w-0 lg:col-span-4">
                  <div className="lg:sticky lg:top-24">
                    <IntelFeed events={events} />
                  </div>
                </aside>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* ------------- C · explore the intelligence ------------- */}
      <section className="border-t border-paper/30">
        <Reveal>
          <div className={`${wrap} py-14`}>
            <SectionHead
              title="Explore the intelligence"
              index="03"
              aside="Four desks"
            />
            <ExploreIntel items={explore} />
          </div>
        </Reveal>
      </section>

      {/* ------------- topic dial ------------- */}
      <section className="border-t border-paper/30">
        <Reveal>
          <div
            className={`${wrap} grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-2`}
          >
            <div className="min-w-0">
              <span className="mo">(Topics)</span>
              <h2 className="font-display mt-3 text-[clamp(44px,8vw,120px)] uppercase leading-[0.85]">
                Tune into a signal.
              </h2>
              <p className="mt-5 max-w-[40ch] text-mu">
                Scroll to turn the dial. Tap a topic to see what it covers.
              </p>
            </div>

            <TopicDial
              topics={TOPICS.map((t) => ({
                slug: t.slug,
                title: t.title,
                color: t.color,
                blurb: t.blurb,
                count: counts[t.slug] ?? 0,
              }))}
            />
          </div>
        </Reveal>
      </section>

      {/* ------------- tool of the moment ------------- */}
      {tool && (
        <section className="border-t border-paper/30">
          <Reveal>
            <div className={`${wrap} py-14`}>
              <div className="mb-8 flex items-end justify-between gap-3 border-b border-paper/30 pb-3">
                <h2 className="font-display text-[clamp(28px,4.2vw,64px)] uppercase leading-[0.85]">
                  <sup className="mo mr-3 align-top">(04)</sup>
                  Tool of the moment
                </h2>
                <span className="mo">(Field manual)</span>
              </div>
              <ToolFeature post={tool} />
            </div>
          </Reveal>
        </section>
      )}

      {/* ------------- D · deep dives ------------- */}
      {deep.length > 0 && (
        <section className="border-t border-paper/30 bg-paper text-ink">
          <Reveal>
            <div className={`${wrap} py-16 md:py-24`}>
              <div className="mb-10 flex items-end justify-between gap-3 border-b border-ink/25 pb-3">
                <h2 className="font-display text-[clamp(36px,7vw,110px)] uppercase leading-[0.85]">
                  <sup className="mo mr-3 align-top">(05)</sup>
                  Deep dives
                </h2>
                <span className="mo hidden sm:block">
                  (Long reads · technical breakdowns)
                </span>
              </div>

              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <Link
                  href={`/post/${deep[0].slug}`}
                  className="group flex min-w-0 flex-col gap-6 lg:col-span-7"
                >
                  <div className={`${img} aspect-[4/3] bg-ink`}>
                    <Visual post={deep[0]} big />
                  </div>
                  <p className="mo flex gap-4 text-ink/60">
                    <span>{labelFor(deep[0])}</span>
                    <span>{readMinutes(deep[0].body)} min read</span>
                    <span>{stamp(deep[0].created_at)}</span>
                  </p>
                  <h3
                    style={serif}
                    className="text-[clamp(38px,5vw,84px)] leading-[0.95] [overflow-wrap:anywhere] group-hover:text-ac"
                  >
                    {deep[0].title}
                  </h3>
                  {deep[0].summary && (
                    <p className="max-w-[56ch] text-ink/70 md:text-lg">
                      {deep[0].summary}
                    </p>
                  )}
                </Link>

                <div className="flex flex-col lg:col-span-5 lg:border-l lg:border-ink/25 lg:pl-10">
                  {deep.slice(1).map((p, i) => (
                    <Link
                      key={p.id}
                      href={`/post/${p.slug}`}
                      className="group flex flex-1 flex-col gap-4 border-b border-ink/25 py-8 first:pt-0 last:border-b-0"
                    >
                      <span className="mo text-ink/60">
                        Deep dive 0{i + 2} · {labelFor(p)} ·{" "}
                        {readMinutes(p.body)} min read
                      </span>
                      <h3
                        style={serif}
                        className="text-[clamp(30px,3.4vw,54px)] leading-[0.98] [overflow-wrap:anywhere] group-hover:text-ac"
                      >
                        {p.title}
                      </h3>
                      {p.summary && (
                        <p className="line-clamp-3 text-sm text-ink/70">
                          {p.summary}
                        </p>
                      )}
                      <span className="mo transition-transform group-hover:translate-x-1">
                        Read →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* ------------- archive ------------- */}
      {archive.length > 0 && (
        <section className="border-t border-paper/30">
          <Reveal>
            <div className={`${wrap} py-14`}>
              <SectionHead
                title="Archive"
                index="06"
                aside={`${archive.length} more`}
              />
              <ArchiveList
                items={archive.map((p) => ({
                  id: p.id,
                  slug: p.slug,
                  title: p.title,
                  summary: p.summary ?? "",
                  label: labelFor(p),
                  color: colorFor(p),
                  minutes: readMinutes(p.body),
                  date: stamp(p.created_at),
                }))}
              />
            </div>
          </Reveal>
        </section>
      )}

      {/* ------------- field notes ------------- */}
      <section className="border-t border-paper/30">
        <Reveal>
          <div className={`${wrap} py-14`}>
            <SectionHead title="Field notes" index="07" />
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {FIELD_NOTES.map((note, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 rounded-[2rem] bg-paper p-5 text-ink"
                >
                  <span className="font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-xs text-paper">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="min-w-0 text-sm font-semibold leading-snug [overflow-wrap:anywhere] sm:text-base">
                    {note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ------------- E · community ------------- */}
      <section className="border-t border-paper/30">
        <Reveal>
          <div className={`${wrap} grid grid-cols-1 gap-12 py-20 lg:grid-cols-12`}>
            <div className="min-w-0 lg:col-span-7">
              <p className="mo">(Community)</p>
              <h2 className="font-display mt-3 text-[clamp(40px,7.4vw,120px)] uppercase leading-[0.88]">
                Publish what you <span className="text-ac">find.</span>
              </h2>
              <p className="mt-6 max-w-[50ch] text-mu md:text-lg">
                Researchers, developers and curious people write Signal. Share
                a trend you spotted, a tool you rely on, a port write-up or a
                project you built.
              </p>
              <Link
                href="/submit"
                className="mt-8 inline-flex items-center rounded-full bg-paper px-8 py-4 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:bg-ac"
              >
                Submit a post ↗
              </Link>
            </div>

            <ol className="min-w-0 border-t border-paper/25 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10">
              {[
                ["Write it up", "Use the submit form. Tell the story in your own words."],
                ["An editor reviews it", "Every post is checked before it goes public."],
                ["It goes live", "Approved work is published with your name and a timestamp."],
              ].map(([t, d], i) => (
                <li
                  key={t}
                  className="flex gap-5 border-b border-paper/25 py-6 last:border-b-0"
                >
                  <span className="font-display text-4xl leading-none text-ac">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl uppercase leading-none">
                      {t}
                    </h3>
                    <p className="mt-2 text-sm text-mu">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      {/* closing wordmark */}
      <section className="overflow-hidden px-3 sm:px-5" aria-hidden="true">
        <p className="font-display select-none whitespace-nowrap text-center text-[21vw] leading-[0.74] tracking-[-0.02em]">
          SIGNAL
        </p>
      </section>
    </main>
  );
}