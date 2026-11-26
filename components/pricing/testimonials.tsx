import { QuoteIcon } from "lucide-react"

import { featuredTestimonial as featured, testimonials } from "./content"

/**
 * Testimonials (Figma "OJ v3" → Testimonials A2, Refactoring UI fixes): a
 * full-width featured result card in brand blue, then a 2×2 grid. Grid rows
 * share the tallest card's height (auto-rows-fr) and names sit at the bottom.
 */
export function Testimonials() {
  return (
    <div className="flex w-full max-w-[1080px] flex-col gap-6">
      <figure className="flex flex-col gap-8 rounded-xl bg-primary p-8 text-primary-foreground md:flex-row md:gap-12">
        <div className="flex flex-col gap-6 md:w-80 md:shrink-0">
          <QuoteIcon aria-hidden className="size-8 fill-current stroke-0 text-blue-300" />
          <p className="flex flex-col gap-1">
            <span className="type-h1">{featured.result}</span>
            <span className="type-body-lg text-blue-100">{featured.resultDetail}</span>
          </p>
        </div>
        <div className="flex flex-col gap-6">
          <blockquote className="type-body-lg">{featured.quote}</blockquote>
          <figcaption className="flex flex-col">
            <span className="type-h6">{featured.name}</span>
            <span className="type-body-sm text-blue-200">{featured.role}</span>
          </figcaption>
        </div>
      </figure>

      <div className="grid gap-6 md:auto-rows-fr md:grid-cols-2">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            data-surface="default"
            className="flex flex-col justify-between gap-6 rounded-xl bg-card p-6"
          >
            <div className="flex flex-col gap-4">
              <h3 className="type-h4 text-primary">{t.headline}</h3>
              <blockquote className="type-body text-muted-foreground">{t.quote}</blockquote>
            </div>
            <figcaption className="flex flex-col">
              <span className="type-h6 text-foreground">{t.name}</span>
              {t.role && <span className="type-body-sm text-muted-foreground">{t.role}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
