// Renders each public page to static HTML after `vite build`, so the text
// is in the served file before any JavaScript runs. The client still mounts
// with createRoot and replaces this markup.
import { build } from "vite";
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const dist = join(root, "dist");
const ssrOut = join(root, "node_modules/.prerender");

await build({
  logLevel: "warn",
  build: { ssr: "src/entry-server.jsx", outDir: ssrOut, emptyOutDir: true },
});

const PAGES = {
  "/": {
    title: "Evolveus: online exams for universities",
    description:
      "Evolveus shows each student what to practise next: an exam platform for universities that runs the paper, the exam, marking and reports in one system.",
  },
  "/product": {
    title: "Product · Evolveus",
    description: "How each step of a university exam in Evolveus leads to every student's next step.",
  },
  "/compare": {
    title: "Compare · Evolveus",
    description: "How Evolveus compares with other ways universities run exams.",
  },
  "/about": {
    title: "About · Evolveus",
    description: "Who builds Evolveus, the online exam platform for universities.",
  },
};

// Minimal browser globals so components that touch them during render don't crash.
const store = {};
const noop = () => {};
const fakeEl = () => ({ style: {}, classList: { add: noop, remove: noop, toggle: noop }, setAttribute: noop, appendChild: noop });
globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => (store[k] = String(v)), removeItem: (k) => delete store[k] };
globalThis.matchMedia = () => ({ matches: false, addEventListener: noop, removeEventListener: noop, addListener: noop, removeListener: noop });
globalThis.document = {
  documentElement: { dataset: {}, style: {} },
  body: fakeEl(),
  getElementById: () => null,
  querySelector: () => null,
  querySelectorAll: () => [],
  createElement: fakeEl,
  addEventListener: noop,
  removeEventListener: noop,
};
globalThis.window = globalThis;
globalThis.addEventListener = noop;
globalThis.removeEventListener = noop;
globalThis.history = { replaceState: noop, pushState: noop };
globalThis.requestAnimationFrame = noop;
globalThis.innerWidth = 1280;
globalThis.innerHeight = 800;

const { render } = await import(pathToFileURL(join(ssrOut, "entry-server.js")).href);
const template = await readFile(join(dist, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const SITE = "https://evolveus.in";

for (const [path, meta] of Object.entries(PAGES)) {
  globalThis.location = { pathname: path, hash: "", search: "", href: SITE + path };
  let html;
  try {
    html = render();
  } catch (err) {
    console.warn(`prerender: skipped ${path} (${err.message})`);
    continue;
  }
  const head = [
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<link rel="canonical" href="${SITE}${path}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Evolveus" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${SITE}${path}" />`,
    `<meta property="og:image" content="${SITE}/evolveus-mark.png" />`,
    `<meta name="twitter:card" content="summary" />`,
    path === "/"
      ? `<script type="application/ld+json">${JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Evolveus",
          url: SITE,
          applicationCategory: "EducationalApplication",
          operatingSystem: "Web",
          description: meta.description,
        })}</script>`
      : "",
  ].join("\n        ");
  const out = template
    .replace(/<title>.*?<\/title>/, `<title>${esc(meta.title)}</title>\n        ${head}`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  const file = path === "/" ? join(dist, "index.html") : join(dist, path.slice(1), "index.html");
  await mkdir(join(file, ".."), { recursive: true });
  await writeFile(file, out);
  console.log(`prerender: ${path} (${Math.round(html.length / 1024)} KB of markup)`);
}

await rm(ssrOut, { recursive: true, force: true });
