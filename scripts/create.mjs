#!/usr/bin/env node
// Scaffolds a new portfolio from this template: copies the project (minus
// git/build artifacts), stamps your name and role into site.js, and prints
// the three steps that are left. No prompts, no network.
//
//   npm run create -- my-portfolio "Ada Lovelace" "Systems Engineer"

import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const [dir = "my-portfolio", name = "Your Name", role = "Developer"] = process.argv.slice(2);
const target = resolve(process.cwd(), dir);

if (existsSync(target)) {
  console.error(`\n  ${dir} already exists — pick another folder name.\n`);
  process.exit(1);
}

const template = resolve(dirname(fileURLToPath(import.meta.url)), "..");

cpSync(template, target, {
  recursive: true,
  filter: (src) =>
    !/(^|[\\/])(node_modules|dist|\.git|\.vercel)([\\/]|$)/.test(src),
});
mkdirSync(resolve(target, "node_modules"), { recursive: true });

// Stamp the identity fields so site.js greps cleanly even if someone has
// already edited the default values — replace only the template defaults.
const configPath = resolve(target, "src/config/site.js");
const config = readFileSync(configPath, "utf8")
  .replace('name: "Jordan Avery"', `name: ${JSON.stringify(name)}`)
  .replace('role: "Full-Stack Developer"', `role: ${JSON.stringify(role)}`);
writeFileSync(configPath, config);

execSync("git init", { cwd: target, stdio: "ignore" });

console.log(`
  Portfolio scaffolded at ./${dir}

  Three steps left, all in one file (${dir}/src/config/site.js):

    1. Swap the placeholder content: bio, projects, skills, links.
    2. Set siteUrl once you know where it will live.
    3. Deploy — \`npm run build\` outputs static files; Vercel/Netlify/GitHub
       Pages all serve dist/ with zero config.

  Then:

    cd ${dir}
    npm install
    npm run dev
`);
