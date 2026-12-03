import Link from "next/link";

// Put a real address here to switch on the Contact link. Left empty on purpose:
// no dead links.
const CONTACT_EMAIL = "";

const mono = "font-mono text-[11px] uppercase tracking-[0.14em]";

const SECTIONS = [
  { href: "/trends", label: "Trends" },
  { href: "/tools", label: "Tools" },
  { href: "/ports", label: "Ports" },
  { href: "/projects", label: "Projects" },
];

export default function Footer() {
  return (
    <footer className="border-t border-paper/30">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-5 py-14 md:grid-cols-12">
        {/* about */}
        <div className="md:col-span-5">
          <p className={`${mono} text-mu`}>(About Signal)</p>
          <p className="font-display mt-3 text-[clamp(28px,3.4vw,48px)] uppercase leading-[0.95]">
            An independent publication for the security community.
          </p>
          <p className="mt-4 max-w-[46ch] text-sm text-mu">
            Signal collects trends, tools, ports and projects from the people
            building and breaking security, and puts them in one place.
          </p>
        </div>

        {/* categories */}
        <nav className="md:col-span-2" aria-label="Content categories">
          <p className={`${mono} text-mu`}>(Categories)</p>
          <ul className="mt-4 space-y-2">
            {SECTIONS.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="text-sm transition-colors hover:text-ac"
                >
                  {s.label} ↗
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* editorial policy */}
        <div className="md:col-span-3">
          <p className={`${mono} text-mu`}>(Editorial policy)</p>
          <ul className="mt-4 space-y-2 text-sm text-mu">
            <li>Every post is reviewed by an editor before it is published.</li>
            <li>Approved work is credited with the author&apos;s name and a timestamp.</li>
            <li>Research papers are not published on Signal.</li>
          </ul>
        </div>

        {/* contribute / contact */}
        <div className="md:col-span-2">
          <p className={`${mono} text-mu`}>(Contributors)</p>
          <ul className="mt-4 space-y-2">
            <li>
              <Link
                href="/submit"
                className="text-sm text-ac transition-colors hover:opacity-80"
              >
                Submit a post ↗
              </Link>
            </li>
            {CONTACT_EMAIL && (
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-sm transition-colors hover:text-ac"
                >
                  Contact ↗
                </a>
              </li>
            )}
          </ul>
          <p className={`${mono} mt-6 text-mu`}>
            Search anywhere: <kbd className="border border-paper/30 px-1.5 py-0.5">Ctrl</kbd>{" "}
            <kbd className="border border-paper/30 px-1.5 py-0.5">K</kbd>
          </p>
        </div>
      </div>

      <div className="border-t border-paper/25">
        <div
          className={`${mono} mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 text-mu`}
        >
          <span>© {new Date().getFullYear()} Signal. All rights reserved.</span>
          <span>Built by the community</span>
        </div>
      </div>
    </footer>
  );
}