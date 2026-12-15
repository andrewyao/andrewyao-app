#!/usr/bin/env node
// Rebuilds the museum from each project's showcase/ folder (in its sibling
// checkout): copies screenshot.jpg and the optional demo.mp4 into
// public/museum/<id>.*, and rewrites the #exhibits list in public/index.html
// between the exhibits:start and exhibits:end markers.
//
//   node scripts/sync-museum.mjs
//
// The order here is the walk around the room and must match SLOTS in
// public/museum/museum.js.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ORDER = [
  "lightphotos",
  "lightandxmas",
  "lightcricket",
  "lightandexplore",
  "lightandseek",
  "lightlifesim",
  "lightdisks",
  "lightdraw",
  "lightdub",
  "lightasks",
  "lightweb",
  "lightchess",
  "lightremote",
];

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PARENT = path.dirname(SITE);
const MUSEUM = path.join(SITE, "public/museum");
const INDEX = path.join(SITE, "public/index.html");
const START = "<!-- exhibits:start -->";
const END = "<!-- exhibits:end -->";

function fail(msg) {
  console.error(`error: ${msg}`);
  process.exit(1);
}

function readShowcase(id) {
  const dir = path.join(PARENT, id, "showcase");
  const file = path.join(dir, "showcase.json");
  if (!fs.existsSync(file)) fail(`no ${file}`);
  let s;
  try {
    s = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    fail(`${file}: ${e.message}`);
  }
  for (const key of ["title", "built", "description", "github"]) {
    if (typeof s[key] !== "string" || !s[key].trim()) fail(`${file}: "${key}" must be a non-empty string`);
  }
  if (typeof s.open?.href !== "string" || typeof s.open?.label !== "string") {
    fail(`${file}: "open" must have string "href" and "label"`);
  }
  if (!fs.existsSync(path.join(dir, "screenshot.jpg"))) fail(`no ${path.join(dir, "screenshot.jpg")}`);
  return { ...s, dir, video: fs.existsSync(path.join(dir, "demo.mp4")) };
}

// Width and height from the first start-of-frame marker.
function jpegSize(file) {
  const b = fs.readFileSync(file);
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) fail(`${file}: not a JPEG it can read`);
    const marker = b[i + 1];
    const len = b.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  fail(`${file}: no frame size found`);
}

function copyIfChanged(from, to) {
  if (fs.existsSync(to) && fs.readFileSync(from).equals(fs.readFileSync(to))) return;
  fs.copyFileSync(from, to);
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function exhibit(id, s) {
  const { width, height } = jpegSize(path.join(s.dir, "screenshot.jpg"));
  const style = s.imagePosition ? ` style="object-position: ${esc(s.imagePosition)}"` : "";
  const video = s.video ? ` data-video="/museum/${id}.mp4"` : "";
  // Projects without a web version link to their GitHub instead of an app. Say so rather than
  // making them look like playable web apps.
  const hasWeb = s.open.href !== s.github;
  const openLabel = hasWeb ? s.open.label : "Web version not available";
  const web = hasWeb ? "" : ` data-web="false"`;
  const content = `            <img src="/museum/${id}.jpg" width="${width}" height="${height}" alt="" loading="lazy"${style} />
            <h2>${esc(s.title)}</h2>
            <small>Built ${esc(s.built)}</small>
            <p>${esc(s.description)}</p>${hasWeb ? "" : `\n            <span class="unavailable">Web version not available</span>`}`;
  const main = hasWeb
    ? `\n          <a class="exhibit" href="${esc(s.open.href)}">\n${content}\n          </a>`
    : `\n          <div class="exhibit">\n${content}\n          </div>`;
  const source = `\n          <a class="source" href="${esc(s.github)}">Source on GitHub</a>`;
  return `        <li id="${id}" data-built="${esc(s.built)}" data-open="${esc(openLabel)}" data-github="${esc(s.github)}"${web}${video}>${main}${source}
        </li>`;
}

const items = ORDER.map((id) => {
  const s = readShowcase(id);
  copyIfChanged(path.join(s.dir, "screenshot.jpg"), path.join(MUSEUM, `${id}.jpg`));
  const mp4 = path.join(MUSEUM, `${id}.mp4`);
  if (s.video) copyIfChanged(path.join(s.dir, "demo.mp4"), mp4);
  else fs.rmSync(mp4, { force: true });
  return exhibit(id, s);
});

const html = fs.readFileSync(INDEX, "utf8");
const a = html.indexOf(START);
const b = html.indexOf(END);
if (a < 0 || b < a) fail(`${INDEX} has no ${START} … ${END} block`);
const next = `${html.slice(0, a + START.length)}\n${items.join("\n")}\n        ${html.slice(b)}`;
if (next !== html) fs.writeFileSync(INDEX, next);
console.log(`==> Museum synced: ${ORDER.length} exhibits`);
