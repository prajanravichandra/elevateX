import Reveal from "./Reveal";
import { Icon } from "./Icons";
import { SERVICES } from "../lib/data";

export default function Services() {
  return (
    <section id="services" className="relative py-28 md:py-36">
      <div className="container-x">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="eyebrow">Services</p>
            <h2 className="display-serif mt-4 text-4xl text-cream sm:text-5xl">
              Strategic marketing designed for{" "}
              <span className="italic text-gradient-ember">
                measurable results
              </span>
            </h2>
          </div>
          <a href="#contact" className="btn-ghost shrink-0">
            Get a Proposal
            <Icon.arrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 0.1}>
              <article className="card-dark group relative h-full overflow-hidden p-8 transition-all duration-500 hover:border-ember/30 md:p-10">
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-ember/0 blur-3xl transition-all duration-500 group-hover:bg-ember/20" />
                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-ember-400">
                    {s.tag}
                  </span>
                  <span className="font-serif text-5xl text-white/[0.06] transition-colors group-hover:text-ember/20">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="relative mt-6 font-serif text-2xl text-cream">
                  {s.title}
                </h3>
                <p className="relative mt-3 max-w-sm text-white/50">{s.body}</p>
                <div className="relative mt-8 inline-flex items-center gap-2 text-sm font-medium text-ember-300 transition-transform duration-300 group-hover:translate-x-1">
                  Learn more
                  <Icon.arrow className="h-4 w-4" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
