#!/usr/bin/env node
// Adds search-engine text to each app's public/<name>/index.html, which the
// app's own deploy-web.sh replaces on every release. In the head: the title,
// a meta description, the canonical URL and share tags. In the body: a heading,
// the description and links home and to the source, for crawlers and screen
// readers (the app draws everything else).
//
// The description and links come from the project's showcase/showcase.json in
// its sibling checkout (the museum's plaque), unless APPS gives them here.
//
//   node scripts/app-pages.mjs            # every app below
//   node scripts/app-pages.mjs seek xmas  # just these
//
// A second run on the same page changes nothing.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const APPS = {
  cricket: { repo: "lightcricket", title: "Light Cricket – cricket batting game in your browser" },
  draw: { repo: "lightdraw", title: "LightDraw – shared 3D whiteboard in your browser" },
  explore: { repo: "lightandexplore", title: "Light & Explore – co-op action RPG in your browser" },
  life: { repo: "lightlifesim", title: "Light Life Simulator – 3D life sim for teens" },
  seek: { repo: "lightandseek", title: "Light & Seek – multiplayer hide-and-seek in your browser" },
  // No showcase/ folder: lightwaltz isn't in the museum.
  waltz: {
    repo: "lightwaltz",
    title: "Light Waltz – watch waltz routines in 3D",
    heading: "Light Waltz",
    description:
      "Build a waltz routine from ISTD figures, Newcomer to Gold, and watch a couple dance it in 3D from any angle. Generate a routine or choose each figure yourself, with music, footprints and step labels.",
    github: "https://github.com/andrewyao/lightwaltz",
  },
  xmas: { repo: "lightandxmas", title: "Light & Christmas – multiplayer Christmas freeze tag" },
};

const ORIGIN = "https://andrewyao.app";
const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PARENT = path.dirname(SITE);
const START = "<!-- app-pages:start -->";
const END = "<!-- app-pages:end -->";
// Exactly what update() inserts, each block on its own indented line, so removing it restores the page.
const BLOCK = new RegExp(`\\n[ \\t]*${START}[\\s\\S]*?${END}`, "g");
// Head tags this script owns; an app's own copies are removed. og:image stays when the app has one.
const OWNED = new Set(["name=description", "rel=canonical", "property=og:type", "property=og:url", "property=og:title", "property=og:description", "name=twitter:card"]);

function fail(msg) {
  console.error(`error: ${msg}`);
  process.exit(1);
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function appText(name) {
  const app = APPS[name];
  if (!app) fail(`unknown app '${name}'; add it to APPS in ${path.relative(SITE, fileURLToPath(import.meta.url))}`);
  let showcase = {};
  const file = path.join(PARENT, app.repo, "showcase/showcase.json");
  if (fs.existsSync(file)) showcase = JSON.parse(fs.readFileSync(file, "utf8"));
  const text = {
    title: app.title,
    heading: app.heading ?? showcase.title,
    description: app.description ?? showcase.description,
    github: app.github ?? showcase.github,
  };
  for (const [key, value] of Object.entries(text)) {
    if (typeof value !== "string" || !value.trim()) fail(`${name}: no ${key} in APPS or ${file}`);
  }
  const image = fs.existsSync(path.join(SITE, "public/museum", `${app.repo}.jpg`)) ? `${ORIGIN}/museum/${app.repo}.jpg` : null;
  return { ...text, url: `${ORIGIN}/${name}/`, image };
}

function attr(tag, key) {
  return tag.match(new RegExp(`\\s${key}\\s*=\\s*["']?([^"'\\s>]+)`, "i"))?.[1].toLowerCase();
}

function owned(tag) {
  return ["name", "property", "rel"].some((key) => OWNED.has(`${key}=${attr(tag, key)}`));
}

function update(name) {
  const file = path.join(SITE, "public", name, "index.html");
  if (!fs.existsSync(file)) fail(`no ${file}`);
  const t = appText(name);
  const html = fs.readFileSync(file, "utf8");

  let page = html.replace(BLOCK, "");
  const headEnd = page.search(/<\/head>/i);
  if (headEnd < 0) fail(`${file} has no </head>`);
  let head = page.slice(0, headEnd).replace(/[ \t]*<(meta|link)\b[^>]*>[ \t]*\n?/gi, (tag) => (owned(tag) ? "" : tag));
  const body = page.slice(headEnd);

  const titles = head.match(/<title>[\s\S]*?<\/title>/gi) ?? [];
  if (titles.length !== 1) fail(`${file} has ${titles.length} <title> elements, expected 1`);
  const hasImage = head.search(/property\s*=\s*["']?og:image["'\s>]/i) >= 0;
  const meta = [
    `<title>${esc(t.title)}</title>`,
    START,
    `<meta name="description" content="${esc(t.description)}" />`,
    `<link rel="canonical" href="${t.url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${t.url}" />`,
    `<meta property="og:title" content="${esc(t.title)}" />`,
    `<meta property="og:description" content="${esc(t.description)}" />`,
    ...(hasImage || !t.image ? [] : [`<meta property="og:image" content="${t.image}" />`]),
    ...(hasImage || t.image ? [`<meta name="twitter:card" content="summary_large_image" />`] : []),
    END,
  ].join("\n    ");
  head = head.replace(titles[0], meta);

  // Clipped rather than display: none, so it stays in the accessibility tree.
  const about = `${START}
    <section style="position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0">
      <h1>${esc(t.heading)}</h1>
      <p>${esc(t.description)}</p>
      <p>Made by <a href="${ORIGIN}/">Andrew Yao</a>. <a href="${esc(t.github)}">Source on GitHub</a>.</p>
    </section>
    ${END}`;
  const bodyOpen = body.match(/<body\b[^>]*>/i);
  if (!bodyOpen) fail(`${file} has no <body>`);
  const next = head + body.replace(bodyOpen[0], `${bodyOpen[0]}\n    ${about}`);

  if (next !== html) fs.writeFileSync(file, next);
  console.log(`==> [${name}] page text ${next === html ? "unchanged" : "updated"}`);
}

const names = process.argv.slice(2);
for (const name of names.length ? names : Object.keys(APPS)) update(name);
