import { QuoteIcon } from "lucide-react"

import { featuredTestimonial as featured, testimonials } from "./content"

/**
 * Testimonials (Figma "OJ v3" → Testimonials A2): one featured result card
 * in brand blue plus a 2×2 grid. On large screens every grid card takes the
 * height of the tallest one (auto-rows-fr) and names sit at the bottom.
 */
export function Testimonials() {
  return (
    <div className="grid w-full max-w-[1200px] gap-6 md:grid-cols-2 lg:auto-rows-fr lg:grid-cols-[432px_1fr_1fr]">
      <figure className="flex flex-col justify-between gap-8 rounded-xl bg-primary p-8 text-primary-foreground md:col-span-2 lg:col-span-1 lg:row-span-2">
        <div className="flex flex-col gap-6">
          <QuoteIcon aria-hidden className="size-8 fill-current stroke-0 text-blue-300" />
          <p className="flex flex-col gap-1">
            <span className="type-display">{featured.result}</span>
            <span className="type-body-lg text-blue-100">{featured.resultDetail}</span>
          </p>
          <blockquote className="type-body-lg">{featured.quote}</blockquote>
        </div>
        <figcaption className="flex flex-col">
          <span className="type-h6">{featured.name}</span>
          <span className="type-body-sm text-blue-200">{featured.role}</span>
        </figcaption>
      </figure>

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
  )
}
