import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

/**
 * Badge — status and metadata labels. Pill-shaped, Figtree 12px medium.
 * Use the soft status variants for states (Active, Pending, Rejected…);
 * `default` / `highlight` for emphasis (New, Featured, Pro).
 */
const badgeVariants = cva(
  "group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2.5 type-caption font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-ring/20 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&>svg]:pointer-events-none [&>svg]:size-3.5!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary-hover",
        secondary:
          "bg-secondary text-secondary-foreground [a]:hover:bg-secondary-hover",
        highlight:
          "bg-highlight text-highlight-foreground [a]:hover:bg-highlight-hover",
        success: "border-success-border bg-success-subtle text-success",
        warning: "border-warning-border bg-warning-subtle text-warning",
        destructive:
          "border-destructive-border bg-destructive-subtle text-destructive",
        info: "border-info-border bg-info-subtle text-info",
        outline:
          "border-border bg-background text-foreground [a]:hover:bg-muted",
        neutral: "border-(--chip-border) bg-(--chip-fill) text-muted-foreground",
        // Premium plan only (expressive purple).
        premium: "bg-premium text-premium-foreground",
        // Category tags (skills, job categories, custom labels): soft purple, so
        // they never read as a status or a CTA.
        tag: "border-purple-200 bg-purple-50 text-purple-700",
        // Notification count: solid red pill, e.g. unread messages.
        count:
          "h-5 min-w-5 bg-destructive px-1.5 font-semibold text-destructive-foreground tabular-nums",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
