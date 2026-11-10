"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "cn"

/**
 * Slim plan bar pinned to the top of the window. It slides in once the
 * element with `watchId` (the plan cards' buttons) scrolls above the window,
 * so both tiers and their CTAs stay one click away while reading the page.
 * Columns match the 448px cards on desktop.
 */
export function StickyPlans({
  watchId,
  price,
  unit,
}: {
  watchId: string
  price: string
  unit: string
}) {
  const [show, setShow] = React.useState(false)

  React.useEffect(() => {
    const el = document.getElementById(watchId)
    if (!el) return
    // Show once the buttons have scrolled above the window (not while they're
    // still below it). Checked once per frame at most.
    let frame = 0
    const update = () => {
      frame = 0
      setShow(el.getBoundingClientRect().bottom < 0)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [watchId])

  return (
    <div
      aria-hidden={!show}
      inert={!show}
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b bg-background shadow-[0_4px_6px_0_rgba(0,0,0,0.06)] transition-transform duration-200 ease-out motion-reduce:transition-none",
        show ? "translate-y-0" : "-translate-y-full"
      )}
    >
      <div className="mx-auto grid grid-cols-2 gap-3 px-4 py-3 lg:grid-cols-[repeat(2,448px)] lg:justify-center lg:gap-6 lg:px-0">
        <Plan tone="free" name="Free" unit="No credit card required" cta="Register" variant="outline" />
        <Plan tone="premium" name="Premium" price={price} unit={unit} cta="Upgrade" variant="highlight" />
      </div>
    </div>
  )
}

function Plan({
  tone,
  name,
  price,
  unit,
  cta,
  variant,
}: {
  tone: "free" | "premium"
  name: string
  price?: string
  unit?: string
  cta: string
  variant: "outline" | "highlight"
}) {
  return (
    <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4 lg:px-2">
      <div className="flex min-w-0 items-center gap-2.5">
        <span
          aria-hidden
          className={cn("size-2.5 shrink-0 rounded-full", tone === "free" ? "bg-success" : "bg-primary")}
        />
        <div className="flex min-w-0 flex-col">
          <span className="type-caption font-bold tracking-[0.08em] text-muted-foreground uppercase">{name}</span>
          <span className="truncate type-body text-foreground">
            {price && <strong className="font-semibold">{price} </strong>}
            {unit && <span className="type-body-sm text-muted-foreground">{unit}</span>}
          </span>
        </div>
      </div>
      <Button variant={variant} size="sm" className="w-full sm:w-auto sm:min-w-32" asChild>
        <a href="#">{cta}</a>
      </Button>
    </div>
  )
}
