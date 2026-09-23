"use client"

import * as React from "react"
import { CoinsIcon } from "lucide-react"
import { cn } from "cn"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

/**
 * ApplyPointsSelect — jobseeker chooses how many apply points to spend on an
 * application. Employers see the number as a signal of intent (see
 * ApplyPointsBadge), so more points = "I really want this role".
 *
 * A radio group of tiles: click or use arrow keys. Tiles above the worker's
 * balance are disabled.
 */
function ApplyPointsSelect({
  value,
  onValueChange,
  balance,
  max = 5,
  className,
}: {
  value: number
  onValueChange: (value: number) => void
  balance: number
  max?: number
  className?: string
}) {
  const id = React.useId()
  const options = Array.from({ length: max }, (_, i) => i + 1)

  return (
    <div data-slot="apply-points-select" className={cn("flex flex-col gap-3", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span id={`${id}-label`} className="type-label">
          Apply points to spend
        </span>
        <span className="flex items-center gap-1.5 type-caption text-muted-foreground">
          <CoinsIcon aria-hidden="true" className="size-3.5" />
          You have <span className="font-semibold text-foreground">{balance}</span>
        </span>
      </div>

      <RadioGroupPrimitive.Root
        aria-labelledby={`${id}-label`}
        aria-describedby={`${id}-help`}
        orientation="horizontal"
        value={String(value)}
        onValueChange={(v) => onValueChange(Number(v))}
        className="grid grid-cols-5 gap-2"
      >
        {options.map((n) => (
          <RadioGroupPrimitive.Item
            key={n}
            value={String(n)}
            disabled={n > balance}
            aria-label={`${n} apply point${n === 1 ? "" : "s"}`}
            className="flex h-16 flex-col items-center justify-center gap-0.5 rounded-xl border bg-background text-foreground transition-colors outline-none hover:border-field-border-hover focus-visible:ring-2 focus-visible:ring-ring/20 disabled:cursor-not-allowed disabled:bg-field-disabled disabled:text-muted-foreground data-[state=checked]:border-primary data-[state=checked]:bg-secondary data-[state=checked]:text-primary data-[state=checked]:ring-1 data-[state=checked]:ring-primary"
          >
            <span className="text-xl font-semibold">{n}</span>
            <span className="type-caption">AP</span>
          </RadioGroupPrimitive.Item>
        ))}
      </RadioGroupPrimitive.Root>

      <p id={`${id}-help`} className="type-body-sm text-muted-foreground">
        Employers see how many points you spend. More points tell them this is a
        role you really want. You&rsquo;ll have{" "}
        <span className="font-semibold text-foreground">{Math.max(balance - value, 0)}</span>{" "}
        left after applying.
      </p>
    </div>
  )
}

export { ApplyPointsSelect }
