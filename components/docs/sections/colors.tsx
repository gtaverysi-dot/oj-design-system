import { Badge } from "@/components/ui/badge"
import { DocSection, Rule } from "@/components/docs/doc-section"
import {
  contrast,
  palettes,
  semanticGroups,
  statusTokens,
} from "@/components/docs/tokens"

function ContrastTag({ hex }: { hex: string }) {
  const onWhite = contrast(hex, "#FFFFFF")
  const onDark = contrast(hex, "#1A1A1A")
  const best = onWhite >= onDark ? { r: onWhite, fg: "white" } : { r: onDark, fg: "#1A1A1A" }
  const pass = best.r >= 4.5 ? "AA" : best.r >= 3 ? "AA Large" : "—"
  return (
    <span className="type-caption text-muted-foreground tabular-nums">
      {best.fg === "white" ? "White" : "Dark"} text {best.r.toFixed(1)}:1 {pass}
    </span>
  )
}

export function ColorsSection() {
  return (
    <DocSection
      id="colors"
      eyebrow="Foundations"
      title="Color"
      description="Brand blue carries every primary action. Green is a sparing accent. Everything else is neutral gray, so the blue CTA always stands out."
    >
      <div className="flex flex-col gap-10">
        {palettes.map((palette) => (
          <div key={palette.token} className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="type-h5">{palette.name}</h3>
              <code className="type-caption text-muted-foreground">
                {palette.token}-50 … {palette.token}-
                {palette.swatches.at(-1)?.name}
              </code>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
              {palette.swatches.map((s) => (
                <div key={s.name} className="flex flex-col gap-2">
                  <div
                    className="h-16 rounded-xl border border-black/5"
                    style={{ backgroundColor: s.hex }}
                  />
                  <div className="flex flex-col">
                    <span className="type-label">
                      {palette.token}-{s.name}
                    </span>
                    <span className="type-caption text-muted-foreground uppercase tabular-nums">
                      {s.hex}
                    </span>
                    {s.note && (
                      <span className="type-caption text-primary">{s.note}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="type-h5">Semantic tokens</h3>
        <p className="type-body-sm text-muted-foreground">
          Use these in product code — never raw hex or primitive scales. They
          are exposed as Tailwind utilities (<code>bg-primary</code>,{" "}
          <code>text-muted-foreground</code>, <code>border-field-border</code>…).
        </p>
        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full min-w-[640px] text-left type-body-sm">
            <thead className="bg-gray-50 type-label text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Token</th>
                <th className="px-4 py-3 font-medium">Tailwind</th>
                <th className="px-4 py-3 font-medium">Value</th>
                <th className="px-4 py-3 font-medium">Use for</th>
              </tr>
            </thead>
            {semanticGroups.map((group) => (
              <tbody key={group.name} className="border-t">
                <tr>
                  <th
                    colSpan={4}
                    className="bg-background px-4 pt-4 pb-1 type-caption font-semibold tracking-wider text-muted-foreground uppercase"
                  >
                    {group.name}
                  </th>
                </tr>
                {group.tokens.map((t) => (
                  <tr key={t.token} className="border-t border-border/60">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span
                          className="size-6 shrink-0 rounded-md border border-black/10"
                          style={{
                            background: t.hex.includes("@")
                              ? `rgb(0 0 0 / ${t.hex.split("@")[1].trim()})`
                              : t.hex,
                          }}
                        />
                        <code className="font-mono text-[13px]">{t.token}</code>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <code className="font-mono text-[13px] text-primary">
                        {t.className}
                      </code>
                    </td>
                    <td className="px-4 py-3 uppercase tabular-nums">{t.hex}</td>
                    <td className="px-4 py-3 text-muted-foreground">{t.usage}</td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="type-h5">Status colors</h3>
        <p className="type-body-sm text-muted-foreground">
          Derived from the brand palette: success reuses the accent green
          (darkened for legible text), info reuses brand blue. Each status has
          a solid (text/icon), subtle (background) and border value.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {statusTokens.map((s) => (
            <div
              key={s.key}
              className="flex flex-col gap-3 rounded-xl border p-4"
              style={{ backgroundColor: s.subtle, borderColor: s.border }}
            >
              <div className="flex items-center justify-between">
                <span className="type-h6" style={{ color: s.solid }}>
                  {s.name}
                </span>
                <Badge variant={s.key}>{s.name}</Badge>
              </div>
              <dl className="flex flex-col gap-2">
                {[
                  { role: "Text & icon", cls: `text-${s.key}`, hex: s.solid },
                  { role: "Background", cls: `bg-${s.key}-subtle`, hex: s.subtle },
                  { role: "Border", cls: `border-${s.key}-border`, hex: s.border },
                ].map((c) => (
                  <div key={c.role} className="flex items-center gap-3">
                    <span
                      className="size-8 shrink-0 rounded-lg border border-black/10"
                      style={{ backgroundColor: c.hex }}
                    />
                    <div className="flex min-w-0 flex-col">
                      <dt className="type-caption text-foreground/70">{c.role}</dt>
                      <dd className="flex flex-wrap items-baseline gap-x-2">
                        <span className="type-label uppercase tabular-nums">{c.hex}</span>
                        <code className="type-caption text-foreground/70">{c.cls}</code>
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
              <p className="type-caption text-foreground/70">{s.usage}</p>
              <ContrastTag hex={s.solid} />
            </div>
          ))}
        </div>
      </div>

      <ul className="grid gap-3 md:grid-cols-2">
        <Rule kind="do">
          Keep one blue primary button per view; use secondary (#F5F9FA) for
          everything else.
        </Rule>
        <Rule kind="dont">
          Rely on <code>bg-highlight</code> + <code>text-highlight-foreground</code>{" "}
          (white on #5A9A31, 3.4:1) to carry meaning on its own — it passes
          AA Large but not full WCAG AA. Keep the label short/bold or add an icon.
        </Rule>
        <Rule kind="do">
          Use #EEEEEE (<code>border-border</code> / <code>Separator</code>) for
          all dividers.
        </Rule>
        <Rule kind="dont">
          Use shadcn’s <code>accent</code> token for the brand green — here it
          is the menu hover surface. The green is <code>highlight</code>.
        </Rule>
      </ul>
    </DocSection>
  )
}
