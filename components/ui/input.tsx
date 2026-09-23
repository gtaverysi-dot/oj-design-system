import * as React from "react"
import { cn } from "cn"

/**
 * Shared text-field surface — used by Input, Textarea, SelectTrigger, and
 * InputGroup so every field looks and behaves the same.
 *
 * States
 *   default   #F7F7F7 fill, 1px black @ 5% border
 *   hover     border darkens to black @ 16%
 *   focus     white fill, brand-blue border, 2px blue halo
 *   invalid   red border (+ red halo on focus) — set aria-invalid on the control
 *   disabled  #EEEEEE fill, no border, muted text, not-allowed cursor
 *   read-only white fill, divider border, no focus halo
 *
 * Fill comes from --field-fill: #F7F7F7 on white surfaces, white on tinted
 * ones. The nearest ancestor with data-surface="tinted" | "default" wins
 * (Card sets it automatically), so a white card inside a tinted area keeps
 * gray fields.
 *
 * Height comes from --field-h: 48px by default, 40px inside any ancestor with
 * data-density="compact" (filter sidebars, toolbars, dense forms).
 */
const fieldSurface = cn(
  "w-full min-w-0 rounded-xl border border-field-border bg-(--field-fill) text-base text-foreground transition-[color,background-color,border-color,box-shadow] outline-none",
  "placeholder:text-field-placeholder",
  // Hover is scoped with :not() so it never competes with focus/invalid.
  "enabled:hover:not-focus-visible:not-aria-invalid:border-field-border-hover",
  "focus-visible:border-primary focus-visible:bg-background focus-visible:ring-2 focus-visible:ring-ring/10",
  "aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive aria-invalid:focus-visible:ring-destructive/10",
  "disabled:cursor-not-allowed disabled:border-transparent disabled:bg-field-disabled disabled:text-muted-foreground",
  // Attribute selector, not :read-only — :read-only also matches buttons and
  // disabled inputs.
  "[&[readonly]]:border-border [&[readonly]]:bg-background [&[readonly]]:focus-visible:border-border [&[readonly]]:focus-visible:ring-0"
)

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        fieldSurface,
        "h-(--field-h) px-(--field-px) py-0 file:mr-3 file:inline-flex file:h-full file:border-0 file:bg-transparent file:text-sm file:font-semibold file:text-primary",
        className
      )}
      {...props}
    />
  )
}

export { Input, fieldSurface }
