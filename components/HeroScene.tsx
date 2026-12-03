// Isometric "signal tower" illustration for the homepage hero.
// Pure SVG + CSS animation, no client JS. Colours match the site palette.

type P = [number, number];
const pts = (a: P[]) => a.map((p) => p.join(",")).join(" ");

// isometric block: (cx, cy) is the centre of the top face
function block(cx: number, cy: number, w: number, h: number) {
  const d = w / 2;
  return {
    top: pts([[cx, cy - d], [cx + w, cy], [cx, cy + d], [cx - w, cy]]),
    left: pts([[cx - w, cy], [cx, cy + d], [cx, cy + d + h], [cx - w, cy + h]]),
    right: pts([[cx, cy + d], [cx + w, cy], [cx + w, cy + h], [cx, cy + d + h]]),
  };
}

const PAPER = "#f5efe3";
const SHADE_L = "#cfc6b3";
const SHADE_R = "#a89f8b";
const INK = "#14110e";
const RED = "#ff3b30";

export default function HeroScene({ className = "" }: { className?: string }) {
  // tower slabs, bottom to top
  const slabs = [0, 1, 2, 3].map((i) => ({ cy: 262 - i * 46, w: 112 - i * 6 }));

  const side = (cx: number, cy: number) => block(cx, cy, 62, 16);

  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label="Illustration of a signal tower connected to two terminals"
      className={className}
    >
      <style>{`
        @keyframes hs-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-8px) } }
        @keyframes hs-dash { to { stroke-dashoffset: -40 } }
        @keyframes hs-ring { 0% { transform: scale(.55); opacity: .7 } 100% { transform: scale(1.35); opacity: 0 } }
        @keyframes hs-blink { 0%,100% { opacity: 1 } 50% { opacity: .25 } }
        @keyframes hs-node { 0%,100% { transform: scale(1); opacity: .85 } 50% { transform: scale(1.55); opacity: 1 } }
        @keyframes hs-glow { 0%,100% { opacity: .7 } 50% { opacity: 1 } }
        @keyframes hs-burst { 0%,68%,100% { stroke-opacity: .35 } 78%,88% { stroke-opacity: 1 } }
        .hs-node { transform-box: fill-box; transform-origin: center; animation: hs-node 3.4s ease-in-out infinite; }
        .hs-glow { animation: hs-glow 7s ease-in-out infinite; }
        .hs-burst { animation: hs-burst 9s ease-in-out infinite; }
        .hs-float { animation: hs-float 6s ease-in-out infinite; }
        .hs-dash { stroke-dasharray: 6 8; animation: hs-dash 1.6s linear infinite; }
        .hs-ring { transform-box: fill-box; transform-origin: center; animation: hs-ring 4s ease-out infinite; }
        .hs-blink { animation: hs-blink 1.4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hs-float,.hs-dash,.hs-ring,.hs-blink,.hs-node,.hs-glow,.hs-burst { animation: none; }
        }
      `}</style>

      <defs>
        <radialGradient id="hs-glow" cx="50%" cy="55%" r="55%">
          <stop offset="0" stopColor={RED} stopOpacity="0.32" />
          <stop offset="1" stopColor={RED} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hs-beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={RED} stopOpacity="0.45" />
          <stop offset="1" stopColor={RED} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* background glow + beam */}
      <ellipse className="hs-glow" cx="320" cy="230" rx="300" ry="190" fill="url(#hs-glow)" />
      <rect x="262" y="0" width="116" height="110" fill="url(#hs-beam)" />

      {/* ground rings */}
      <g fill="none" stroke={PAPER} strokeOpacity="0.35">
        <ellipse cx="320" cy="322" rx="250" ry="62" strokeDasharray="2 7" />
        <ellipse cx="320" cy="322" rx="170" ry="42" strokeOpacity="0.5" />
        <ellipse className="hs-ring" cx="320" cy="322" rx="170" ry="42" stroke={RED} strokeWidth="2" />
      </g>

      {/* links to the side terminals */}
      <g fill="none" stroke={RED} strokeWidth="2" strokeLinecap="round">
        <path className="hs-dash hs-burst" d="M270 322 L205 340 L150 322" />
        <path className="hs-dash hs-burst" style={{ animationDelay: "4s" }} d="M370 322 L435 340 L490 322" />
      </g>
      <g fill={INK} stroke={RED} strokeWidth="2">
        <circle className="hs-node" cx="205" cy="340" r="6" />
        <circle className="hs-node" style={{ animationDelay: "1.1s" }} cx="435" cy="340" r="6" />
        <circle className="hs-node" style={{ animationDelay: "0.5s" }} cx="270" cy="322" r="5" />
        <circle className="hs-node" style={{ animationDelay: "1.7s" }} cx="370" cy="322" r="5" />
      </g>

      {/* side terminals */}
      {[
        { x: 110, y: 296 },
        { x: 530, y: 296 },
      ].map(({ x, y }) => {
        const b = side(x, y);
        return (
          <g key={x}>
            <polygon points={b.left} fill={SHADE_L} stroke={INK} strokeWidth="1.5" />
            <polygon points={b.right} fill={SHADE_R} stroke={INK} strokeWidth="1.5" />
            <polygon points={b.top} fill={PAPER} stroke={INK} strokeWidth="1.5" />
            {/* screen */}
            <polygon
              points={pts([[x, y - 14], [x + 34, y + 3], [x, y + 20], [x - 34, y + 3]])}
              fill={INK}
            />
            <circle className="hs-blink" cx={x} cy={y + 3} r="4" fill={RED} />
          </g>
        );
      })}

      {/* tower */}
      <g className="hs-float">
        {slabs.map((s, i) => {
          const b = block(320, s.cy, s.w, 34);
          const top = i === slabs.length - 1;
          return (
            <g key={i}>
              <polygon points={b.left} fill={SHADE_L} stroke={INK} strokeWidth="1.5" />
              <polygon points={b.right} fill={SHADE_R} stroke={INK} strokeWidth="1.5" />
              <polygon points={b.top} fill={PAPER} stroke={INK} strokeWidth="1.5" />

              {/* vents on the left face */}
              {[0, 1, 2].map((k) => (
                <line
                  key={k}
                  x1={320 - s.w + 14}
                  x2={320 - 14}
                  y1={s.cy + 7 + 7 + k * 7 - 7 + 1}
                  y2={s.cy + s.w / 2 - 7 + 7 + k * 7 - 7 + 1}
                  stroke={INK}
                  strokeOpacity="0.35"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ))}

              {/* status light on the right face */}
              <circle
                className={i % 2 ? "hs-blink" : ""}
                cx={320 + s.w * 0.62}
                cy={s.cy + s.w * 0.19 + 12}
                r="3.5"
                fill={i === 1 ? RED : INK}
                fillOpacity={i === 1 ? 1 : 0.55}
              />

              {top && (
                <>
                  <polygon
                    points={pts([
                      [320, s.cy - s.w / 2 + 12],
                      [320 + s.w - 24, s.cy],
                      [320, s.cy + s.w / 2 - 12],
                      [320 - s.w + 24, s.cy],
                    ])}
                    fill={INK}
                  />
                  <polygon
                    points={pts([
                      [320, s.cy - s.w / 2 + 26],
                      [320 + s.w - 52, s.cy],
                      [320, s.cy + s.w / 2 - 26],
                      [320 - s.w + 52, s.cy],
                    ])}
                    fill={RED}
                  />
                  <circle className="hs-blink" cx="320" cy={s.cy} r="5" fill={PAPER} />
                </>
              )}
            </g>
          );
        })}

        {/* broadcast arcs above the tower */}
        <g fill="none" stroke={PAPER} strokeLinecap="round" strokeWidth="3">
          <path d="M296 62 A34 34 0 0 1 344 62" strokeOpacity="0.9" />
          <path d="M278 46 A58 58 0 0 1 362 46" strokeOpacity="0.55" />
          <path d="M260 30 A82 82 0 0 1 380 30" strokeOpacity="0.28" />
        </g>
        <circle cx="320" cy="72" r="5" fill={RED} />
      </g>
    </svg>
  );
}