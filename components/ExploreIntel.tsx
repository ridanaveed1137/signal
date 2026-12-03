import Link from "next/link";

type Item = {
  key: "trends" | "tools" | "ports" | "projects";
  href: string;
  count: number;
  latest?: string | null; // title of the newest post of this type
};

const mono = "font-mono text-[11px] uppercase tracking-[0.14em]";

const BLURB: Record<Item["key"], string> = {
  trends: "What attackers are doing right now: exploits, campaigns and the analysis behind them.",
  tools: "Field manuals for the tools defenders and researchers actually reach for.",
  ports: "Pick a port. See what runs there, how it gets abused and how to lock it down.",
  projects: "Builds, labs and write-ups shared by people in the community.",
};

function Foot({
  item,
  label,
}: {
  item: Item;
  label: string;
}) {
  return (
    <div className="relative z-10 mt-auto flex items-end justify-between gap-4 pt-8">
      <p className={`${mono} max-w-[34ch] opacity-80`}>
        {item.latest ? `Latest — ${item.latest}` : `${label} · open the archive`}
      </p>
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-current text-lg transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
        ↗
      </span>
    </div>
  );
}

/* ───────── four distinct panels ───────── */

function Trends({ item }: { item: Item }) {
  return (
    <Link
      href={item.href}
      className="group relative flex min-h-[420px] flex-col overflow-hidden bg-paper p-6 text-ink md:p-8 lg:col-span-7"
    >
      <div className="relative z-10 flex items-start justify-between">
        <span className={mono}>(01) Trends</span>
        <span className={mono}>{item.count} posts</span>
      </div>
      <h3 className="font-display relative z-10 mt-6 max-w-[11ch] text-[clamp(44px,6.4vw,104px)] uppercase leading-[0.86]">
        What&apos;s moving
      </h3>
      <p className="relative z-10 mt-4 max-w-[38ch] text-sm text-ink/70 md:text-base">
        {BLURB.trends}
      </p>

      {/* rising chart */}
      <svg
        viewBox="0 0 400 200"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[58%] w-full transition-transform duration-700 group-hover:scale-y-110"
        style={{ transformOrigin: "bottom" }}
      >
        {[28, 44, 60, 82, 100, 118, 140, 164].map((h, i) => (
          <rect
            key={i}
            x={14 + i * 48}
            y={200 - h}
            width="30"
            height={h}
            fill="#14110e"
            fillOpacity={0.08 + i * 0.015}
          />
        ))}
        <polyline
          points="14,170 62,150 110,156 158,118 206,124 254,86 302,64 350,30 392,16"
          fill="none"
          stroke="#ff3b30"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <circle cx="392" cy="16" r="5" fill="#ff3b30" />
      </svg>

      <Foot item={item} label="Trends" />
    </Link>
  );
}

function Tools({ item }: { item: Item }) {
  return (
    <Link
      href={item.href}
      className="group relative flex min-h-[420px] flex-col overflow-hidden border border-paper/25 bg-[#0c0a08] p-6 md:p-8 lg:col-span-5"
    >
      <div className="relative z-10 flex items-start justify-between">
        <span className={mono}>(02) Tools</span>
        <span className={mono}>{item.count} posts</span>
      </div>
      <h3 className="font-display relative z-10 mt-6 text-[clamp(40px,5vw,80px)] uppercase leading-[0.86]">
        Field manual
      </h3>

      {/* terminal */}
      <div className="relative z-10 mt-5 border border-paper/20 bg-black/40 font-mono text-[12px] leading-relaxed text-paper/85 transition-colors duration-300 group-hover:border-ac/70">
        <div className="flex items-center gap-1.5 border-b border-paper/15 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-ac" />
          <span className="h-2 w-2 rounded-full bg-paper/30" />
          <span className="h-2 w-2 rounded-full bg-paper/30" />
          <span className="ml-2 text-[10px] uppercase tracking-widest text-mu">
            zsh — recon
          </span>
        </div>
        <pre className="overflow-x-auto px-3 py-3">
          <span className="text-ac">$</span> nmap -sV -p 22,80,443 target{"\n"}
          <span className="text-mu">22/tcp  open  ssh    OpenSSH 9.6</span>
          {"\n"}
          <span className="text-mu">80/tcp  open  http   nginx 1.25</span>
          {"\n"}
          <span className="text-mu">443/tcp open  https  nginx 1.25</span>
          {"\n"}
          <span className="text-ac">$</span>{" "}
          <span className="inline-block h-3 w-2 translate-y-[2px] animate-pulse bg-paper motion-reduce:animate-none" />
        </pre>
      </div>

      <Foot item={item} label="Tools" />
    </Link>
  );
}

