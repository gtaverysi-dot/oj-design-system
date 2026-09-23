"use client"

import * as React from "react"
import { StarIcon } from "lucide-react"
import { cn } from "cn"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

/**
 * Rating — 1–5 stars. Interactive by default (a radio group: click, or arrow
 * keys when focused), or display-only with `readOnly`.
 *
 * Filled stars are solid amber, empty stars are gray outlines, so the value
 * reads by shape as well as color.
 *
 *   size  default = 24px stars (panels, forms), sm = 20px (filters, lists)
 */
function Rating({
  value: valueProp,
  defaultValue = 0,
  onValueChange,
  max = 5,
  readOnly = false,
  size = "default",
  label = "Rating",
  className,
}: {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  max?: number
  readOnly?: boolean
  size?: "default" | "sm"
  label?: string
  className?: string
}) {
  const [internal, setInternal] = React.useState(defaultValue)
  const [hover, setHover] = React.useState<number | null>(null)
  const value = valueProp ?? internal
  const shown = readOnly ? value : (hover ?? value)
  const stars = Array.from({ length: max }, (_, i) => i + 1)

  const star = (n: number) => (
    <StarIcon
      aria-hidden="true"
      data-filled={n <= shown || undefined}
      className={cn(
        "shrink-0 fill-transparent text-gray-500 transition-colors duration-150 data-filled:fill-amber-500 data-filled:text-amber-500",
        size === "sm" ? "size-5" : "size-6"
      )}
    />
  )

  if (readOnly) {
    return (
      <div
        role="img"
        data-slot="rating"
        aria-label={`${label}: ${value} out of ${max}`}
        className={cn("flex items-center gap-0.5", className)}
      >
        {stars.map((n) => (
          <React.Fragment key={n}>{star(n)}</React.Fragment>
        ))}
      </div>
    )
  }

  return (
    <RadioGroupPrimitive.Root
      data-slot="rating"
      aria-label={label}
      orientation="horizontal"
      value={value ? String(value) : ""}
      onValueChange={(v) => {
        const n = Number(v)
        setInternal(n)
        onValueChange?.(n)
      }}
      onMouseLeave={() => setHover(null)}
      className={cn("flex items-center", className)}
    >
      {stars.map((n) => (
        <RadioGroupPrimitive.Item
          key={n}
          value={String(n)}
          aria-label={`${n} star${n === 1 ? "" : "s"}`}
          onMouseEnter={() => setHover(n)}
          className="cursor-pointer rounded-md p-0.5 outline-none focus-visible:ring-2 focus-visible:ring-ring/20"
        >
          {star(n)}
        </RadioGroupPrimitive.Item>
      ))}
    </RadioGroupPrimitive.Root>
  )
}

export { Rating }
