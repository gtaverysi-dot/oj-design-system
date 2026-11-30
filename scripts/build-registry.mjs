#!/usr/bin/env node
// Generates registry.json from app/globals.css + components/ui, then runs
// `shadcn build` so every item is served from /r/<name>.json.
//
// Tokens live ONLY in app/globals.css. This script copies them into the
// `ojph-theme` registry item so consuming apps get identical values.
//
//   REGISTRY_URL=https://design.example.com npm run registry:build

import { execSync } from "node:child_process"
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"

const REGISTRY_URL = (process.env.REGISTRY_URL ?? "http://localhost:3000").replace(/\/$/, "")
const url = (name) => `${REGISTRY_URL}/r/${name}.json`

const css = readFileSync("app/globals.css", "utf8")

/** Returns the body of the first `{ … }` block following `header`. */
function blockAfter(source, header, from = 0) {
  const start = source.indexOf(header, from)
  if (start === -1) return null
  const open = source.indexOf("{", start)
  let depth = 0
  for (let i = open; i < source.length; i++) {
    if (source[i] === "{") depth++
    else if (source[i] === "}" && --depth === 0) {
      return { body: source.slice(open + 1, i), end: i + 1 }
    }
  }
  throw new Error(`Unclosed block after ${header}`)
}

const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "")

/** Parses `--name: value;` declarations into { name: value } (no leading --). */
function vars(body) {
  const out = {}
  for (const m of stripComments(body).matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) {
    out[m[1]] = m[2].trim()
  }
  return out
}

/** Parses plain declarations + one level of nested @media into an object. */
function rules(body) {
  const out = {}
  const src = stripComments(body)
  const media = [...src.matchAll(/(@media[^{]+)\{([^}]*)\}/g)]
  const flat = src.replace(/@media[^{]+\{[^}]*\}/g, "")
  for (const m of flat.matchAll(/([\w-]+)\s*:\s*([^;]+);/g)) {
    out[m[1]] = m[2].trim()
  }
  // Media queries go last so they override the base declarations.
  for (const m of media) out[m[1].trim()] = rules(m[2])
  return out
}

const primitives = vars(blockAfter(css, "@theme {").body)
const themeInline = vars(blockAfter(css, "@theme inline").body)
// The font vars are wired up by the registry:font items.
delete themeInline["font-sans"]
delete themeInline["font-heading"]
const light = vars(blockAfter(css, ":root {").body)

const utilities = {}
let cursor = 0
for (;;) {
  const idx = css.indexOf("@utility ", cursor)
  if (idx === -1) break
  const name = css.slice(idx, css.indexOf("{", idx)).trim()
  const block = blockAfter(css, name, idx)
  utilities[name] = rules(block.body)
  cursor = block.end
}

const uiDeps = {
  alert: { deps: ["class-variance-authority"] },
  "alert-dialog": { deps: ["radix-ui"], reg: ["button"] },
  avatar: { deps: ["radix-ui"] },
  badge: { deps: ["class-variance-authority", "radix-ui"] },
  button: { deps: ["class-variance-authority", "radix-ui"] },
  card: {},
  checkbox: { deps: ["radix-ui", "lucide-react"] },
  dialog: { deps: ["radix-ui", "lucide-react"], reg: ["button"] },
  "dropdown-menu": { deps: ["radix-ui", "lucide-react"] },
  field: { deps: ["class-variance-authority", "lucide-react"], reg: ["label", "separator", "tooltip"] },
  input: {},
  "input-group": { deps: ["class-variance-authority"], reg: ["button", "input", "textarea"] },
  label: { deps: ["radix-ui"] },
  popover: { deps: ["radix-ui"] },
  progress: { deps: ["radix-ui"] },
  "radio-group": { deps: ["radix-ui"] },
  select: { deps: ["radix-ui", "lucide-react"], reg: ["input"] },
  separator: { deps: ["radix-ui"] },
  skeleton: {},
  sonner: { deps: ["sonner", "lucide-react"] },
  spinner: { deps: ["lucide-react"] },
  switch: { deps: ["radix-ui"] },
  tabs: { deps: ["class-variance-authority", "radix-ui"] },
  textarea: { reg: ["input"] },
  tooltip: { deps: ["radix-ui"] },
  "worker-profile-card": { deps: ["lucide-react"], reg: ["avatar", "button", "card", "field"] },
  "job-post-card": { deps: ["lucide-react"], reg: ["badge", "button", "card", "dropdown-menu"] },
  "upgrade-banner": { deps: ["lucide-react"] },
  item: { deps: ["class-variance-authority", "radix-ui"], reg: ["separator"] },
  collapsible: { deps: ["radix-ui"] },
  table: {},
  "data-list": { reg: ["avatar"] },
  "view-switch": { deps: ["lucide-react"] },
  calendar: { deps: ["react-day-picker", "lucide-react"], reg: ["button"] },
  "date-picker": { deps: ["react-day-picker", "lucide-react"], reg: ["button", "calendar", "input", "popover"] },
  "file-upload": { deps: ["lucide-react"], reg: ["button", "progress"] },
  "multi-select": { deps: ["lucide-react"], reg: ["input", "popover"] },
  stepper: { deps: ["lucide-react"] },
  "search-field": { deps: ["lucide-react"], reg: ["input-group", "spinner"] },
  "navigation-menu": { deps: ["class-variance-authority", "radix-ui", "lucide-react"] },
  empty: { deps: ["class-variance-authority"] },
  illustration: { deps: ["class-variance-authority"] },
  "message-row": { deps: ["lucide-react"], reg: ["avatar", "button", "checkbox"] },
  "apply-points-badge": { deps: ["lucide-react"], reg: ["badge", "tooltip"] },
  "detail-list": {},
  "apply-points-select": { deps: ["lucide-react", "radix-ui"] },
  "job-type-badge": { reg: ["badge"] },
  "job-listing-card": { deps: ["lucide-react"], reg: ["avatar", "badge", "button", "card", "job-type-badge"] },
  pagination: { deps: ["lucide-react"], reg: ["button"] },
  "site-header": { deps: ["lucide-react"], reg: ["avatar", "badge", "button", "dropdown-menu", "navigation-menu", "search-field", "separator", "sheet"] },
  rating: { deps: ["lucide-react", "radix-ui"] },
  message: {},
  "message-scroller": { deps: ["@shadcn/react", "lucide-react"], reg: ["button"] },
  "message-composer": { deps: ["lucide-react"], reg: ["button", "input-group", "separator", "tooltip"] },
  sheet: { deps: ["radix-ui", "lucide-react"], reg: ["button"] },
  carousel: { deps: ["embla-carousel-react", "lucide-react"], reg: ["button"] },
  sidebar: {
    deps: ["class-variance-authority", "radix-ui", "lucide-react"],
    reg: ["button", "input", "separator", "sheet", "skeleton", "tooltip"],
    extraFiles: [{ path: "hooks/use-mobile.ts", type: "registry:hook" }],
  },
}

