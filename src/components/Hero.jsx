import { lazy, Suspense, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Icon } from "./Icons";
import Magnetic from "./Magnetic";

// Heavy WebGL — load lazily so first paint stays fast.
const HeroScene = lazy(() => import("./HeroScene"));

function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1200px) rotateY(${px * 10}deg) rotateX(${
      -py * 10
    }deg)`;
  };
  const reset = () => {
    if (ref.current)
      ref.current.style.transform =
        "perspective(1200px) rotateY(0deg) rotateX(0deg)";
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={`transition-transform duration-300 ease-out [transform-style:preserve-3d] ${className}`}
    >
      {children}
    </div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 md:pt-24"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 bg-dotgrid opacity-[0.5]" />
      {/* Animated aurora */}
      <div className="aurora-1 pointer-events-none absolute -left-40 top-0 h-[600px] w-[600px] rounded-full bg-ember/25 blur-[140px]" />
      <div className="aurora-2 pointer-events-none absolute right-[-10%] top-1/4 h-[560px] w-[560px] rounded-full bg-ember-700/25 blur-[160px]" />

      {/* Interactive WebGL crystal scene */}
      <Suspense fallback={null}>
        <HeroScene className="pointer-events-none absolute inset-y-0 right-[-8%] z-[2] hidden w-[70%] opacity-95 [mask-image:radial-gradient(circle_at_60%_50%,#000_42%,transparent_72%)] lg:block" />
      </Suspense>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-40 bg-gradient-to-t from-ink-900 to-transparent" />

      <motion.div
        style={{ y, opacity: fade }}
        className="container-x relative z-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]"
      >
        {/* Left copy */}
        <div>
          <motion.a
            href="#services"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-ember/30 bg-ember/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ember-300"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember" />
            Performance Marketing Agency
            <Icon.arrowUpRight className="h-3.5 w-3.5" />
          </motion.a>

          <h1 className="display-serif mt-6 text-5xl text-cream sm:text-6xl lg:text-7xl">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.8 }}
              className="block"
            >
              Scale <span className="italic text-gradient-ember">Faster</span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.8 }}
              className="block"
            >
              with Performance
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="block italic"
            >
              Marketing
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="mt-7 max-w-md text-lg leading-relaxed text-white/55"
          >
            Whether it's brand awareness, leads, or conversions, Elevate X helps
            you grow your business with strategic campaigns and high-converting
            creatives.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a href="#contact" className="btn-primary">
                Get a Free Strategy Call
                <Icon.arrow className="h-4 w-4" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#pricing" className="btn-ghost">
                View Plans
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-9 flex items-center gap-3 text-sm text-white/40"
          >
            <span className="font-serif text-base italic text-ember-300">
              Build → Brand → Scale.
            </span>
            <span className="hidden h-4 w-px bg-white/15 sm:block" />
            <span className="hidden sm:block">
              Transparent reporting. Real growth.
            </span>
          </motion.div>
        </div>

        {/* Right: 3D dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <TiltCard className="relative">
            <DashboardMock />
          </TiltCard>
        </motion.div>
      </motion.div>
    </section>
  );
}

function DashboardMock() {
  return (
    <div className="card-dark relative overflow-hidden p-5 shadow-[0_40px_120px_-30px_rgba(224,83,30,0.45)]">
      {/* top bar */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div className="flex items-center gap-2 font-serif text-sm text-cream">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-ember/15 font-serif italic text-ember">
            EX
          </span>
          Campaign Dashboard
        </div>
        <div className="flex gap-1.5">
          {["#e0531e", "#3f3a36", "#3f3a36"].map((c, i) => (
            <span
              key={i}
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: c }}
            />
          ))}
        </div>
      </div>

      {/* metric tiles */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          { k: "Leads", v: "1,284", d: "+38%" },
          { k: "CTR", v: "4.7%", d: "+1.2%" },
          { k: "ROAS", v: "6.3×", d: "+0.9×" },
        ].map((m) => (
          <div
            key={m.k}
            className="rounded-2xl border border-white/5 bg-white/[0.02] p-3"
          >
            <div className="font-mono text-[10px] uppercase tracking-widest text-white/40">
              {m.k}
            </div>
            <div className="mt-1 font-serif text-2xl text-cream">{m.v}</div>
            <div className="mt-0.5 text-[11px] font-medium text-emerald-400">
              {m.d}
            </div>
          </div>
        ))}
      </div>

      {/* chart */}
      <div className="mt-3 rounded-2xl border border-white/5 bg-white/[0.02] p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-white/60">Conversions</span>
          <span className="font-mono text-[10px] text-ember-300">
            Last 30 days
          </span>
        </div>
        <div className="mt-4 flex h-28 items-end gap-1.5">
          {[35, 48, 40, 62, 55, 74, 68, 88, 80, 96, 90, 100].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: 0.8 + i * 0.05, duration: 0.6 }}
              className="flex-1 rounded-t-md"
              style={{
                background:
                  i > 8
                    ? "linear-gradient(180deg,#e0531e,#9e3010)"
                    : "rgba(255,255,255,0.10)",
              }}
            />
          ))}
        </div>
      </div>

      {/* floating publish chip */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-3 top-24 flex items-center gap-2 rounded-full bg-ember px-4 py-2 text-xs font-semibold text-white shadow-[0_10px_30px_-6px_rgba(224,83,30,0.7)]"
      >
        <Icon.spark className="h-3.5 w-3.5" />
        Campaign Live
      </motion.div>
    </div>
  );
}
