import { useEffect, useState } from "react";
import { site } from "../config/site.js";
import { slugify } from "../utils/placeholder.js";
import ProjectRow from "./ProjectRow.jsx";
import Reveal from "./Reveal.jsx";

// The project open in the URL hash ("#slug"), so an expanded project is a
// link you can send. Kept here, one level above the rows, so only one row is
// open at a time and back/forward and manual hash edits behave.
function projectFromHash() {
  const slug = decodeURIComponent(location.hash.replace(/^#/, ""));
  return site.projects.some((p) => slugify(p.title) === slug) ? slug : null;
}

export default function ProjectsIndex() {
  const [openSlug, setOpenSlug] = useState(projectFromHash);

  useEffect(() => {
    const onHashChange = () => setOpenSlug(projectFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  function toggle(slug) {
    setOpenSlug((current) => {
      const next = current === slug ? null : slug;
      // pushState, not replaceState, so the browser's back button really
      // closes an opened project; popstate drives the hashchange listener.
      const hash = next ? `#${next}` : `${location.pathname}${location.search}`;
      history.pushState(null, "", hash);
      return next;
    });
  }

  return (
    <section id="work" className="px-5 sm:px-8 md:px-12 py-14 sm:py-20 border-t border-ink/10">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-mono text-xs sm:text-sm text-muted uppercase tracking-widest">Selected work</h2>
        <span className="font-mono text-xs sm:text-sm text-muted">{site.projects.length} projects</span>
      </div>

      <div className="mt-6">
        {site.projects.map((project, i) => {
          const slug = slugify(project.title);
          return (
            <Reveal key={project.title} delay={i * 60}>
              <ProjectRow
                project={project}
                index={i}
                open={openSlug === slug}
                onToggle={() => toggle(slug)}
              />
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
