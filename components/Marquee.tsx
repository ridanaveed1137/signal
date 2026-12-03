// Endless sideways-scrolling band of big words. Pure CSS animation, pauses on
// hover, and stops completely for visitors who prefer reduced motion.
export default function Marquee({
  items,
  speed = 45,
}: {
  items: string[];
  speed?: number; // seconds for one full loop
}) {
  const group = items.map((t, i) => (
    <span
      key={`${t}-${i}`}
      className="flex shrink-0 items-center gap-8 pr-8 md:gap-14 md:pr-14"
    >
      <span className="font-display text-[clamp(40px,8vw,120px)] uppercase leading-none">
        {t}
      </span>
      <span className="inline-block h-3 w-3 rounded-full bg-current md:h-5 md:w-5" />
    </span>
  ));

  return (
    <div className="sg-marquee overflow-hidden">
      <style>{`
        @keyframes sg-marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        .sg-marquee-track { animation: sg-marquee ${speed}s linear infinite; }
        .sg-marquee:hover .sg-marquee-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .sg-marquee-track { animation: none; } }
      `}</style>
      <div className="sg-marquee-track flex w-max whitespace-nowrap">
        <div className="flex shrink-0">{group}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {group}
        </div>
      </div>
    </div>
  );
}
