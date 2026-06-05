import Logo from "./Logo";
import { NAV_LINKS } from "../lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-ink-800/50">
      <div className="container-x py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/45">
              A performance-driven digital marketing agency helping businesses
              build their brand, attract the right audience, and scale
              effectively.
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">
              Navigate
            </p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-white/60 transition-colors hover:text-ember-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">
              Get in touch
            </p>
            <ul className="mt-5 space-y-3 text-sm text-white/60">
              <li>
                <a
                  href="#contact"
                  className="transition-colors hover:text-ember-300"
                >
                  Book a strategy call
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@elevatex.agency"
                  className="transition-colors hover:text-ember-300"
                >
                  hello@elevatex.agency
                </a>
              </li>
            </ul>
            <a href="#contact" className="btn-primary mt-6 !px-6 !py-2.5">
              Get a Free Call
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-white/35 sm:flex-row">
          <p>© {new Date().getFullYear()} Elevate X. Build. Brand. Scale.</p>
          <p className="font-mono">Crafted for performance.</p>
        </div>
      </div>
    </footer>
  );
}
