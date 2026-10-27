import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/**
 * Alert — inline, persistent message inside a page or card.
 * Always pair with a lucide icon as the first child.
 *
 * Each variant sets --alert-accent (its main color). A Button inside
 * <AlertAction> picks it up as a solid CTA, so a warning alert gets an amber
 * button, a destructive one a red button, and so on. Ghost and link buttons
 * are left alone for quiet secondary actions.
 */
const alertVariants = cva(
  "group/alert relative grid w-full gap-1 gap-x-3 rounded-xl border px-4 py-3.5 text-left has-[>svg]:grid-cols-[auto_1fr] sm:has-[>svg]:has-data-[slot=alert-action]:grid-cols-[auto_1fr_auto] sm:not-has-[>svg]:has-data-[slot=alert-action]:grid-cols-[1fr_auto] *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default:
          "border-border bg-card text-card-foreground [--alert-accent:var(--primary)]",
        info: "border-info-border bg-info-subtle text-info [--alert-accent:var(--info)]",
        success:
          "border-success-border bg-success-subtle text-success [--alert-accent:var(--success)]",
        warning:
          "border-warning-border bg-warning-subtle text-warning [--alert-accent:var(--warning)]",
        destructive:
          "border-destructive-border bg-destructive-subtle text-destructive [--alert-accent:var(--destructive)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "type-label font-semibold group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "type-body-sm text-balance text-foreground/80 md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn(
        // Below sm the action drops under the text; from sm it sits in its own column.
        "mt-2 justify-self-start group-has-[>svg]/alert:col-start-2 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:mt-0 sm:self-center sm:justify-self-end sm:group-has-[>svg]/alert:col-start-3",
        // The CTA takes the alert's own color (solid, white text).
        "[&_:is(button,a)[data-variant]:not([data-variant=ghost],[data-variant=link],[data-variant=highlight])]:border-transparent [&_:is(button,a)[data-variant]:not([data-variant=ghost],[data-variant=link],[data-variant=highlight])]:bg-(--alert-accent) [&_:is(button,a)[data-variant]:not([data-variant=ghost],[data-variant=link],[data-variant=highlight])]:text-white [&_:is(button,a)[data-variant]:not([data-variant=ghost],[data-variant=link],[data-variant=highlight]):hover]:bg-[color-mix(in_oklab,var(--alert-accent),black_12%)] [&_:is(button,a)[data-variant]:not([data-variant=ghost],[data-variant=link],[data-variant=highlight]):active]:bg-[color-mix(in_oklab,var(--alert-accent),black_22%)] [&_:is(button,a)[data-variant]:focus-visible]:ring-(--alert-accent)/30 [&_:is(button,a)[data-variant]:disabled]:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
