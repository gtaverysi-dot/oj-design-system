"use client"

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
 *   secondary   lightest blue #F2F6FD with blue text — supporting action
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
  "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding font-sans font-semibold whitespace-nowrap [transition:color_150ms_ease,background-color_150ms_ease,border-color_150ms_ease,box-shadow_150ms_ease,scale_380ms_cubic-bezier(0.34,1.56,0.64,1),opacity_100ms_ease-out] data-pressed:scale-[0.97] data-pressed:[transition:color_150ms_ease,background-color_150ms_ease,border-color_150ms_ease,box-shadow_150ms_ease,scale_100ms_cubic-bezier(0.23,1,0.32,1),opacity_100ms_ease-out] motion-reduce:data-pressed:scale-100 motion-reduce:data-pressed:opacity-70 outline-none select-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-ring/20 disabled:pointer-events-none aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/15 [&_svg]:pointer-events-none [&_svg]:shrink-0",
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
        link: "h-auto! px-0! text-primary underline-offset-4 hover:underline disabled:text-muted-foreground",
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

/*
 * Press and spring back: while data-pressed is set the button sinks to 0.97 in
 * 100ms (fast ease-out); when it's removed the button springs back to 1 in
 * 380ms on an overshoot curve. Only `scale` animates. Reduced motion swaps the
 * scale for a 100ms opacity dip to 0.7. The handlers below only toggle the
 * attribute (no re-render), so the click itself is never delayed.
 */
function Button({
  className,
  variant = "default",
  size = "md",
  asChild = false,
  disabled,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  onPointerCancel,
  onKeyDown,
  onKeyUp,
  onBlur,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"
  // Link-style buttons don't sink; disabled ones never animate.
  const animated = variant !== "link" && !disabled

  const press = (el: HTMLElement) => {
    if (animated) el.setAttribute("data-pressed", "")
  }
  const release = (el: HTMLElement) => el.removeAttribute("data-pressed")

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      disabled={disabled}
      className={cn(buttonVariants({ variant, size, className }))}
      onPointerDown={(e: React.PointerEvent<HTMLButtonElement>) => {
        onPointerDown?.(e)
        if (e.button !== 0) return
        press(e.currentTarget)
        // Light haptic on touch devices that support it (Android Chrome).
        if (animated && e.pointerType === "touch") navigator.vibrate?.(8)
      }}
      onPointerUp={(e: React.PointerEvent<HTMLButtonElement>) => {
        onPointerUp?.(e)
        release(e.currentTarget)
      }}
      onPointerLeave={(e: React.PointerEvent<HTMLButtonElement>) => {
        onPointerLeave?.(e)
        release(e.currentTarget)
      }}
      onPointerCancel={(e: React.PointerEvent<HTMLButtonElement>) => {
        onPointerCancel?.(e)
        release(e.currentTarget)
      }}
      onKeyDown={(e: React.KeyboardEvent<HTMLButtonElement>) => {
        onKeyDown?.(e)
        if (!e.repeat && (e.key === "Enter" || e.key === " ")) press(e.currentTarget)
      }}
      onKeyUp={(e: React.KeyboardEvent<HTMLButtonElement>) => {
        onKeyUp?.(e)
        if (e.key === "Enter" || e.key === " ") release(e.currentTarget)
      }}
      onBlur={(e: React.FocusEvent<HTMLButtonElement>) => {
        onBlur?.(e)
        release(e.currentTarget)
      }}
      {...props}
    />
  )
}

export { Button, buttonVariants }
