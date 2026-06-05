import Reveal from "./Reveal";
import { PAIN_POINTS } from "../lib/data";

export default function PainPoints() {
  return (
    <section className="relative py-28 md:py-36">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">We understand your pain</p>
          <h2 className="display-serif mt-4 text-4xl text-cream sm:text-5xl">
            Marketing shouldn't feel like{" "}
            <span className="italic text-gradient-ember">guesswork</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {PAIN_POINTS.map((p, i) => (
            <Reveal key={p.role} delay={i * 0.12}>
              <article className="card-dark group h-full p-8 transition-all duration-500 hover:border-ember/30 hover:bg-ember/[0.04]">
                <div className="mb-6 font-serif text-5xl leading-none text-ember/40 transition-colors group-hover:text-ember/70">
                  &ldquo;
                </div>
                <p className="font-serif text-2xl leading-snug text-cream">
                  {p.quote}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/45">
                  {p.body}
                </p>
                <div className="mt-8 flex items-center gap-3 border-t border-white/5 pt-5">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/5 font-mono text-xs text-ember-300">
                    {p.role
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                  <span className="text-sm text-white/50">{p.role}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
