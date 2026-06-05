import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { Icon } from "./Icons";
import { PLANS } from "../lib/data";

const inr = (n) => "₹" + n.toLocaleString("en-IN");

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="relative py-28 md:py-36">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-ember/10 blur-[160px]" />
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Pricing</p>
          <h2 className="display-serif mt-4 text-4xl text-cream sm:text-5xl">
            Plans for every{" "}
            <span className="italic text-gradient-ember">growth stage</span>
          </h2>
        </Reveal>

        {/* toggle */}
        <Reveal className="mt-10 flex justify-center">
          <div className="relative flex items-center rounded-full border border-white/10 bg-ink-800 p-1">
            {["Monthly", "Yearly"].map((label, i) => {
              const active = (i === 1) === yearly;
              return (
                <button
                  key={label}
                  onClick={() => setYearly(i === 1)}
                  className="relative z-10 flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors"
                >
                  <span className={active ? "text-white" : "text-white/50"}>
                    {label}
                  </span>
                  {i === 1 && (
                    <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                      30% OFF
                    </span>
                  )}
                  {active && (
                    <motion.span
                      layoutId="pill"
                      className="absolute inset-0 -z-10 rounded-full bg-ember"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => {
            const monthly = plan.priceMonthly;
            const shown = yearly ? Math.round(monthly * 0.7) : monthly;
            return (
              <Reveal key={plan.name} delay={i * 0.1}>
                <article
                  className={`relative flex h-full flex-col overflow-hidden rounded-3xl border p-8 transition-all duration-500 ${
                    plan.popular
                      ? "border-ember/50 bg-gradient-to-b from-ember/[0.12] to-ink-900 shadow-[0_40px_120px_-40px_rgba(224,83,30,0.6)] lg:-translate-y-4"
                      : "border-white/[0.08] bg-gradient-to-b from-white/[0.03] to-transparent hover:border-white/20"
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute right-6 top-6 rounded-full bg-ember px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white">
                      Popular
                    </span>
                  )}

                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: plan.dot }}
                    />
                    <h3 className="font-serif text-2xl text-cream">
                      {plan.name}
                    </h3>
                  </div>
                  <p className="mt-3 min-h-[48px] text-sm leading-relaxed text-white/50">
                    {plan.tagline}
                  </p>

                  <div className="mt-6 flex items-end gap-1">
                    <span className="font-serif text-5xl text-cream">
                      {inr(shown)}
                    </span>
                    <span className="mb-2 text-sm text-white/40">/month</span>
                  </div>
                  {yearly && (
                    <p className="mt-1 font-mono text-[11px] text-emerald-300">
                      billed yearly · save {inr(monthly * 12 * 0.3)}
                    </p>
                  )}

                  <a
                    href="#contact"
                    className={`mt-7 ${
                      plan.popular ? "btn-primary" : "btn-ghost"
                    } w-full`}
                  >
                    {plan.cta}
                  </a>

                  <div className="mt-8 border-t border-white/5 pt-6">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                      Includes
                    </p>
                    <ul className="mt-4 space-y-3">
                      {plan.includes.map((f) => (
                        <li key={f} className="flex items-start gap-3 text-sm">
                          <Icon.check className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                          <span className="text-white/70">{f}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 rounded-2xl border border-white/5 bg-white/[0.02] p-4">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-ember-400">
                        Creatives
                      </p>
                      <p className="mt-1.5 text-sm text-white/60">
                        {plan.creatives}
                      </p>
                    </div>

                    {plan.platforms && (
                      <p className="mt-3 text-xs text-white/40">
                        <span className="text-white/60">Platforms:</span>{" "}
                        {plan.platforms}
                      </p>
                    )}

                    <p className="mt-4 text-xs text-white/40">
                      <span className="text-ember-300">Best for:</span>{" "}
                      {plan.best}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
