import { DocSection } from "@/components/docs/doc-section"

const levels = [
  { n: 1, use: "Raised: sticky bars, hovered cards, active tab, switch thumb" },
  { n: 2, use: "Dropdowns, menus, select, multi-select, docs search" },
  { n: 3, use: "Popovers, date picker" },
  { n: 4, use: "Toasts, dragged items, floating panels" },
  { n: 5, use: "Dialogs, alert dialogs, sheets" },
]

const motion = [
  { token: "duration-instant", value: "100ms", use: "Press and hover feedback" },
  { token: "duration-fast", value: "150ms", use: "Color, opacity, small icons" },
  { token: "duration-base", value: "200ms", use: "Menus, popovers, tooltips" },
  { token: "duration-slow", value: "300ms", use: "Dialogs, sheets, page-level changes" },
  { token: "ease-out", value: "cubic-bezier(0.23, 1, 0.32, 1)", use: "Default for UI: things appearing, pressing" },
  { token: "ease-in-out", value: "cubic-bezier(0.77, 0, 0.175, 1)", use: "Movement across the screen, button release" },
  { token: "ease-spring", value: "cubic-bezier(0.34, 1.28, 0.64, 1)", use: "Small things only: tab indicator, switch thumb" },
]

export function ElevationSection() {
  return (
    <DocSection
      id="elevation"
      eyebrow="Foundations"
      title="Elevation & motion"
      description="Five shadow levels and four speeds, so menus, popovers and dialogs feel like one system. Pick a shadow by how high the thing sits, not by what looks nice. Shadows are soft and navy-tinted; borders do most of the separating."
    >
      <div className="grid gap-6 rounded-xl bg-secondary p-6 sm:grid-cols-2 xl:grid-cols-5">
        {levels.map((l) => (
          <div
            key={l.n}
            className="flex min-h-32 flex-col justify-end gap-1 rounded-xl bg-background p-4"
            style={{ boxShadow: `var(--shadow-${l.n})` }}
          >
            <code className="font-mono text-[13px] text-primary">shadow-{l.n}</code>
            <span className="type-caption text-muted-foreground">{l.use}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col rounded-xl border">
        {motion.map((m) => (
          <div
            key={m.token}
            className="grid gap-1 border-b px-5 py-3 last:border-b-0 md:grid-cols-[11rem_16rem_1fr] md:items-center md:gap-4"
          >
            <code className="font-mono text-[13px] text-primary">{m.token}</code>
            <span className="type-caption text-muted-foreground tabular-nums">{m.value}</span>
            <span className="type-body-sm">{m.use}</span>
          </div>
        ))}
      </div>
    </DocSection>
  )
}
