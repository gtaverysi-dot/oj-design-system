"use client"

import * as React from "react"
import { LayoutGridIcon, Rows3Icon, type LucideIcon } from "lucide-react"
import { cn } from "cn"

type ViewSwitchOption<T extends string> = {
  value: T
  label: string
  icon?: LucideIcon
}

const defaultOptions: ViewSwitchOption<"cards" | "compact">[] = [
  { value: "cards", label: "Cards", icon: LayoutGridIcon },
  { value: "compact", label: "Compact", icon: Rows3Icon },
]

/**
 * ViewSwitch — Cards / Compact toggle for saved-worker lists (Pinned, Hired)
 * and any list that has a roomy and a dense layout.
 *
 * 40px tall to sit next to a compact SearchField and `size="sm"` buttons.
 * Radio-group semantics: one tab stop, arrow keys move the choice.
 * Desktop only — hide it below md (`className="hidden md:flex"`) and render
 * the compact view on phones.
 */
function ViewSwitch<T extends string = "cards" | "compact">({
  value,
  onValueChange,
  options = defaultOptions as unknown as ViewSwitchOption<T>[],
  className,
  "aria-label": ariaLabel = "View",
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & {
  value: T
  onValueChange: (value: T) => void
  options?: ViewSwitchOption<T>[]
}) {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([])

  function move(from: number, step: number) {
    const next = (from + step + options.length) % options.length
    onValueChange(options[next].value)
    refs.current[next]?.focus()
  }

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      data-slot="view-switch"
      className={cn(
        "inline-flex h-10 shrink-0 items-center gap-0.5 rounded-xl border bg-background p-[3px]",
        className
      )}
      {...props}
    >
      {options.map((o, i) => {
        const checked = o.value === value
        const Icon = o.icon
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => onValueChange(o.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                e.preventDefault()
                move(i, 1)
              } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                e.preventDefault()
                move(i, -1)
              }
            }}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 type-label text-muted-foreground transition-colors duration-(--duration-fast) outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/20 [&>svg]:size-4 [&>svg]:shrink-0",
              checked && "bg-secondary font-semibold text-primary hover:text-primary"
            )}
          >
            {Icon ? <Icon aria-hidden="true" /> : null}
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

export { ViewSwitch, type ViewSwitchOption }
