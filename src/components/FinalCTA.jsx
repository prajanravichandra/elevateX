import { lazy, Suspense } from "react";
import Reveal from "./Reveal";
import { Icon } from "./Icons";
import Magnetic from "./Magnetic";

// Three.js is heavy — load the WebGL scene only when this section mounts.
const Scene3D = lazy(() => import("./Scene3D"));

export default function FinalCTA() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40">
      {/* WebGL 3D accent */}
      <Suspense fallback={null}>
        <Scene3D className="pointer-events-none absolute inset-0 opacity-90 [mask-image:radial-gradient(circle_at_center,#000_30%,transparent_72%)]" />
      </Suspense>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-900 to-transparent" />

      <div className="container-x relative z-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Ready to grow?</p>
          <h2 className="display-serif mt-5 text-5xl text-cream sm:text-6xl md:text-7xl">
            Ready to{" "}
            <span className="italic text-gradient-ember">scale</span> your
            business?
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-lg text-white/55">
            Build a strong brand. Generate consistent leads. Grow with
            performance marketing that's measured, optimized, and built to last.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <a href="#contact" className="btn-primary">
                Book Free Consultation
                <Icon.arrow className="h-4 w-4" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#pricing" className="btn-ghost">
                Get Proposal
              </a>
            </Magnetic>
          </div>

          <p className="mt-8 font-serif text-lg italic text-ember-300">
            Build → Brand → Scale.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
