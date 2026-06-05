import Reveal from "./Reveal";

export default function Founder() {
  return (
    <section className="relative py-28 md:py-36">
      <div className="container-x">
        <div className="card-dark relative overflow-hidden p-8 md:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-ember/15 blur-[100px]" />
          <div className="relative grid gap-10 md:grid-cols-[auto_1fr] md:gap-14">
            {/* avatar / signature */}
            <Reveal className="flex md:flex-col md:items-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-ember/30 bg-ember/10 font-serif text-4xl italic text-ember">
                EX
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="eyebrow">Founder message</p>
              <h2 className="display-serif mt-4 text-3xl text-cream sm:text-4xl">
                Hey, I'm the founder of{" "}
                <span className="italic text-gradient-ember">Elevate X</span>
              </h2>
              <div className="mt-6 space-y-4 text-white/60 md:text-lg md:leading-relaxed">
                <p>
                  We started Elevate X with a simple goal: help businesses grow
                  faster using smart marketing strategies and high-performing
                  creatives.
                </p>
                <p>
                  Many businesses struggle with low reach, poor leads, and
                  inconsistent marketing results. That's why we focus on
                  performance-driven campaigns designed to generate quality
                  leads, improve brand visibility, and scale businesses
                  sustainably.
                </p>
                <p className="font-serif text-xl italic text-cream">
                  At Elevate X, we don't just run ads — we build growth systems.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
