import { useState } from "react";
import { slugify } from "../utils/placeholder.js";
import ProjectPlaceholder from "./ProjectPlaceholder.jsx";

export default function ProjectRow({ project, index, open, onToggle }) {
  const [copied, setCopied] = useState(false);

  // The shareable deep link: "#slug" opens this row for anyone who opens it.
  function shareLink() {
    const url = `${location.origin}${location.pathname}#${slugify(project.title)}`;
    if (navigator.share) {
      navigator.share({ title: project.title, url }).catch(() => {});
      return;
    }
    navigator.clipboard?.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div id={slugify(project.title)} className="border-b border-ink/10 group scroll-mt-24">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="w-full flex items-center gap-4 sm:gap-6 py-5 sm:py-6 text-left transition-transform duration-300 hover:translate-x-1"
      >
        <span className="font-mono text-xs sm:text-sm text-muted w-6 sm:w-8 shrink-0">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="font-display font-semibold text-2xl sm:text-4xl md:text-5xl group-hover:text-accent transition-colors flex-1">
          {project.title}
        </span>

        <span className="hidden sm:block font-sans text-sm text-muted shrink-0">{project.year}</span>

        <span
          className={`font-mono text-lg text-muted shrink-0 transition-transform duration-300 ${
            open ? "rotate-45 text-accent" : ""
          }`}
        >
          +
        </span>
      </button>

      <div
        className={`grid overflow-hidden transition-all duration-400 ease-in-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        } print:grid-rows-[1fr] print:opacity-100`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="glass rounded-2xl flex flex-col sm:flex-row gap-5 sm:gap-8 p-5 sm:p-6 mb-8 sm:mb-10 ml-0 sm:ml-14">
            <div className="w-full sm:w-56 h-36 sm:h-40 rounded-xl overflow-hidden shrink-0">
              <ProjectPlaceholder project={project} />
            </div>
            <div className="flex-1">
              <p className="font-sans text-sm text-muted mb-1">{project.role}</p>
              <p className="font-sans text-base text-ink/90 max-w-xl mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] text-muted border border-ink/15 rounded-full px-2.5 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-4 items-center">
                {project.url && project.url !== "#" && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-sans text-sm text-accent hover:underline"
                  >
                    View project →
                  </a>
                )}
                <button
                  type="button"
                  onClick={shareLink}
                  className="font-mono text-xs text-muted border border-ink/15 rounded-full px-3 py-1.5 hover:text-accent hover:border-accent transition-colors print:hidden"
                >
                  {copied ? "Link copied" : "Copy link"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
