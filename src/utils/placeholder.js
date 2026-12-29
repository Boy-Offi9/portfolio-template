export function getInitials(text) {
  return text
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// Deterministic hue per string so generated placeholders get a distinct,
// stable tint without needing any image assets.
export function hueOffset(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) % 360;
  return hash;
}

// Treats undefined/null/""/whitespace-only as "not set" — so a config field
// left as an empty string, or with accidental trailing spaces, behaves the
// same as omitting it entirely, and falls through the placeholder chain.
export function hasValue(str) {
  return typeof str === "string" && str.trim().length > 0;
}

// URL-safe slug for shareable project deep links: "#about-the-name".
export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
