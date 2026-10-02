import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

/**
 * OJPH Button
 *
 * Sizes (height / radius):
 *   lg  56px / 12px — standalone CTA in a page section, no surrounding container
 *   md  48px / 12px — DEFAULT. CTA inside a card, modal, form, or any container
 *   sm  40px / 12px — secondary actions, toolbars, table rows
 *   xs  32px /  8px — dense UI only (filters, chips, inline actions)
 *
 * Variants:
 *   default     brand blue #003399 — one primary action per view
 *   secondary   lightest blue #F5F9FA with blue text — supporting action
 *   outline     white with blue border — alternative / cancel next to primary
 *   ghost       text-only blue, tinted on hover — low-emphasis actions
 *   highlight   accent green #4A9A35 with white text — promotional / upgrade
 *   highlight-subtle  green-50 #F7FAF5 with dark-green text — jobseeker-side
 *               secondary action (e.g. "Find jobs"), the green twin of secondary
 *   inverse     white with blue text — the CTA on dark or colored surfaces
 *               (UpgradeBanner, bg-primary sections)
 *   destructive red — delete / irreversible actions (confirmation modals)
 *   link        inline text link
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding font-sans font-semibold whitespace-nowrap [transition:color_150ms_ease,background-color_150ms_ease,border-color_150ms_ease,box-shadow_150ms_ease,transform_350ms_var(--ease-in-out)] outline-none active:not-disabled:scale-[0.98] active:[transition:color_150ms_ease,background-color_150ms_ease,border-color_150ms_ease,box-shadow_150ms_ease,transform_200ms_var(--ease-out)] motion-reduce:active:scale-100 select-none focus-visible:ring-2 focus-visible:ring-ring/20 disabled:pointer-events-none aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/15 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active disabled:bg-field-disabled disabled:text-muted-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary-hover active:bg-blue-200 aria-expanded:bg-secondary-hover disabled:bg-field-disabled disabled:text-muted-foreground",
        outline:
          "border-primary bg-background text-primary hover:bg-secondary active:bg-secondary-hover aria-expanded:bg-secondary disabled:border-border disabled:text-muted-foreground",
        ghost:
          "text-primary hover:bg-secondary active:bg-secondary-hover aria-expanded:bg-secondary disabled:text-muted-foreground",
        highlight:
          "bg-highlight text-highlight-foreground hover:bg-highlight-hover active:bg-green-800 focus-visible:ring-highlight/30 disabled:bg-field-disabled disabled:text-muted-foreground",
        "highlight-subtle":
          "bg-green-50 text-highlight-subtle-foreground hover:bg-green-100 active:bg-green-200 focus-visible:ring-highlight/30 aria-expanded:bg-green-100 disabled:bg-field-disabled disabled:text-muted-foreground",
        inverse:
          "bg-background text-primary hover:bg-blue-100 active:bg-blue-200 focus-visible:ring-white/50 disabled:bg-white/40 disabled:text-primary/60",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive-hover focus-visible:ring-destructive/20 disabled:bg-field-disabled disabled:text-muted-foreground",
        link: "h-auto! px-0! active:scale-100 text-primary underline-offset-4 hover:underline disabled:text-muted-foreground",
      },
      size: {
        lg: "h-14 gap-2 rounded-xl px-7 text-base has-data-[icon=inline-end]:pr-6 has-data-[icon=inline-start]:pl-6 [&_svg:not([class*='size-'])]:size-5",
        md: "h-12 gap-2 rounded-xl px-6 text-base has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5 [&_svg:not([class*='size-'])]:size-5",
        sm: "h-10 gap-1.5 rounded-xl px-4 text-sm has-data-[icon=inline-end]:pr-3.5 has-data-[icon=inline-start]:pl-3.5 [&_svg:not([class*='size-'])]:size-4",
        xs: "h-8 gap-1 rounded-lg px-3 text-sm has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 [&_svg:not([class*='size-'])]:size-4",
        "icon-lg": "size-14 rounded-xl [&_svg:not([class*='size-'])]:size-6",
        icon: "size-12 rounded-xl [&_svg:not([class*='size-'])]:size-5",
        "icon-sm": "size-10 rounded-xl [&_svg:not([class*='size-'])]:size-5",
        "icon-xs": "size-8 rounded-lg [&_svg:not([class*='size-'])]:size-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "md",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
