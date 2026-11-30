import * as React from "react"

import { cn } from "@/lib/utils"
import { CodeToggle } from "@/components/docs/code-block"

export function DocSection({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string
  eyebrow: string
  title: string
  description?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section id={id} className="flex scroll-mt-24 flex-col gap-8">
      <header className="flex max-w-2xl flex-col gap-2">
        <p className="type-caption font-semibold tracking-wider text-highlight-subtle-foreground uppercase">
          {eyebrow}
        </p>
        <h2 className="type-h2">{title}</h2>
        {description && (
          <p className="type-body-lg text-muted-foreground">{description}</p>
        )}
      </header>
      {children}
    </section>
  )
}

export function Example({
  title,
  description,
  code,
  className,
  clip = true,
  children,
}: {
  title?: string
  description?: React.ReactNode
  code?: string
  className?: string
  /** false lets popovers/menus spill outside the frame (e.g. header demos). */
  clip?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex min-w-0 flex-col gap-3">
      {(title || description) && (
        <div className="flex flex-col gap-1">
          {title && <h3 className="type-h5">{title}</h3>}
          {description && (
            <p className="type-body-sm text-muted-foreground">{description}</p>
          )}
        </div>
      )}
      <div
        className={cn(
          "rounded-xl border",
          clip
            ? "overflow-hidden"
            : "[&>*:first-child]:rounded-t-xl [&>*:last-child]:rounded-b-xl"
        )}
      >
        <div
          className={cn(
            "flex flex-wrap items-center gap-4 bg-background p-6",
            className
          )}
        >
          {children}
        </div>
        {code && <CodeToggle code={code} />}
      </div>
    </div>
  )
}

export function Rule({
  kind,
  children,
}: {
  kind: "do" | "dont"
  children: React.ReactNode
}) {
  return (
    <li className="flex gap-2 type-body-sm">
      <span
        className={cn(
          "mt-0.5 inline-flex h-5 shrink-0 items-center rounded-full px-2 type-caption font-semibold",
          kind === "do"
            ? "bg-success-subtle text-success"
            : "bg-destructive-subtle text-destructive"
        )}
      >
        {kind === "do" ? "Do" : "Don’t"}
      </span>
      <span className="text-foreground/80">{children}</span>
    </li>
  )
}
