// ─────────────────────────────────────────────────────────────────────────
// This is the only file you need to edit to make this portfolio yours.
// Everything below renders directly — swap the values, keep the shape.
// ─────────────────────────────────────────────────────────────────────────

export const site = {
  name: "Jordan Avery",
  role: "Full-Stack Developer",
  tagline: "I build fast, dependable software — mostly APIs, sometimes interfaces.",
  bio: "Five years shipping backend systems and the occasional frontend when nobody else wants to. I like small tools that do one thing well, and I write the kind of code I'd want to inherit.",
  location: "Remote",
  availability: "Open to new projects",

  // Where this portfolio is hosted (e.g. "https://you.dev"). Used for the
  // og:url social tag. Leave it empty if you do not know yet.
  siteUrl: "",

  // Festival effects: snow at Christmas, confetti at New Year, embers at
  // Halloween, hearts on Valentine's Day — picked automatically from the
  // date. "off" disables them; or force one year-round with its id:
  // "christmas" | "newyear" | "halloween" | "valentines".
  seasonalEffects: "auto",

  // Your photo — a local path under public/assets/avatar/ (e.g.
  // "/assets/avatar/me.jpg") or a full image URL both work. Leave it an
  // empty string for a generated initials avatar — no asset required.
  avatar: "https://avatars.githubusercontent.com/u/193658509?v=4",

  // Accent color as "R G B" (space-separated, no commas) — used everywhere
  // via a CSS variable, so this one line reskins the whole site.
  accentColor: "79 70 229", // indigo. Try "16 130 92" (green) or "190 60 40" (rust).

  email: "hello@example.com",
  links: [
    { label: "GitHub", url: "https://github.com/yourname" },
    { label: "LinkedIn", url: "https://linkedin.com/in/yourname" },
    { label: "Resume", url: "#" },
  ],

  skills: [
    "TypeScript",
    "Node.js",
    "React",
    "PostgreSQL",
    "Docker",
    "AWS",
    "GraphQL",
    "Python",
  ],

  // Each project's picture, in order of priority:
  //   1. "image"  — a local path (/assets/projects/...) or a full URL, either works
  //   2. "repo"   — "owner/name" pulls that GitHub repo's preview card automatically
  //   3. neither  — a generated color-block placeholder, zero assets needed
  // Leave "image" and "repo" as empty strings to skip straight to the placeholder.
  projects: [
    {
      title: "Ledgerline",
      role: "Lead Developer",
      year: "2025",
      description:
        "Real-time expense tracking API for small teams. Built the event-sourced ledger core and the reconciliation engine.",
      tags: ["Node.js", "PostgreSQL", "Event Sourcing"],
      url: "#",
      image: "",
      repo: "expressjs/express", // example — swap for your own "owner/repo"
    },
    {
      title: "Fieldnote",
      role: "Full-Stack Developer",
      year: "2024",
      description:
        "Offline-first note-taking app for field researchers. Sync engine handles conflict resolution across spotty connections.",
      tags: ["React Native", "CRDT", "SQLite"],
      url: "#",
      image: "",
      repo: "",
    },
    {
      title: "Waypoint",
      role: "Backend Developer",
      year: "2023",
      description:
        "Internal routing and dispatch service processing ~40k location events per minute at peak.",
      tags: ["Go", "Redis", "Kubernetes"],
      url: "#",
      image: "",
      repo: "",
    },
    {
      title: "Small Batch",
      role: "Solo project",
      year: "2022",
      description:
        "A recipe-scaling tool for home bakers. Built to learn Svelte, ended up being used more than expected.",
      tags: ["Svelte", "SQLite"],
      url: "#",
      image: "",
      repo: "",
    },
  ],
};
