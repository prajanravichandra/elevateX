import { useRef } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { Icon } from "./Icons";
import { COMPARISON } from "../lib/data";

// Two big tilted cards with shared mouse parallax (real 3D transforms).
export default function UnfairAdvantage() {
  const wrap = useRef(null);
  const cardsRef = useRef(null);

  const onMove = (e) => {
    const el = wrap.current;
    const cards = cardsRef.current;
    if (!el || !cards) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    cards.style.transform = `perspective(1600px) rotateX(${
      -py * 8
    }deg) rotateY(${px * 12}deg)`;
  };
  const reset = () => {
    if (cardsRef.current)
      cardsRef.current.style.transform =
        "perspective(1600px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <section className="relative overflow-hidden py-28 md:py-36">
      <div className="pointer-events-none absolute inset-0 bg-dotgrid opacity-30" />
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Our unfair advantage</p>
          <h2 className="display-serif mt-4 text-4xl text-cream sm:text-5xl md:text-6xl">
            Other agencies vs.{" "}
            <span className="italic text-gradient-ember">Elevate X</span>
          </h2>
        </Reveal>

        {/* 3D card stage */}
        <div
          ref={wrap}
          onMouseMove={onMove}
          onMouseLeave={reset}
          className="mt-16 [perspective:1600px]"
        >
          <div
            ref={cardsRef}
            className="grid gap-6 transition-transform duration-300 ease-out [transform-style:preserve-3d] md:grid-cols-2 md:gap-8"
          >
            {/* Other agencies */}
            <motion.div
              initial={{ opacity: 0, rotateY: -18, y: 40 }}
              whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-ink-700 to-ink-900 p-8 md:p-10 [transform:translateZ(30px)]"
            >
              <div className="bg-dotgrid pointer-events-none absolute inset-0 opacity-20 grayscale" />
              <h3 className="relative font-serif text-3xl text-white/60">
                Other Agencies
              </h3>
              <ul className="relative mt-8 space-y-5">
                {COMPARISON.others.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/5 text-white/40">
                      <Icon.x className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-white/45">{c}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Elevate X */}
            <motion.div
              initial={{ opacity: 0, rotateY: 18, y: 40 }}
              whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.9,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative overflow-hidden rounded-[2rem] border border-ember/40 bg-gradient-to-br from-ember-700 via-ember-600 to-ember-800 p-8 shadow-[0_40px_120px_-30px_rgba(224,83,30,0.6)] md:p-10 [transform:translateZ(60px)]"
            >
              <div className="bg-dotgrid pointer-events-none absolute inset-0 opacity-30" />
              <h3 className="relative font-serif text-3xl text-white">
                Elevate X
                <span className="ml-1 align-super text-sm">™</span>
              </h3>
              <ul className="relative mt-8 space-y-5">
                {COMPARISON.us.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/20 text-white">
                      <Icon.check className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-medium text-white">{c}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
