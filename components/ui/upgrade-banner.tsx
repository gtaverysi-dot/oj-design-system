import * as React from "react"
import { ZapIcon } from "lucide-react"
import { cn } from "cn"

/**
 * UpgradeBanner — full-width upsell on brand blue (dashboard, gated pages).
 *
 *   eyebrow       small caps line above the title
 *   title         the offer
 *   children      supporting copy; links render white + underlined
 *   action        the CTA — use <Button variant="inverse">
 *   illustration  optional art on the right (hidden below md)
 *
 * Text on the blue uses hand-picked light blues, never white-at-opacity
 * (Refactoring UI: no grey/transparent text on color).
 */
function UpgradeBanner({
  eyebrow = "You are on a free account",
  title,
  action,
  illustration,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  action?: React.ReactNode
  illustration?: React.ReactNode
}) {
  return (
    <section
      data-slot="upgrade-banner"
      data-surface="tinted"
      className={cn(
        "relative isolate grid overflow-hidden rounded-xl bg-primary text-primary-foreground md:grid-cols-[1fr_auto]",
        className
      )}
      {...props}
    >
      {/* Blurred glow for depth behind the illustration. */}
      <div
        aria-hidden="true"
        className="absolute -right-24 -bottom-40 -z-10 size-96 rounded-full bg-blue-600 blur-3xl"
      />

      <div className="flex flex-col items-start gap-4 p-6 md:p-8">
        <p className="flex items-center gap-2 type-caption font-semibold tracking-wider text-blue-200 uppercase">
          <ZapIcon aria-hidden="true" className="size-4 fill-current text-green-400" />
          {eyebrow}
        </p>
        <h2 className="type-h3 text-primary-foreground">{title}</h2>
        {children && (
          <div className="max-w-2xl type-body text-blue-100 [&_a]:font-semibold [&_a]:text-primary-foreground [&_a]:underline [&_a]:underline-offset-4 [&_strong]:font-semibold [&_strong]:text-primary-foreground">
            {children}
          </div>
        )}
        {action && <div className="pt-2">{action}</div>}
      </div>

      {illustration && (
        <div
          aria-hidden="true"
          className="hidden items-end justify-center self-end px-8 pt-6 md:flex"
        >
          {illustration}
        </div>
      )}
    </section>
  )
}

export { UpgradeBanner }
