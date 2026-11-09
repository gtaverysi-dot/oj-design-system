<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# OnlineJobsPH Design System — agent guide

This repo is the OJPH design system: a docs site (Next.js) **and** a shadcn
registry that other apps install from.

- **Usage rules for building UI:** `skills/ojph-design-system/SKILL.md` — read it before touching any component or page.
- **Design principles (always apply):** every design task in this project — new screens, components, tokens, restyling, or reviews — must also follow the Refactoring UI skill at `.agents/skills/refactoring-ui/SKILL.md` (hierarchy via weight/color, constrained spacing/type/shadow scales, emulated-light depth). Load it alongside the OJPH skill. When the two conflict, OJPH brand tokens win (colors, fonts, 12px radius, button heights); apply Refactoring UI within those constraints.
- **Tokens (single source of truth):** `app/globals.css`. Never duplicate values elsewhere, except the display copy in `components/docs/tokens.ts`.
- **Components:** `components/ui/*` — shadcn (radix base, nova style) restyled with OJPH tokens. Edit these directly; they are what the registry ships.
- **Project notes:** `docs/notes.md` — decisions, open questions and tool gotchas (Paper, unDraw license, prototype architecture). Read it before starting; keep it current.
- **Docs site:** `app/page.tsx` + `components/docs/**`. Every component change should be visible here.

## After changing tokens or components

1. Update `components/docs/tokens.ts` if a token value changed.
2. Update `skills/ojph-design-system/SKILL.md` if an API, variant, size, or rule changed.
3. If you added a component to `components/ui`, add it to `uiDeps` in `scripts/build-registry.mjs`.
4. `npm run typecheck && REGISTRY_URL=https://oj-design-system.vercel.app npm run registry:build`, then commit, push and deploy (see "Deploying" in `docs/notes.md`).
5. After every major update, add a summary to `CHANGELOG.md` (newest first; uncommitted work goes under **Unreleased**).
