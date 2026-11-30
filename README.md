# OnlineJobsPH Design System

Tokens, components, and usage rules for OnlineJobsPH products, built on
**shadcn/ui (Radix) + Tailwind CSS v4**. This repo is three things:

1. **A docs site.** Every token and component state is rendered live (`npm run dev` → http://localhost:3000).
2. **A shadcn registry.** Any React + Tailwind v4 app can install the theme and components with one command.
3. **An AI skill.** `skills/ojph-design-system/SKILL.md` teaches Claude Code (or any agent) the rules.

## Quick reference

| | |
|---|---|
| Primary | `#003399` (`bg-primary`), hover `#00297A` |
| Lightest blue | `#F2F6FD` (`bg-secondary`) — backgrounds, secondary buttons |
| Accent | `#4A9A35` (`bg-highlight`) with white text; tint `#F7FAF5` |
| Text | `#1A1A1A` (`text-foreground`), `#6B6B6B` (`text-muted-foreground`) |
| Divider | `#EEEEEE` (`border-border`) |
| Headings | Figtree SemiBold (`type-h1` … `type-h6`) |
| Body | Figtree (`type-body`, `type-body-sm`, `type-caption`, `type-label`) |
| Radius | 12px (`rounded-xl`) for buttons, cards, fields, modals |
| Buttons | `lg` 56px (in a section) · `md` 48px default (in a container) · `sm` 40 · `xs` 32 |
| Text fields | 48px, `#F7F7F7` fill, 1px black/5% border |
| Modal overlay | black 50% |

## Develop

```bash
npm install
npm run dev          # docs site
npm run typecheck
```

- Tokens: `app/globals.css` (the only source of truth).
- Components: `components/ui/*`.
- Docs: `app/page.tsx`, `components/docs/**`.
- Prototype (hidden unless `SHOW_PROTOTYPE=true`): http://localhost:3000/prototype — clickable user journeys (sign up, post a job, review applications, find talent, inbox, find & apply, saved jobs, error pages) built only from the components above. A control panel shows the flow and step you're on and switches layout options and data states. The map of flows lives in `components/prototype/flows.ts`; pages are in `components/prototype/pages/`.

## Live site

The docs and registry are live at **https://oj-design-system.vercel.app** (Vercel project `oj-design-system`, team averygsis-projects).

After changing tokens or components, rebuild the registry and redeploy:

```bash
REGISTRY_URL=https://oj-design-system.vercel.app npm run registry:build
```

This regenerates `registry.json` from `app/globals.css`, writes `public/r/*.json` and copies the skill to `public/skill/`. Commit the output and push, then deploy (see "Deploying" in `docs/notes.md`; pushes don't deploy on their own).

## Use in an app

No account or repo access needed: everything installs from the live site.

```jsonc
// components.json
"registries": { "@ojph": "https://oj-design-system.vercel.app/r/{name}.json" }
```

```bash
npx shadcn@latest add @ojph/all       # theme + fonts + every component
npx shadcn@latest add @ojph/button    # single component (theme included)
```

Download the skill so AI agents follow the rules, and the logo (the registry can't ship images):

```bash
curl --create-dirs -o .claude/skills/ojph-design-system/SKILL.md https://oj-design-system.vercel.app/skill/ojph-design-system/SKILL.md
curl --create-dirs -o public/assets/brand/onlinejobs-logo.svg https://oj-design-system.vercel.app/assets/brand/onlinejobs-logo.svg
```

Then add `<Toaster />` and `<TooltipProvider>` once in the root layout. Re-running `add` updates a component but overwrites local edits, so review the diff.

## Known limitations

- Light theme only (no dark tokens yet).
- `npm run lint` fails in the scaffolded ESLint setup (eslint 10 vs. `eslint-plugin-react`); unrelated to the design system.
