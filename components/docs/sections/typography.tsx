import { Card, CardContent } from "@/components/ui/card"
import { DocSection, Example, Rule } from "@/components/docs/doc-section"
import { typeScale } from "@/components/docs/tokens"

export function TypographySection() {
  return (
    <DocSection
      id="typography"
      eyebrow="Foundations"
      title="Typography"
      description="One family, Figtree. SemiBold for headings; Regular and Medium for everything you read: body, descriptions, labels, and captions."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Card variant="secondary">
          <CardContent className="flex flex-col gap-2">
            <span className="type-caption text-muted-foreground">
              Headings · <code>font-heading</code>
            </span>
            <span className="font-heading text-5xl font-semibold">Aa</span>
            <span className="type-h5">Figtree SemiBold (600)</span>
            <span className="type-body-sm text-muted-foreground">
              h1–h6 elements get it automatically.
            </span>
          </CardContent>
        </Card>
        <Card variant="secondary">
          <CardContent className="flex flex-col gap-2">
            <span className="type-caption text-muted-foreground">
              Body · <code>font-sans</code>
            </span>
            <span className="font-sans text-5xl">Aa</span>
            <span className="type-h5 font-sans">Figtree Regular / Medium</span>
            <span className="type-body-sm text-muted-foreground">
              Default font for the whole app.
            </span>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col divide-y rounded-xl border">
        {typeScale.map((t) => (
          <div
            key={t.className}
            className="grid gap-2 p-5 md:grid-cols-[200px_1fr] md:items-baseline md:gap-6"
          >
            <div className="flex flex-col">
              <code className="font-mono text-[13px] text-primary">
                {t.className}
              </code>
              <span className="type-caption text-muted-foreground">
                {t.spec}
              </span>
              <span className="type-caption text-muted-foreground">
                {t.font}
              </span>
            </div>
            <p className={`${t.className} min-w-0 break-words`}>{t.sample}</p>
          </div>
        ))}
      </div>

      <Example
        title="Usage"
        description="Each type-* class sets family, weight, size, line height and tracking in one go. Combine with a color utility."
        code={`<h1 className="type-h1">Find your next virtual assistant</h1>
<p className="type-body text-muted-foreground">Over 1M Filipino professionals.</p>
<span className="type-caption text-muted-foreground">Posted 2 days ago</span>`}
        className="flex-col items-start gap-1"
      >
        <h1 className="type-h1">Find your next virtual assistant</h1>
        <p className="type-body text-muted-foreground">
          Over 1M Filipino professionals.
        </p>
        <span className="type-caption text-muted-foreground">
          Posted 2 days ago
        </span>
      </Example>

      <ul className="grid gap-3 md:grid-cols-2">
        <Rule kind="do">
          Use <code>text-foreground</code> (#1A1A1A) for headings and{" "}
          <code>text-muted-foreground</code> (#6B6B6B) for descriptions.
        </Rule>
        <Rule kind="dont">
          Add a second typeface — hierarchy comes from weight, size and color.
        </Rule>
      </ul>
    </DocSection>
  )
}
