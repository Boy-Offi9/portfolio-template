import { site } from "../config/site.js";
import Avatar from "./Avatar.jsx";
import Reveal from "./Reveal.jsx";

export default function Hero() {
  return (
    <header id="top" className="px-5 sm:px-8 md:px-12 pt-14 sm:pt-20 pb-16 sm:pb-24">
      <div className="max-w-5xl flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-12">
        {/* Avatar: stacked on top on mobile (md:order-2 pushes it to the
            right on desktop, where it also renders larger via the hidden
            md:block swap below). */}
        <Reveal className="md:order-2 md:self-center">
          <Avatar size={72} className="md:hidden" />
          <Avatar size={120} className="hidden md:block" />
        </Reveal>

        <div className="max-w-2xl md:order-1">
          <Reveal delay={80}>
            <div className="flex items-center gap-2 mb-6 font-mono text-xs text-muted">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              {site.availability} · {site.location}
            </div>
          </Reveal>

          <Reveal delay={140}>
            <h1 className="font-display font-semibold text-[13vw] sm:text-6xl md:text-7xl leading-[0.95] tracking-tight">
              {site.name}
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="font-sans text-lg sm:text-xl text-muted mt-4 max-w-xl">{site.tagline}</p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="font-sans text-sm bg-ink text-bg rounded-full px-5 py-2.5 hover:bg-accent transition-colors"
              >
                View work
              </a>
              {site.links.map((l) => (
                <a
                  key={l.label}
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                  className="glass font-sans text-sm text-muted rounded-full px-5 py-2.5 hover:border-accent hover:text-accent transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </header>
  );
}
