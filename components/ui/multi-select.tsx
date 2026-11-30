"use client"

import * as React from "react"
import { cn } from "cn"
import { CheckIcon, ChevronDownIcon, PlusIcon, SearchIcon, XIcon } from "lucide-react"

import { fieldSurface } from "@/components/ui/input"
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export type MultiSelectOption = { value: string; label: string }

/**
 * MultiSelect — pick several items from a long list with search (skills on a
 * job post or profile, languages, categories). Chosen items show as chips in
 * the field; each chip has its own remove button.
 *
 * - One line on wide fields (chips truncate). Under 24rem wide (phones) the
 *   chips wrap and the field grows taller.
 * - `maxShown`: chips shown before collapsing into "+N more" (default 3).
 * - `maxSelected`: hard cap, e.g. "up to 5 skills". Extra options disable.
 * - `creatable`: lets people add an item that isn't in the list.
 * - `chip`: "tag" (soft purple, the category-tag color) or "secondary" (soft blue).
 */
function MultiSelect({
  options,
  value,
  onValueChange,
  placeholder = "Select…",
  searchPlaceholder = "Search…",
  emptyText = "No matches.",
  maxShown = 3,
  maxSelected,
  creatable = false,
  chip = "tag",
  disabled,
  className,
  id,
  "aria-invalid": ariaInvalid,
  "aria-label": ariaLabel,
}: {
  options: MultiSelectOption[]
  value: string[]
  onValueChange: (value: string[]) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  maxShown?: number
  maxSelected?: number
  creatable?: boolean
  chip?: "tag" | "secondary"
  disabled?: boolean
  className?: string
  id?: string
  "aria-invalid"?: boolean
  "aria-label"?: string
}) {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [active, setActive] = React.useState(0)
  const listId = React.useId()

  const labelOf = (v: string) => options.find((o) => o.value === v)?.label ?? v
  const q = query.trim().toLowerCase()
  const filtered = options.filter((o) => o.label.toLowerCase().includes(q))
  const canCreate =
    creatable &&
    q.length > 0 &&
    !options.some((o) => o.label.toLowerCase() === q) &&
    !value.some((v) => v.toLowerCase() === q)
  const items: (MultiSelectOption & { create?: boolean })[] = [
    ...filtered,
    ...(canCreate ? [{ value: query.trim(), label: query.trim(), create: true }] : []),
  ]
  const full = maxSelected !== undefined && value.length >= maxSelected

  const toggle = (v: string) => {
    if (value.includes(v)) onValueChange(value.filter((x) => x !== v))
    else if (!full) onValueChange([...value, v])
  }

  const shown = value.slice(0, maxShown)
  const hidden = value.length - shown.length

  const chipClass =
    chip === "tag"
      ? "border-purple-200 bg-purple-50 text-purple-700"
      : "border-transparent bg-secondary text-secondary-foreground"

  return (
    <Popover
      open={open}
      onOpenChange={(o) => {
        setOpen(o)
        if (!o) setQuery("")
        setActive(0)
      }}
    >
      <PopoverAnchor asChild>
        <div
          data-slot="multi-select"
          data-disabled={disabled || undefined}
          aria-invalid={ariaInvalid}
          className={cn(
            fieldSurface,
            "@container/ms flex min-h-(--field-h) min-w-0 items-center gap-1.5 py-1.5 pr-2 pl-2",
            "has-[[data-state=open]]:border-primary has-[[data-state=open]]:bg-background has-[[data-state=open]]:ring-2 has-[[data-state=open]]:ring-ring/10",
            "has-focus-visible:border-primary has-focus-visible:ring-2 has-focus-visible:ring-ring/10",
            "data-disabled:cursor-not-allowed data-disabled:border-transparent data-disabled:bg-field-disabled",
            !disabled && "hover:border-field-border-hover",
            className
          )}
        >
          {value.length > 0 && (
            // Chips: one line on wide fields (they truncate), wrapping on phones.
            <div
              className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5 @sm/ms:flex-nowrap @sm/ms:overflow-hidden"
              onClick={(e) => {
                if (e.target === e.currentTarget && !disabled) setOpen(true)
              }}
            >
              {shown.map((v) => (
                <span
                  key={v}
                  className={cn(
                    "inline-flex h-8 max-w-full min-w-0 shrink items-center gap-1 rounded-lg border pr-1 pl-2.5 type-label",
                    chipClass
                  )}
                >
                  <span className="truncate">{labelOf(v)}</span>
                  <button
                    type="button"
                    disabled={disabled}
                    aria-label={`Remove ${labelOf(v)}`}
                    onClick={() => toggle(v)}
                    className="inline-flex size-6 shrink-0 items-center justify-center rounded-md opacity-70 outline-none hover:bg-black/5 hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring/30"
                  >
                    <XIcon className="size-3.5" />
                  </button>
                </span>
              ))}
              {hidden > 0 && (
                <span className="inline-flex h-8 shrink-0 items-center rounded-lg bg-muted px-2.5 type-label whitespace-nowrap text-muted-foreground">
                  +{hidden} more
                </span>
              )}
            </div>
          )}
          <PopoverTrigger asChild>
            <button
              type="button"
              id={id}
              role="combobox"
              aria-expanded={open}
              aria-controls={listId}
              aria-label={ariaLabel}
              disabled={disabled}
              className={cn(
                "flex h-8 items-center justify-between gap-2 self-start rounded-lg pl-2 text-left outline-none disabled:cursor-not-allowed",
                value.length === 0 ? "min-w-0 flex-1" : "shrink-0"
              )}
            >
              {value.length === 0 ? (
                <span className="truncate text-field-placeholder">{placeholder}</span>
              ) : !full ? (
                <span className="text-field-placeholder whitespace-nowrap @max-sm/ms:hidden">Add more</span>
              ) : null}
              <ChevronDownIcon
                className={cn(
                  "size-5 shrink-0 text-muted-foreground transition-transform duration-200",
                  open && "rotate-180"
                )}
              />
            </button>
          </PopoverTrigger>
        </div>
      </PopoverAnchor>
      <PopoverContent
        align="start"
        className="w-(--radix-popover-trigger-width) min-w-72 gap-1 p-1.5 shadow-2"
        onOpenAutoFocus={(e) => {
          e.preventDefault()
          ;(e.currentTarget as HTMLElement).querySelector("input")?.focus()
        }}
      >
        <div className="flex h-10 items-center gap-2 border-b px-2.5">
          <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
          <input
            value={query}
            placeholder={searchPlaceholder}
            aria-controls={listId}
            aria-activedescendant={items[active] ? `${listId}-${active}` : undefined}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault()
                setActive((a) => Math.min(a + 1, items.length - 1))
              } else if (e.key === "ArrowUp") {
                e.preventDefault()
                setActive((a) => Math.max(a - 1, 0))
              } else if (e.key === "Enter" && items[active]) {
                e.preventDefault()
                toggle(items[active].value)
                if (items[active].create) setQuery("")
              } else if (e.key === "Backspace" && !query && value.length) {
                onValueChange(value.slice(0, -1))
              }
            }}
            className="h-full w-full bg-transparent type-body outline-none placeholder:text-field-placeholder"
          />
        </div>
        {maxSelected !== undefined && (
          <p className="px-2.5 pt-1 type-caption text-muted-foreground">
            {value.length} of {maxSelected} chosen
          </p>
        )}
        <div id={listId} role="listbox" aria-multiselectable className="max-h-64 overflow-y-auto">
          {items.length === 0 && (
            <p className="px-2.5 py-6 text-center type-body-sm text-muted-foreground">{emptyText}</p>
          )}
          {items.map((o, i) => {
            const selected = value.includes(o.value)
            const off = !selected && full
            return (
              <div
                key={o.value + (o.create ? "-new" : "")}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={selected}
                aria-disabled={off || undefined}
                data-active={i === active || undefined}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  if (off) return
                  toggle(o.value)
                  if (o.create) setQuery("")
                }}
                className="flex h-10 cursor-pointer items-center gap-2 rounded-lg px-2.5 type-body data-active:bg-accent aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
              >
                {o.create ? (
                  <>
                    <PlusIcon className="size-4 text-primary" />
                    <span>
                      Add “<span className="font-medium">{o.label}</span>”
                    </span>
                  </>
                ) : (
                  <>
                    <span className="flex-1 truncate">{o.label}</span>
                    {selected && <CheckIcon className="size-4 text-primary" />}
                  </>
                )}
              </div>
            )
          })}
        </div>
      </PopoverContent>
    </Popover>
  )
}

export { MultiSelect }
