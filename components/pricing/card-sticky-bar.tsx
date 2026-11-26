"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "cn"

/**
 * The plan card's colored header, collapsed into a slim strip that sticks to
 * the top of the window while you scroll through that card's feature list.
 * It lives inside the card (sticky, not fixed), so it stops at the card's end.
 * It sits in the 64px just above the first feature row and only shows once
 * it reaches the top of the window, so it never covers the first rows.
 */
const STRIP_HEIGHT = 64

export function CardStickyBar({
  tone,
  name,
  price,
  unit,
  cta,
}: {
  tone: "free" | "premium"
  name: string
  price: string
  unit?: string
  cta: string
}) {
  const [show, setShow] = React.useState(false)
  const anchor = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    // The list wrapper: where the feature rows start.
    const el = anchor.current?.parentElement
    if (!el) return
    let frame = 0
    const update = () => {
      frame = 0
      setShow(el.getBoundingClientRect().top <= STRIP_HEIGHT)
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
  }, [])

  return (
    // Sticky anchor pulled up by its own height (-mt-16): it occupies the
    // space right above the feature rows and takes none from the list.
    <div ref={anchor} className="sticky top-0 z-10 -mt-16 h-16">
      <div
        data-sticky-strip=""
        aria-hidden={!show}
        inert={!show}
        className={cn(
          "flex h-full items-center justify-between gap-3 px-5 py-3 text-white shadow-[0_4px_6px_0_rgba(0,0,0,0.1)] transition-[opacity,translate] duration-200 ease-out motion-reduce:transition-none",
          tone === "free" ? "bg-success" : "bg-primary",
          show ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        )}
      >
        <div className="flex min-w-0 flex-col">
          <span className="type-caption font-bold tracking-[0.025em]">{name}</span>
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
