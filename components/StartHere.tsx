import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ARTICLES } from "@/lib/learn";

const wrap = "mx-auto w-full max-w-7xl px-5";
const serif = {
  fontFamily: "'Instrument Serif', Georgia, 'Times New Roman', serif",
} as const;

const MAP = [
  ["Lock on the door", "Password", false],
  ["The door itself", "Network port", false],
  ["Curtains", "Encryption", false],
  ["Alarm system", "Monitoring", false],
  ["Burglar", "Attacker", true],
] as const;

const BASICS = ARTICLES[0];
const GOALS = ARTICLES.slice(1);

const PATH = [
  {
    n: "01",
    title: "Networks and ports",
    href: "/ports",
    cta: "Browse the ports",
    line: "How computers talk to each other.",
    body:
      "Every device on a network has an address, like a building. Inside it, numbered doors called ports each handle one kind of conversation: port 443 for secure websites, port 22 for remote login. Attackers look for doors that are open and shouldn't be, so knowing the doors is the first skill.",
  },
  {
    n: "02",
    title: "Tools",
    href: "/tools",
    cta: "See the tools",
    line: "How defenders and testers look closer.",
    body:
      "Once you know the doors, you need ways to check them. Scanners such as Nmap show which ports are open. Packet analysers such as Wireshark let you watch the traffic itself. Each tool page explains what it does and the commands to start with.",
  },
  {
    n: "03",
    title: "Trends",
    href: "/trends",
    cta: "Read the trends",
    line: "What is happening right now.",
    body:
      "Attackers change their methods all the time, and so do defenders. Trends are short, plain-language breakdowns of current events and reports, so the basics you learned in steps one and two connect to the real world.",
  },
];

export default function StartHere() {
  return (
    <>
      {/* what is cybersecurity: same look as Deep dives */}
      <section id="start" className="border-t border-paper/30 bg-paper text-ink">
        <Reveal>
          <div className={`${wrap} py-16 md:py-24`}>
            <div className="mb-10 flex items-end justify-between gap-3 border-b border-ink/25 pb-3">
              <h2 className="font-display text-[clamp(36px,7vw,110px)] uppercase leading-[0.85]">
                What is cybersecurity?
              </h2>
              <span className="mo hidden sm:block">(Start here)</span>
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
                {/* illustration */}
                <div className="overflow-hidden bg-ink text-paper lg:aspect-[4/3]">
                  <div className="flex h-full flex-col">
                    <div className="flex items-center gap-2 border-b border-paper/15 px-4 py-3">
                      <span className="h-2 w-2 rounded-full bg-[#ff5f56]" />
                      <span className="h-2 w-2 rounded-full bg-[#ffbd2e]" />
                      <span className="h-2 w-2 rounded-full bg-[#27c93f]" />
                      <span className="mo mx-auto">house.map</span>
                      <span className="mo opacity-60">Illustration</span>
                    </div>
                    <div className="flex flex-1 flex-col justify-center gap-3 p-5 md:p-8">
                      <div className="mo grid grid-cols-[1fr_auto_1fr] gap-3 opacity-60">
                        <span>Your house</span>
                        <span />
                        <span>Your digital life</span>
                      </div>
                      {MAP.map(([a, b, bad]) => (
                        <div
                          key={a}
                          className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 font-mono text-[clamp(12px,1.5vw,18px)]"
                        >
                          <span className="rounded-md border border-paper/25 px-3 py-2">
                            {a}
                          </span>
                          <span className="text-ac">→</span>
                          <span
                            className={`rounded-md px-3 py-2 font-semibold ${
                              bad ? "bg-ac text-ink" : "bg-paper text-ink"
                            }`}
                          >
                            {b}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <Link
                  href={`/learn/${BASICS.slug}`}
                  className="group flex flex-col gap-6"
                >
                  <p className="mo flex gap-4 text-ink/60">
                    <span>{BASICS.kicker}</span>
                    <span>{BASICS.minutes} min read</span>
                  </p>
                  <h3
                    style={serif}
                    className="text-[clamp(38px,5vw,84px)] leading-[0.95] [overflow-wrap:anywhere] group-hover:text-ac"
                  >
                    {BASICS.title}
                  </h3>
                  <p className="max-w-[56ch] text-ink/70 md:text-lg">
                    {BASICS.summary}
                  </p>
                  <span className="mo transition-transform group-hover:translate-x-1">
                    Read the basics →
                  </span>
                </Link>
              </div>

              <div className="flex flex-col lg:col-span-5 lg:border-l lg:border-ink/25 lg:pl-10">
                {GOALS.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/learn/${g.slug}`}
                    className="group flex flex-1 flex-col gap-4 border-b border-ink/25 py-8 first:pt-0 last:border-b-0"
                  >
                    <span className="mo text-ink/60">
                      {g.kicker} · {g.minutes} min read
                    </span>
                    <h3
                      style={serif}
                      className="text-[clamp(30px,3.4vw,54px)] leading-[0.98] [overflow-wrap:anywhere] group-hover:text-ac"
                    >
                      {g.title}
                    </h3>
                    <p className="line-clamp-3 text-sm text-ink/70">
                      {g.summary}
                    </p>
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

      {/* three steps */}
      <section className="border-t border-paper/30">
        <Reveal>
          <div className={`${wrap} py-16 md:py-24`}>
            <p className="mo">(A simple path through Signal)</p>
            <h3 className="font-display mt-3 text-[clamp(28px,4vw,56px)] uppercase leading-[0.92]">
              Learn it in three steps.
            </h3>

            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {PATH.map((s, i) => (
                <li key={s.n}>
                  <Link
                    href={s.href}
                    className="group flex h-full flex-col rounded-[2rem] border border-paper/30 p-6 transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                  >
                    <span className="flex items-center justify-between">
                      <span className="font-display text-5xl leading-none text-ac group-hover:text-ink">
                        {s.n}
                      </span>
                      <span className="mo">
                        {i === 0 ? "Start here" : `Step ${i + 1}`}
                      </span>
                    </span>
                    <span className="font-display mt-6 block text-3xl uppercase leading-[0.95]">
                      {s.title}
                    </span>
                    <span className="mo mt-2 block normal-case opacity-70">
                      {s.line}
                    </span>
                    <span className="mt-4 block text-sm text-mu group-hover:text-ink/80">
                      {s.body}
                    </span>
                    <span className="mo mt-auto block pt-6 text-ac transition-transform group-hover:translate-x-1 group-hover:text-ink">
                      {s.cta} →
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>
    </>
  );
}
