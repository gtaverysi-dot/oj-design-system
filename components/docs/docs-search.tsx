"use client"

import * as React from "react"
import { CornerDownLeftIcon, SearchIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { SearchField } from "@/components/ui/search-field"

type NavGroup = { group: string; items: { id: string; label: string }[] }
type Hit = { id: string; label: string; group: string }

function href(id: string) {
  return id.startsWith("/") ? id : `#${id}`
}

/** Label starts-with beats word-start beats anywhere; group name matches last. */
function search(nav: NavGroup[], q: string): Hit[] {
  const query = q.trim().toLowerCase()
  if (!query) return []
  const scored: { hit: Hit; score: number }[] = []
  for (const g of nav) {
    for (const item of g.items) {
      const label = item.label.toLowerCase()
      const words = `${label} ${item.id.replace(/-/g, " ")}`
      let score = -1
      if (label.startsWith(query)) score = 0
      else if (new RegExp(`\\b${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(words)) score = 1
      else if (words.includes(query)) score = 2
      else if (g.group.toLowerCase().includes(query)) score = 3
      if (score >= 0) scored.push({ hit: { ...item, group: g.group }, score })
    }
  }
  return scored.sort((a, b) => a.score - b.score).map((s) => s.hit)
}

/**
 * Docs-site search: jumps to any section. ⌘K (or Ctrl+K) focuses it.
 * Inline field from md up; below that, an icon button opens it in a dialog.
 */
export function DocsSearch({ nav }: { nav: NavGroup[] }) {
  const [open, setOpen] = React.useState(false)
  const [mobile, setMobile] = React.useState(false)

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 47.99rem)")
    const sync = () => setMobile(mq.matches)
    sync()
    mq.addEventListener("change", sync)
    return () => mq.removeEventListener("change", sync)
  }, [])

  // On phones ⌘K (external keyboards) opens the dialog instead.
  React.useEffect(() => {
    if (!mobile) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen(true)
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [mobile])

  if (mobile) {
    return (
      <>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Search the docs"
          onClick={() => setOpen(true)}
        >
          <SearchIcon />
        </Button>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="top-4 translate-y-0 gap-4 p-4">
            <DialogTitle className="sr-only">Search the docs</DialogTitle>
            <DialogDescription className="sr-only">
              Type to find a component or section, then press Enter to jump to it.
            </DialogDescription>
            <SearchBox nav={nav} autoFocus onDone={() => setOpen(false)} inline />
          </DialogContent>
        </Dialog>
      </>
    )
  }

  return <SearchBox nav={nav} hotkey />
}

function SearchBox({
  nav,
  hotkey = false,
  autoFocus,
  inline = false,
  onDone,
}: {
  nav: NavGroup[]
  /** ⌘K / Ctrl+K focuses the field (docs site only — not part of SearchField). */
  hotkey?: boolean
  autoFocus?: boolean
  /** true: results flow under the field (dialog); false: floating panel. */
  inline?: boolean
  onDone?: () => void
}) {
  const [query, setQuery] = React.useState("")
  const [active, setActive] = React.useState(0)
  const [focused, setFocused] = React.useState(false)
  const listId = React.useId()
  const rootRef = React.useRef<HTMLDivElement>(null)

  const hits = React.useMemo(() => search(nav, query), [nav, query])
  const showList = query.trim() !== "" && (inline || focused)

  React.useEffect(() => setActive(0), [query])

  React.useEffect(() => {
    if (!hotkey) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        rootRef.current?.querySelector("input")?.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [hotkey])

  function go(hit: Hit) {
    setQuery("")
    ;(document.activeElement as HTMLElement | null)?.blur()
    onDone?.()
    window.location.href = href(hit.id)
  }

  return (
    <div
      ref={rootRef}
      className={cn("relative", !inline && "w-56 lg:w-72")}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) setFocused(false)
      }}
    >
      <SearchField
        size="compact"
        autoFocus={autoFocus}
        placeholder="Search the docs"
        value={query}
        onValueChange={setQuery}
        role="combobox"
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={showList && hits[active] ? `${listId}-${active}` : undefined}
        onKeyDown={(e) => {
          if (!hits.length) return
          if (e.key === "ArrowDown") {
            e.preventDefault()
            setActive((i) => (i + 1) % hits.length)
          } else if (e.key === "ArrowUp") {
            e.preventDefault()
            setActive((i) => (i - 1 + hits.length) % hits.length)
          } else if (e.key === "Enter") {
            e.preventDefault()
            go(hits[active])
          }
        }}
      />

      {showList && (
        <div
          className={cn(
            !inline &&
              "absolute top-full right-0 z-50 mt-2 w-80 rounded-xl border bg-popover p-2 text-popover-foreground shadow-md"
          )}
        >
          {hits.length ? (
            <ul id={listId} role="listbox" aria-label="Results" className="flex max-h-80 flex-col overflow-y-auto">
              {hits.map((hit, i) => (
                <li
                  key={hit.id}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  tabIndex={-1}
                  onMouseEnter={() => setActive(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => go(hit)}
                  className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 aria-selected:bg-accent"
                >
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate type-body-sm text-foreground">{hit.label}</span>
                    <span className="type-caption text-muted-foreground">{hit.group}</span>
                  </span>
                  {i === active && (
                    <CornerDownLeftIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p id={listId} role="status" className="px-3 py-2 type-body-sm text-muted-foreground">
              Nothing matches “{query.trim()}”.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
