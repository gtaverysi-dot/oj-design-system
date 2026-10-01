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
| Lightest blue | `#F5F9FA` (`bg-secondary`) — backgrounds, secondary buttons |
| Accent | `#4A9A35` (`bg-highlight`) with white text; tint `#F7FAF5` |
| Text | `#1A1A1A` (`text-foreground`), `#6B6B6B` (`text-muted-foreground`) |
| Divider | `#EEEEEE` (`border-border`) |
| Headings | Roboto Flex SemiBold (`type-h1` … `type-h6`) |
| Body | Inter (`type-body`, `type-body-sm`, `type-caption`, `type-label`) |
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

## Publish the registry

Deploy this app (e.g. Vercel), then rebuild the registry JSON with the
production URL so cross-item links resolve:

```bash
REGISTRY_URL=https://your-docs-domain npm run registry:build
```

This regenerates `registry.json` from `app/globals.css` and writes
`public/r/*.json`. Commit the output and redeploy.

## Use in an app

```jsonc
// components.json
"registries": { "@ojph": "https://your-docs-domain/r/{name}.json" }
```

```bash
npx shadcn@latest add @ojph/all       # theme + fonts + every component
npx shadcn@latest add @ojph/button    # single component (theme included)
```

Then copy the skill so AI agents follow the rules:

```bash
cp -r skills/ojph-design-system <your-app>/.claude/skills/
```

## Known limitations

- Light theme only (no dark tokens yet).
- `npm run lint` fails in the scaffolded ESLint setup (eslint 10 vs. `eslint-plugin-react`); unrelated to the design system.
