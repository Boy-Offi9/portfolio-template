import { site } from "../config/site.js";
import Reveal from "./Reveal.jsx";
import ContactDialog from "./ContactDialog.jsx";

export default function Footer() {
  return (
    <footer className="px-5 sm:px-8 md:px-12 py-14 sm:py-20 border-t border-ink/10">
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
          <div>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-4">Let's talk.</h2>
            <div className="flex flex-wrap items-center gap-4">
              <ContactDialog className="font-sans text-sm bg-ink text-bg rounded-full px-5 py-2.5 hover:bg-accent transition-colors">
                Send a message
              </ContactDialog>
              <a
                href={`mailto:${site.email}`}
                className="font-sans text-sm text-accent hover:underline break-all"
              >
                {site.email}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 font-sans text-sm">
            {site.links.map((l) => (
              <a
                key={l.label}
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="text-muted hover:text-ink transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <p className="font-mono text-xs text-muted/60 mt-14">
          © {new Date().getFullYear()} {site.name}
        </p>
      </Reveal>
    </footer>
  );
}
