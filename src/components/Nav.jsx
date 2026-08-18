import { site } from "../config/site.js";
import Avatar from "./Avatar.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import ContactDialog from "./ContactDialog.jsx";

export default function Nav() {
  return (
    <nav className="glass sticky top-0 z-20 flex items-center justify-between px-5 sm:px-8 md:px-12 py-3 border-x-0 border-t-0">
      <a href="#top" className="flex items-center gap-2.5 font-display font-semibold text-lg">
        <Avatar size={28} />
        {site.name}
      </a>
      <div className="flex items-center gap-3 sm:gap-6 font-sans text-sm text-muted">
        <a href="#work" className="hidden sm:inline hover:text-ink transition-colors">
          Work
        </a>
        <a href="#about" className="hidden sm:inline hover:text-ink transition-colors">
          About
        </a>
        <ContactDialog className="hidden sm:inline text-ink border border-ink/15 rounded-full px-4 py-1.5 hover:border-accent hover:text-accent transition-colors">
          Get in touch
        </ContactDialog>
        <ContactDialog className="sm:hidden text-ink border border-ink/15 rounded-full px-3 py-1.5 text-sm hover:border-accent hover:text-accent transition-colors">
          Contact
        </ContactDialog>
        <ThemeToggle />
      </div>
    </nav>
  );
}
