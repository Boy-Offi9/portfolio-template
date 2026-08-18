import { useState } from "react";
import { getInitials, hueOffset, hasValue } from "../utils/placeholder.js";

// GitHub renders a social-preview card for every public repo at this URL —
// no auth or API key needed. Used as the middle tier of the fallback chain.
function githubPreviewUrl(repo) {
  return `https://opengraph.githubassets.com/1/${repo.trim()}`;
}

function GradientBlock({ project, className }) {
  const hue = hueOffset(project.title);
  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(135deg, rgb(var(--color-accent)) 0%, hsl(${hue} 55% 55%) 100%)`,
      }}
    >
      <span className="font-display font-semibold text-white/90 text-5xl sm:text-6xl select-none">
        {getInitials(project.title)}
      </span>
    </div>
  );
}

export default function ProjectPlaceholder({ project, className = "" }) {
  const [repoPreviewFailed, setRepoPreviewFailed] = useState(false);

  // Tier 1: an explicit image always wins — local path or full URL, either works.
  if (hasValue(project.image)) {
    return (
      <img
        src={project.image.trim()}
        alt={project.title}
        className={`object-cover w-full h-full ${className}`}
      />
    );
  }

  // Tier 2: a GitHub repo preview card, if a repo was given and it loads.
  if (hasValue(project.repo) && !repoPreviewFailed) {
    return (
      <img
        src={githubPreviewUrl(project.repo)}
        alt={`${project.title} — GitHub preview`}
        className={`object-cover w-full h-full ${className}`}
        onError={() => setRepoPreviewFailed(true)}
      />
    );
  }

  // Tier 3: generated gradient block — always works, zero assets needed.
  return <GradientBlock project={project} className={className} />;
}
