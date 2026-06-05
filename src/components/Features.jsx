import Reveal from "./Reveal";
import { Icon } from "./Icons";
import { FEATURES, GROWTH_ASSURANCE } from "../lib/data";

export default function Features() {
  return (
    <section id="features" className="relative py-28 md:py-36">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-ember/10 blur-[160px]" />
      <div className="container-x relative">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Features</p>
          <h2 className="display-serif mt-4 text-4xl text-cream sm:text-5xl">
            From strategy to{" "}
            <span className="italic text-gradient-ember">results</span>
          </h2>
          <p className="mt-5 max-w-lg text-white/50">
            We don't just run ads — we build growth systems engineered to turn
            attention into measurable outcomes.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Glyph = Icon[f.icon];
            return (
              <Reveal key={f.title} delay={(i % 3) * 0.08}>
                <article className="group relative h-full bg-ink-900 p-8 transition-colors duration-500 hover:bg-ink-800">
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-ember transition-all duration-500 group-hover:border-ember/40 group-hover:bg-ember/10">
                    <Glyph className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-xl text-cream">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/45">
                    {f.body}
                  </p>
                  <span className="absolute right-6 top-6 font-mono text-xs text-white/15 transition-colors group-hover:text-ember/60">
                    0{i + 1}
                  </span>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Growth assurance band */}
        <Reveal className="mt-8" delay={0.1}>
          <div className="card-dark grid gap-8 p-8 md:grid-cols-[auto_1fr] md:items-center md:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-ember-400 md:max-w-[140px]">
              Ensuring your growth
            </p>
            <div className="grid gap-6 sm:grid-cols-3">
              {GROWTH_ASSURANCE.map((g) => (
                <div key={g.title}>
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-cream">
                    <Icon.check className="h-4 w-4 text-ember" />
                    {g.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/45">
                    {g.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
