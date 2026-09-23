import { DocSection } from "@/components/docs/doc-section"

const radii = [
  { cls: "rounded-lg", px: "8px", use: "xs buttons (32px), menu items, small chips" },
  { cls: "rounded-xl", px: "12px", use: "CTA buttons, cards, text fields, modals, menus" },
  { cls: "rounded-full", px: "9999px", use: "Badges, avatars, switches, radios" },
]

const spacing = [
  { token: "gap-2 / p-2", px: 8, use: "Icon ↔ label" },
  { token: "gap-3 / p-3", px: 12, use: "Buttons in a row" },
  { token: "gap-4 / p-4", px: 16, use: "Small card padding, field stacks" },
  { token: "gap-6 / p-6", px: 24, use: "Card & modal padding" },
  { token: "gap-8 / p-8", px: 32, use: "Between groups" },
  { token: "gap-16 / py-16", px: 64, use: "Between page sections" },
]

export function ShapeSection() {
  return (
    <DocSection
      id="shape"
      eyebrow="Foundations"
      title="Radius, spacing & overlay"
      description="One radius (12px) for anything a user clicks or reads inside. A 4px spacing grid via Tailwind’s default scale."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {radii.map((r) => (
          <div key={r.cls} className="flex flex-col gap-3 rounded-xl border p-5">
            <div
              className={`h-20 w-full border-2 border-primary bg-secondary ${r.cls}`}
            />
            <div className="flex items-baseline justify-between">
              <code className="font-mono text-[13px] text-primary">{r.cls}</code>
              <span className="type-label">{r.px}</span>
            </div>
            <p className="type-body-sm text-muted-foreground">{r.use}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-xl border p-5">
          <h3 className="type-h5">Spacing</h3>
          <div className="flex flex-col gap-3">
            {spacing.map((s) => (
              <div key={s.token} className="grid grid-cols-[110px_1fr] items-center gap-4">
                <code className="font-mono text-[13px] text-primary">{s.token}</code>
                <div className="flex items-center gap-3">
                  <span
                    className="h-3 shrink-0 rounded-sm bg-highlight"
                    style={{ width: s.px }}
                  />
                  <span className="type-caption text-muted-foreground">
                    {s.px}px · {s.use}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border p-5">
          <h3 className="type-h5">Modal overlay</h3>
          <p className="type-body-sm text-muted-foreground">
            Confirmation modals sit on black at 50% opacity (
            <code>bg-overlay</code>). No blur. Built into Dialog and
            AlertDialog.
          </p>
          <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-xl bg-secondary">
            <div className="absolute inset-0 grid grid-cols-3 gap-2 p-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-lg bg-background" />
              ))}
            </div>
            <div className="absolute inset-0 bg-overlay" />
            <div className="relative flex w-48 flex-col gap-2 rounded-xl bg-background p-4 shadow-xl">
              <span className="type-h6">Delete job post?</span>
              <span className="h-2 w-3/4 rounded-full bg-muted" />
              <div className="mt-1 flex justify-end gap-2">
                <span className="h-6 w-12 rounded-lg border border-primary" />
                <span className="h-6 w-12 rounded-lg bg-destructive" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DocSection>
  )
}
