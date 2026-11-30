import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/**
 * Illustration — a spot illustration in the unDraw style (undraw.co).
 *
 * unDraw is the standard: flat shapes, one accent color, soft grays, people
 * doing the task. Download each SVG from undraw.co with its color picker set
 * to the primary blue #003399, save it as public/assets/illustrations/<name>.svg and
 * point `src` at it. The registry ships this component, never the art —
 * unDraw's license doesn't allow redistributing illustrations as a pack.
 *
 *   size  sm  96px   inside cards, dialogs and sheets
 *         md  160px  page-level empty states and confirmations (default)
 *         lg  240px  full-page states: 404, errors, onboarding (160px on mobile)
 *   alt   "" by default — the art is decorative and the heading next to it
 *         carries the meaning. Only describe it when it adds information.
 */
const illustrationVariants = cva(
  "pointer-events-none w-auto max-w-full shrink-0 object-contain select-none",
  {
    variants: {
      size: {
        sm: "h-24",
        md: "h-40",
        lg: "h-40 md:h-60",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

function Illustration({
  className,
  size,
  alt = "",
  ...props
}: React.ComponentProps<"img"> & VariantProps<typeof illustrationVariants>) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- registry component, framework-agnostic
    <img
      data-slot="illustration"
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={cn(illustrationVariants({ size }), className)}
      {...props}
    />
  )
}

export { Illustration, illustrationVariants }
