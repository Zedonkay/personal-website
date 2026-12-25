// Usage: node scripts/shots.mjs [SITE_DIR=_site] [OUT_DIR=/tmp/personal-website-shots] [--pages home,blog] [--widths mobile,desktop] [--jobs 6]
//
// Serves a built site (scripts/build) in-process and takes full-page screenshots of the main pages
// at mobile / tablet / desktop widths, printing horizontal overflow and console errors per page.
// Pages run in parallel and wait for `load` + web fonts rather than `networkidle`, which on this
// site waits on analytics beacons; analytics hosts are blocked since they never affect layout.
// Needs playwright: `npm --prefix config install && npx --prefix config playwright install chromium`.
import { createRequire } from "module";
import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const repo = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { chromium } = createRequire(path.join(repo, "config/package.json"))("playwright");

const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i < 0 ? dflt : args.splice(i, 2)[1];
};
const onlyPages = opt("pages", null)?.split(",");
const onlyWidths = opt("widths", null)?.split(",");
const jobs = +opt("jobs", 6);
const [root = path.join(repo, "_site"), outDir = "/tmp/personal-website-shots"] = args;

const PAGES = {
  home: "/",
  publications: "/publications/",
  projects: "/projects/",
  library: "/library/",
  blog: "/blog/",
  news: "/news/",
  cmr: "/projects/CMR/",
  fada: "/projects/fada/",
  eigenbot: "/projects/eigenbot/",
  notfound: "/nope/",
};
const WIDTHS = { mobile: [390, 844], tablet: [820, 1180], desktop: [1440, 900] };
const BLOCK = /googletagmanager|google-analytics|cronitor|openpanel|smallcounter/;
const TYPES = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".pdf": "application/pdf",
};

const server = http
  .createServer((req, res) => {
    let f = path.join(root, decodeURIComponent(req.url.split("?")[0]));
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
    if (!fs.existsSync(f)) {
      f = path.join(root, "404.html");
      res.statusCode = 404;
    }
    res.setHeader("content-type", TYPES[path.extname(f)] || "application/octet-stream");
    fs.createReadStream(f).pipe(res);
  })
  .listen(0, "127.0.0.1");
await new Promise((r) => server.once("listening", r));
const base = `http://127.0.0.1:${server.address().port}`;

fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch();
const tasks = [];
for (const [w, viewport] of Object.entries(WIDTHS))
  if (!onlyWidths || onlyWidths.includes(w))
    for (const [name, url] of Object.entries(PAGES)) if (!onlyPages || onlyPages.includes(name)) tasks.push({ w, viewport, name, url });

const t0 = Date.now();
async function shoot({ w, viewport: [width, height], name, url }) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  await ctx.route(BLOCK, (route) => route.fulfill({ status: 204, body: "" }));
  const page = await ctx.newPage();
  const errs = [];
  page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  page.on("pageerror", (e) => errs.push(String(e)));
  await page.goto(base + url, { waitUntil: "load", timeout: 20000 }).catch((e) => errs.push(String(e)));
  await page.evaluate(() => document.fonts.ready).catch(() => {});
  await page.waitForTimeout(300);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  await page.screenshot({ path: `${outDir}/${name}-${w}.png`, fullPage: true });
  console.log(w, name, "overflow", overflow, errs.length ? "ERR " + errs.slice(0, 3).join(" | ") : "");
  await ctx.close();
}
const queue = [...tasks];
await Promise.all(
  Array.from({ length: Math.min(jobs, tasks.length) }, async () => {
    while (queue.length) await shoot(queue.shift());
  })
);
await browser.close();
server.close();
console.log(`${tasks.length} screenshots in ${((Date.now() - t0) / 1000).toFixed(1)}s -> ${outDir}`);
