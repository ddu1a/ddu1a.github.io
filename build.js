#!/usr/bin/env node
/* Build script.js from photos.json + gallery.js.
   Run `node build.js` in this folder after editing photos.json. */

const fs = require("fs");
const path = require("path");

const dir = __dirname;
const photos = JSON.parse(fs.readFileSync(path.join(dir, "photos.json"), "utf8"));
const gallery = fs.readFileSync(path.join(dir, "gallery.js"), "utf8");

if (!Array.isArray(photos) || !photos.length) throw new Error("photos.json must be a non-empty array of categories");

const ids = new Set();
const shots = {};
const inside = {};
const lines = [];
lines.push("const categories = [");

for (const cat of photos) {
  if (!cat.id || !cat.title || !Array.isArray(cat.photos)) throw new Error("Invalid category: " + JSON.stringify(cat));
  lines.push("  {");
  lines.push("    id: " + JSON.stringify(cat.id) + ",");
  lines.push("    title: " + JSON.stringify(cat.title) + ",");
  lines.push("    photos: [");
  for (const p of cat.photos) {
    for (const key of ["display", "thumb", "w", "h", "alt", "caption"]) {
      if (p[key] === undefined || p[key] === null) throw new Error("Missing " + key + " in " + JSON.stringify(p));
    }
    for (const file of [p.display, p.thumb]) {
      if (!fs.existsSync(path.join(dir, file))) throw new Error("Missing file: " + file);
    }
    const photoSlug = s => String(s).replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]+/g, "_").toLowerCase();
    const id = cat.id + "-" + photoSlug(p.display.trim());
    if (ids.has(id)) throw new Error("Duplicate photo id: " + id);
    ids.add(id);
    const { exif, tag, ...entry } = p;
    if (exif) shots[p.thumb] = exif;
    if (tag) inside[p.thumb] = tag;
    lines.push("      " + JSON.stringify(entry) + "," + (exif || tag ? " // " + id : ""));
  }
  lines.push("    ]");
  lines.push("  },");
}
lines.push("];");
lines.push("const inside = " + JSON.stringify(inside) + ";");
lines.push("const shots = " + JSON.stringify(shots) + ";");

const header = [
  "/* ───────────────────────────────────────────────────────────────────────",
  "   GENERATED from photos.json by build.js — edit photos.json, not this file.",
  "   Add your own alt / caption / exif / tag text there, then run: node build.js",
  "   ─────────────────────────────────────────────────────────────────────── */",
  ""
].join("\n");

const out = header + lines.join("\n") + "\n" + gallery;
fs.writeFileSync(path.join(dir, "script.js"), out.replace(/\n/g, "\r\n"), "utf8");
console.log("Built script.js from " + ids.size + " photos (" + Object.keys(shots).length + " with EXIF).");
