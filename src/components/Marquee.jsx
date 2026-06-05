import { MARQUEE } from "../lib/data";

export default function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <section className="relative border-y border-white/5 bg-ink-800/40 py-6">
      <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10">
          {items.map((m, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-serif text-lg italic text-white/35">
                {m}
              </span>
              <span className="text-ember/60">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
