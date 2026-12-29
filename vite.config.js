import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { site } from "./src/config/site.js";

/**
 * Builds the social preview (Open Graph / Twitter) meta from site.js, so a
 * shared link shows the portfolio's real name, bio and image instead of the
 * template's defaults. Runs at build time because social crawlers do not run
 * JavaScript — runtime document.title alone never reaches them.
 */
function socialMeta() {
  const escape = (value) =>
    String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  const description = site.tagline || site.bio || site.role;
  const tags = [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escape(site.name)} — ${escape(site.role)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${escape(site.name)} — ${escape(site.role)}" />`,
    `<meta name="twitter:description" content="${escape(description)}" />`,
  ];
  if (site.avatar) tags.push(`<meta property="og:image" content="${escape(site.avatar)}" />`);
  if (site.siteUrl) tags.push(`<meta property="og:url" content="${escape(site.siteUrl)}" />`);

  return {
    name: "social-meta",
    transformIndexHtml() {
      return tags.map((html) => ({ tag: "meta", attrs: attrsOf(html), injectTo: "head" }));
    },
  };
}

/** Pulls the attribute pairs back out of the tag strings above. */
function attrsOf(tag) {
  const attrs = {};
  for (const [, key, value] of tag.matchAll(/([a-zA-Z:]+)="([^"]*)"/g)) attrs[key] = value;
  return attrs;
}

export default defineConfig({
  plugins: [react(), socialMeta()],
});
