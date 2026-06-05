import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";
import { PROCESS } from "../lib/data";

export default function HowItWorks() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="relative py-28 md:py-36">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">How it works</p>
          <h2 className="display-serif mt-4 text-4xl text-cream sm:text-5xl">
            The clear path from{" "}
            <span className="italic text-gradient-ember">idea to growth</span>
          </h2>
        </Reveal>

        <div ref={ref} className="relative mx-auto mt-20 max-w-3xl">
          {/* track */}
          <div className="absolute left-[27px] top-2 h-[calc(100%-1rem)] w-px bg-white/10 md:left-1/2" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[27px] top-2 w-px bg-gradient-to-b from-ember to-ember-700 md:left-1/2"
          />

          <div className="space-y-12">
            {PROCESS.map((step, i) => (
              <Reveal key={step.no} delay={0.05}>
                <div
                  className={`relative flex items-start gap-6 md:gap-10 ${
                    i % 2 === 1 ? "md:flex-row-reverse md:text-right" : ""
                  }`}
                >
                  {/* node */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-ember/30 bg-ink-900 font-mono text-sm text-ember md:absolute md:left-1/2 md:-translate-x-1/2">
                    {step.no}
                    <span className="absolute inset-0 -z-10 animate-pulse-glow rounded-full bg-ember/20 blur-md" />
                  </div>
                  {/* content card */}
                  <div className="flex-1 md:w-1/2 md:flex-none">
                    <div
                      className={`card-dark inline-block p-6 ${
                        i % 2 === 1 ? "md:ml-auto" : ""
                      }`}
                    >
                      <h3 className="font-serif text-2xl text-cream">
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/50">
                        {step.body}
                      </p>
                    </div>
                  </div>
                  {/* spacer for desktop alternation */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
