import { site } from "../config/site.js";
import ProjectRow from "./ProjectRow.jsx";
import Reveal from "./Reveal.jsx";

export default function ProjectsIndex() {
  return (
    <section id="work" className="px-5 sm:px-8 md:px-12 py-14 sm:py-20 border-t border-ink/10">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-mono text-xs sm:text-sm text-muted uppercase tracking-widest">Selected work</h2>
        <span className="font-mono text-xs sm:text-sm text-muted">{site.projects.length} projects</span>
      </div>

      <div className="mt-6">
        {site.projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 60}>
            <ProjectRow project={project} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
