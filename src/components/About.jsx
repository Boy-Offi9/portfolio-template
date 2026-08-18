import { site } from "../config/site.js";
import Reveal from "./Reveal.jsx";

export default function About() {
  return (
    <section id="about" className="px-5 sm:px-8 md:px-12 py-14 sm:py-20 border-t border-ink/10">
      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-10 md:gap-16">
        <Reveal>
          <h2 className="font-mono text-xs sm:text-sm text-muted uppercase tracking-widest mb-6">About</h2>
          <p className="font-display font-medium text-2xl sm:text-3xl leading-snug max-w-2xl">{site.bio}</p>
        </Reveal>

        <Reveal delay={100}>
          <h3 className="font-mono text-xs sm:text-sm text-muted uppercase tracking-widest mb-6">Stack</h3>
          <div className="flex flex-wrap gap-2">
            {site.skills.map((skill) => (
              <span
                key={skill}
                className="glass font-sans text-sm rounded-full px-3.5 py-1.5 hover:bg-accent hover:text-white hover:border-accent transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
