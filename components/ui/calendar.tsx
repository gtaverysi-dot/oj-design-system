"use client"

import * as React from "react"
import { cn } from "cn"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { DayPicker, getDefaultClassNames } from "react-day-picker"

import { buttonVariants } from "@/components/ui/button"

/**
 * Calendar — the month grid inside DatePicker / DateRangePicker (react-day-picker v9).
 * 40px day cells, 12px-radius selected day in brand blue, today as a soft
 * blue tint, range middle as a #E6EDF8 band. Use it on its own only for an
 * always-visible calendar (e.g. a scheduling sidebar).
 */
function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  const d = getDefaultClassNames()

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-1", className)}
      classNames={{
        root: cn("w-fit", d.root),
        months: cn("relative flex flex-col gap-6 sm:flex-row", d.months),
        month: cn("flex w-full flex-col gap-3", d.month),
        nav: cn(
          "absolute inset-x-0 top-0 flex items-center justify-between",
          d.nav
        ),
        button_previous: cn(
          buttonVariants({ variant: "ghost", size: "icon-sm" }),
          "text-muted-foreground aria-disabled:opacity-40",
          d.button_previous
        ),
        button_next: cn(
          buttonVariants({ variant: "ghost", size: "icon-sm" }),
          "text-muted-foreground aria-disabled:opacity-40",
          d.button_next
        ),
        month_caption: cn(
          "flex h-10 items-center justify-center px-10",
          d.month_caption
        ),
        caption_label: cn("type-h6", d.caption_label),
        month_grid: cn("w-full border-collapse", d.month_grid),
        weekdays: cn("flex", d.weekdays),
        weekday: cn(
          "flex size-10 items-center justify-center type-caption text-muted-foreground",
          d.weekday
        ),
        weeks: cn(d.weeks),
        week: cn("mt-1 flex w-full", d.week),
        day: cn(
          "group/day relative size-10 p-0 text-center select-none",
          props.mode === "range" &&
            "aria-selected:bg-accent first:aria-selected:rounded-l-xl last:aria-selected:rounded-r-xl",
          d.day
        ),
        day_button: cn(
          "inline-flex size-10 items-center justify-center rounded-xl type-body tabular-nums transition-colors duration-(--duration-fast) outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/20",
          "data-selected:bg-primary data-selected:text-primary-foreground data-selected:hover:bg-primary-hover",
          d.day_button
        ),
        range_start: cn("rounded-l-xl bg-accent", d.range_start),
        range_middle: cn(
          "rounded-none",
          d.range_middle
        ),
        range_end: cn("rounded-r-xl bg-accent", d.range_end),
        today: cn(
          "[&>button]:font-semibold [&>button:not([data-selected])]:text-primary",
          d.today
        ),
        outside: cn(
          "aria-selected:bg-transparent! [&>button]:text-muted-foreground/60 [&>button]:data-selected:bg-transparent [&>button]:data-selected:text-muted-foreground/60",
          d.outside
        ),
        disabled: cn(
          "[&>button]:text-muted-foreground/40 [&>button]:line-through [&>button]:hover:bg-transparent",
          d.disabled
        ),
        hidden: cn("invisible", d.hidden),
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, className, ...rest }) =>
          orientation === "left" ? (
            <ChevronLeftIcon className={cn("size-5", className)} {...rest} />
          ) : (
            <ChevronRightIcon className={cn("size-5", className)} {...rest} />
          ),
        DayButton: ({ day, modifiers, className, ...rest }) => (
          <button
            data-selected={
              (modifiers.selected && !modifiers.range_middle) || undefined
            }
            className={className}
            {...rest}
          />
        ),
      }}
      {...props}
    />
  )
}

export { Calendar }
