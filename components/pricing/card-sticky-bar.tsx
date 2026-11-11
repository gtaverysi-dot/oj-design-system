"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "cn"

/**
 * The plan card's colored header, collapsed into a slim strip that sticks to
 * the top of the window while you scroll through that card's feature list.
 * It lives inside the card (sticky, not fixed), so it stops at the card's end.
 * It fades in once the card's own CTA (`watchId`) has scrolled out of view.
 */
export function CardStickyBar({
  tone,
  watchId,
  name,
  price,
  unit,
  cta,
}: {
  tone: "free" | "premium"
  watchId: string
  name: string
  price: string
  unit?: string
  cta: string
}) {
  const [show, setShow] = React.useState(false)

  React.useEffect(() => {
    const el = document.getElementById(watchId)
    if (!el) return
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
    // Zero-height sticky anchor: takes no space in the list, the strip hangs
    // off it.
    <div className="sticky top-0 z-10 h-0">
      <div
        data-sticky-strip={watchId}
        aria-hidden={!show}
        inert={!show}
        className={cn(
          "absolute inset-x-0 top-0 flex items-center justify-between gap-3 px-5 py-3 text-white shadow-[0_4px_6px_0_rgba(0,0,0,0.1)] transition-[opacity,translate] duration-200 ease-out motion-reduce:transition-none",
          tone === "free" ? "bg-success" : "bg-primary",
          show ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        )}
      >
        <div className="flex min-w-0 flex-col">
          <span className="type-caption font-bold tracking-[0.08em]">{name}</span>
          <span className="truncate type-body">
            <strong className="font-semibold">{price}</strong>
            {unit && <span className="type-body-sm"> {unit}</span>}
          </span>
        </div>
        <Button variant="inverse" size="sm" className="shrink-0 px-5" asChild>
          <a href="#">{cta}</a>
        </Button>
      </div>
    </div>
  )
}
