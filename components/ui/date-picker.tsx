"use client"

import * as React from "react"
import { cn } from "cn"
import { CalendarIcon, XIcon } from "lucide-react"
import type { DateRange, Matcher } from "react-day-picker"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { fieldSurface } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export type { DateRange }

export type DatePreset = { label: string; range: () => DateRange }

const fmt = (d: Date, withYear = true) =>
  d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    ...(withYear ? { year: "numeric" } : {}),
  })

/** "Nov 25, 2026" */
export function formatDate(d?: Date) {
  return d ? fmt(d) : ""
}

/** "Nov 22 – 28, 2026", "Nov 28 – Dec 4, 2026", "Dec 29, 2026 – Jan 4, 2027" */
export function formatDateRange(r?: DateRange) {
  if (!r?.from) return ""
  if (!r.to) return fmt(r.from)
  const { from, to } = r
  if (from.toDateString() === to.toDateString()) return fmt(from)
  if (from.getFullYear() !== to.getFullYear()) return `${fmt(from)} – ${fmt(to)}`
  if (from.getMonth() === to.getMonth())
    return `${fmt(from, false)} – ${to.getDate()}, ${to.getFullYear()}`
  return `${fmt(from, false)} – ${fmt(to)}`
}

const day = (offset: number) => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() + offset)
  return d
}

/** Common ranges for reports and timesheets. */
export const defaultPresets: DatePreset[] = [
  { label: "Today", range: () => ({ from: day(0), to: day(0) }) },
  { label: "Last 7 days", range: () => ({ from: day(-6), to: day(0) }) },
  { label: "Last 30 days", range: () => ({ from: day(-29), to: day(0) }) },
  {
    label: "This month",
    range: () => {
      const n = day(0)
      return { from: new Date(n.getFullYear(), n.getMonth(), 1), to: n }
    },
  },
  {
    label: "Last month",
    range: () => {
      const n = day(0)
      return {
        from: new Date(n.getFullYear(), n.getMonth() - 1, 1),
        to: new Date(n.getFullYear(), n.getMonth(), 0),
      }
    },
  },
]

type CommonProps = {
  placeholder?: string
  /** Week starts on Sunday (0, default — matches the Philippines and US) or Monday (1). */
  weekStartsOn?: 0 | 1
  /** Days that can't be picked, e.g. `{ before: new Date() }` for future-only. */
  disabled?: Matcher | Matcher[]
  /** Shows a clear (×) button once a value is set. */
  clearable?: boolean
  /**
   * No text field next to it (toolbar, report header, filter bar): 40px on
   * phones, 48px from 48rem up. Leave off inside forms — there it matches the
   * fields around it (48px, or 40px under data-density="compact").
   */
  standalone?: boolean
  className?: string
  id?: string
  "aria-invalid"?: boolean
}

function Trigger({
  label,
  placeholder,
  clearable,
  standalone,
  onClear,
  className,
  ...props
}: React.ComponentProps<"button"> & {
  label: string
  placeholder: string
  clearable?: boolean
  standalone?: boolean
  onClear: () => void
}) {
  return (
    <div className={cn("relative w-full", className)}>
      <button
        type="button"
        data-slot="date-picker-trigger"
        className={cn(
          fieldSurface,
          "flex items-center gap-3 px-(--field-px) text-left data-[state=open]:border-primary data-[state=open]:bg-background data-[state=open]:ring-2 data-[state=open]:ring-ring/10",
          standalone ? "h-10 md:h-12" : "h-(--field-h)",
          clearable && label && "pr-12"
        )}
        {...props}
      >
        <CalendarIcon className="size-5 shrink-0 text-muted-foreground" />
        <span className={cn("truncate", !label && "text-field-placeholder")}>
          {label || placeholder}
        </span>
      </button>
      {clearable && label && (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          aria-label="Clear date"
          className="absolute top-1/2 right-2 -translate-y-1/2 text-muted-foreground"
          onClick={onClear}
        >
          <XIcon />
        </Button>
      )}
    </div>
  )
}

/**
 * DatePicker — one date. Field-styled trigger that opens a calendar in a
 * popover. Height matches the text fields beside it (48px, or 40px under
 * data-density="compact"); `standalone` = 40px on phones, 48px from 48rem.
 */
function DatePicker({
  value,
  onValueChange,
  placeholder = "Pick a date",
  weekStartsOn = 0,
  disabled,
  clearable,
  className,
  ...rest
}: CommonProps & {
  value?: Date
  onValueChange?: (date: Date | undefined) => void
}) {
  const [open, setOpen] = React.useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Trigger
          label={formatDate(value)}
          placeholder={placeholder}
          clearable={clearable}
          onClear={() => onValueChange?.(undefined)}
          className={className}
          {...rest}
        />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-3 shadow-3">
        <Calendar
          mode="single"
          selected={value}
          defaultMonth={value}
          weekStartsOn={weekStartsOn}
          disabled={disabled}
          onSelect={(d) => {
            onValueChange?.(d)
            if (d) setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

/**
 * DateRangePicker — a start and end date. Shows two months side by side from
 * 40rem up (`months`), and optional quick presets on the left.
 */
function DateRangePicker({
  value,
  onValueChange,
  placeholder = "Pick a date range",
  weekStartsOn = 0,
  disabled,
  clearable,
  months = 2,
  presets,
  className,
  ...rest
}: CommonProps & {
  value?: DateRange
  onValueChange?: (range: DateRange | undefined) => void
  months?: 1 | 2
  /** `true` for the default presets, or your own list. */
  presets?: boolean | DatePreset[]
}) {
  const [open, setOpen] = React.useState(false)
  const list = presets === true ? defaultPresets : presets || []
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Trigger
          label={formatDateRange(value)}
          placeholder={placeholder}
          clearable={clearable}
          onClear={() => onValueChange?.(undefined)}
          className={className}
          {...rest}
        />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-auto flex-col gap-3 p-3 shadow-3 sm:flex-row"
      >
        {list.length > 0 && (
          <div className="flex flex-wrap gap-1 border-b pb-3 sm:w-36 sm:flex-col sm:flex-nowrap sm:border-r sm:border-b-0 sm:pr-3 sm:pb-0">
            {list.map((p) => (
              <Button
                key={p.label}
                type="button"
                variant="ghost"
                size="xs"
                className="justify-start font-medium"
                onClick={() => {
                  onValueChange?.(p.range())
                  setOpen(false)
                }}
              >
                {p.label}
              </Button>
            ))}
          </div>
        )}
        <Calendar
          mode="range"
          selected={value}
          defaultMonth={value?.from}
          numberOfMonths={months}
          weekStartsOn={weekStartsOn}
          disabled={disabled}
          onSelect={(r) => onValueChange?.(r)}
        />
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker, DateRangePicker }
