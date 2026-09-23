import * as React from "react"
import { cn } from "cn"

/**
 * DetailList — key facts as icon + label + value (job overview, worker facts,
 * employer summary).
 *
 *   layout="stack"  one column (sidebars, panels)
 *   layout="grid"   two columns from sm (wide cards)
 *
 * Labels are small and muted; values carry the weight (Refactoring UI: labels
 * are secondary). Icons sit in a tinted circle so they read as markers, not
 * content.
 */
function DetailList({
  layout = "stack",
  className,
  ...props
}: React.ComponentProps<"dl"> & { layout?: "stack" | "grid" }) {
  return (
    <dl
      data-slot="detail-list"
      data-layout={layout}
      className={cn(
        "flex flex-col gap-4 data-[layout=grid]:grid data-[layout=grid]:gap-x-6 data-[layout=grid]:sm:grid-cols-2",
        className
      )}
      {...props}
    />
  )
}

function DetailItem({
  icon: Icon,
  label,
  children,
  className,
}: {
  icon?: React.ComponentType<{ className?: string }>
  label: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <div data-slot="detail-item" className={cn("flex gap-3", className)}>
      {Icon && (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
          <Icon className="size-4" />
        </span>
      )}
      <div className="flex min-w-0 flex-col">
        <dt className="type-caption text-muted-foreground">{label}</dt>
        <dd className="type-body-sm font-medium text-foreground">{children}</dd>
      </div>
    </div>
  )
}

export { DetailList, DetailItem }