function Ports({ item }: { item: Item }) {
  const nodes = [
    { x: 60, y: 40, l: "22" },
    { x: 340, y: 40, l: "80" },
    { x: 60, y: 150, l: "443" },
    { x: 340, y: 150, l: "3389" },
  ];
  return (
    <Link
      href={item.href}
      className="group relative flex min-h-[420px] flex-col overflow-hidden bg-ac p-6 text-ink md:p-8 lg:col-span-5"
    >
      <div className="relative z-10 flex items-start justify-between">
        <span className={mono}>(03) Ports</span>
        <span className={mono}>{item.count} posts</span>
      </div>
      <h3 className="font-display relative z-10 mt-6 text-[clamp(44px,5.6vw,92px)] uppercase leading-[0.86]">
        Know the doors
      </h3>
      <p className="relative z-10 mt-3 max-w-[34ch] text-sm text-ink/75">
        {BLURB.ports}
      </p>

      <svg
        viewBox="0 0 400 190"
        aria-hidden="true"
        className="relative z-10 mt-4 h-auto w-full"
      >
        <g stroke="#14110e" strokeWidth="1.6" fill="none">
          {nodes.map((n) => (
            <line key={n.l} x1="200" y1="95" x2={n.x} y2={n.y} strokeDasharray="4 5" />
          ))}
        </g>
        {nodes.map((n) => (
          <g key={n.l}>
            <rect
              x={n.x - 30}
              y={n.y - 15}
              width="60"
              height="30"
              fill="#14110e"
              className="transition-transform duration-300 group-hover:scale-105"
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            />
            <text
              x={n.x}
              y={n.y + 5}
              textAnchor="middle"
              fontFamily="ui-monospace, monospace"
              fontSize="14"
              fill="#f5efe3"
            >
              :{n.l}
            </text>
          </g>
        ))}
        <circle cx="200" cy="95" r="26" fill="#f5efe3" stroke="#14110e" strokeWidth="2" />
        <text
          x="200"
          y="99"
          textAnchor="middle"
          fontFamily="ui-monospace, monospace"
          fontSize="11"
          fill="#14110e"
        >
          HOST
        </text>
      </svg>

      <Foot item={item} label="Ports" />
    </Link>
  );
}

function Projects({ item }: { item: Item }) {
  const box = (x: number, y: number, w: number, t: string, hot = false) => (
    <g key={t}>
      <rect
        x={x}
        y={y}
        width={w}
        height="34"
        fill={hot ? "#ff3b30" : "none"}
        stroke={hot ? "#ff3b30" : "#f5efe3"}
        strokeOpacity={hot ? 1 : 0.6}
        strokeWidth="1.4"
      />
      <text
        x={x + w / 2}
        y={y + 21}
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fill={hot ? "#14110e" : "#f5efe3"}
      >
        {t}
      </text>
    </g>
  );
  return (
    <Link
      href={item.href}
      className="group relative flex min-h-[420px] flex-col overflow-hidden border border-paper/25 p-6 md:p-8 lg:col-span-7"
      style={{
        backgroundImage:
          "linear-gradient(to right,rgba(245,239,227,.07) 1px,transparent 1px),linear-gradient(to bottom,rgba(245,239,227,.07) 1px,transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    >
      <div className="relative z-10 flex items-start justify-between">
        <span className={mono}>(04) Projects</span>
        <span className={mono}>{item.count} posts</span>
      </div>
      <h3 className="font-display relative z-10 mt-6 max-w-[12ch] text-[clamp(44px,6vw,100px)] uppercase leading-[0.86]">
        Built in the open
      </h3>

      <svg
        viewBox="0 0 460 120"
        aria-hidden="true"
        className="relative z-10 mt-6 h-auto w-full max-w-[560px] transition-transform duration-500 group-hover:translate-x-1"
      >
        <g stroke="#f5efe3" strokeOpacity="0.6" strokeWidth="1.4" fill="none">
          <path d="M92 17 H140 M236 17 H284 M380 17 V60 M92 17 V86 H140 M236 86 H284" />
        </g>
        {box(10, 0, 82, "client")}
        {box(140, 0, 96, "api", true)}
        {box(284, 0, 96, "queue")}
        {box(140, 69, 96, "database")}
        {box(284, 69, 96, "worker")}
      </svg>

      <p className="relative z-10 mt-5 max-w-[40ch] text-sm text-mu md:text-base">
        {BLURB.projects}
      </p>

      <Foot item={item} label="Projects" />
    </Link>
  );
}

export default function ExploreIntel({ items }: { items: Item[] }) {
  const by = Object.fromEntries(items.map((i) => [i.key, i])) as Record<
    Item["key"],
    Item
  >;
  return (
    <div className="grid grid-cols-1 gap-px border border-paper/25 bg-paper/25 lg:grid-cols-12 [&>a]:bg-clip-padding">
      <Trends item={by.trends} />
      <Tools item={by.tools} />
      <Ports item={by.ports} />
      <Projects item={by.projects} />
    </div>
  );
}