// shadcn only overwrites existing CSS vars (e.g. the default --primary) for
// the item you install directly, not for items pulled in as dependencies.
// So both `ojph-theme` and `all` carry the full token payload.
const themePayload = {
  cssVars: { theme: { ...primitives, ...themeInline }, light },
  css: {
    ...utilities,
    "@layer base": {
      "h1, h2, h3, h4, h5, h6": {
        "font-family": "var(--font-heading)",
        "font-weight": "600",
      },
      '[data-surface="tinted"]': { "--field-fill": "var(--background)" },
      '[data-surface="default"]': { "--field-fill": "var(--field)" },
      '[data-density="compact"]': { "--field-h": "2.5rem", "--field-px": "0.875rem" },
      '[data-density="default"]': { "--field-h": "3rem", "--field-px": "1rem" },
    },
  },
}

const items = [
  {
    name: "ojph-theme",
    type: "registry:theme",
    title: "OJPH Theme",
    description:
      "OnlineJobsPH color, radius, and typography tokens (brand blue #003399, accent green #5BB346).",
    registryDependencies: [url("font-figtree")],
    ...themePayload,
  },
  {
    name: "font-figtree",
    type: "registry:font",
    title: "Figtree (headings and body)",
    font: {
      family: "'Figtree Variable', sans-serif",
      provider: "google",
      import: "Figtree",
      variable: "--font-sans",
      dependency: "@fontsource-variable/figtree",
    },
  },
  ...Object.entries(uiDeps).map(([name, { deps = [], reg = [], extraFiles = [] }]) => ({
    name,
    type: "registry:ui",
    title: name.replace(/(^|-)(\w)/g, (_, d, c) => (d ? " " : "") + c.toUpperCase()),
    dependencies: ["cn", ...deps],
    registryDependencies: [url("ojph-theme"), ...reg.map(url)],
    files: [{ path: `components/ui/${name}.tsx`, type: "registry:ui" }, ...extraFiles],
  })),
  {
    name: "all",
    type: "registry:theme",
    title: "Everything",
    description: "The OJPH theme, fonts, and every component.",
    registryDependencies: [
      url("font-figtree"),
      ...Object.keys(uiDeps).map(url),
    ],
    ...themePayload,
  },
]

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "ojph",
  homepage: REGISTRY_URL,
  items,
}

writeFileSync("registry.json", JSON.stringify(registry, null, 2) + "\n")
console.log(`registry.json: ${items.length} items → ${REGISTRY_URL}/r/`)
execSync("npx shadcn@latest build", { stdio: "inherit" })

// Serve the AI skill from the docs site too, so teams without repo access can
// download it: /skill/ojph-design-system/SKILL.md
mkdirSync("public/skill/ojph-design-system", { recursive: true })
copyFileSync(
  "skills/ojph-design-system/SKILL.md",
  "public/skill/ojph-design-system/SKILL.md"
)
console.log("public/skill/ojph-design-system/SKILL.md: copied")
