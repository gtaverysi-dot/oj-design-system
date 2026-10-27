"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Tabs as TabsPrimitive } from "radix-ui"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn(
        "group/tabs flex gap-2 data-horizontal:flex-col",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list relative inline-flex w-fit items-center justify-center rounded-xl p-1 text-muted-foreground group-data-horizontal/tabs:h-12 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none",
  {
    variants: {
      variant: {
        // Clips the pill so its overshoot never leaves the track.
        default: "overflow-hidden bg-secondary",
        // For blue-50 (bg-secondary) surfaces, where the default track disappears:
        // a faint primary tint held by a hairline. The selected label turns
        // foreground (not primary) and the others sit at medium weight.
        outline: "overflow-hidden bg-primary/5 ring-1 ring-primary/10",
        line: "gap-6 border-b bg-transparent p-0 data-[variant=line]:w-full data-[variant=line]:justify-start",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/**
 * The active state is one indicator that slides between tabs (a white pill
 * for `default` and `outline`, the blue underline for `line`) with a small overshoot before
 * it settles (ease-spring). It measures the active
 * trigger, so it follows wrapping, resizing and scrolling lists. Until it has
 * measured — and without JS — each trigger shows its own active style.
 */
function TabsList({
  className,
  variant = "default",
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof tabsListVariants>) {
  const listRef = React.useRef<HTMLDivElement>(null)
  const [indicator, setIndicator] = React.useState<React.CSSProperties | null>(null)
  // Off for the first paint so the indicator doesn't slide in from the corner.
  const [animate, setAnimate] = React.useState(false)

  React.useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return

    const measure = () => {
      const active = list.querySelector<HTMLElement>(
        '[data-slot="tabs-trigger"][data-state="active"]'
      )
      if (!active) return setIndicator(null)
      const { offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h } = active
      const vertical =
        list.closest('[data-slot="tabs"]')?.getAttribute("data-orientation") === "vertical"
      const next =
        variant !== "line"
          ? { transform: `translate(${x}px, ${y}px)`, width: w, height: h }
          : vertical
            ? { transform: `translate(${x + w + 2}px, ${y}px)`, width: 2, height: h }
            : { transform: `translate(${x}px, ${y + h - 1}px)`, width: w, height: 2 }
      setIndicator((prev) =>
        prev && prev.transform === next.transform && prev.width === next.width && prev.height === next.height
          ? prev
          : next
      )
    }

    measure()
    const mutations = new MutationObserver(measure)
    mutations.observe(list, {
      attributes: true,
      attributeFilter: ["data-state"],
      childList: true,
      subtree: true,
    })
    const resizes = new ResizeObserver(measure)
    resizes.observe(list)
    list
      .querySelectorAll('[data-slot="tabs-trigger"]')
      .forEach((trigger) => resizes.observe(trigger))
    const frame = requestAnimationFrame(() => setAnimate(true))

    return () => {
      mutations.disconnect()
      resizes.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [variant])

  return (
    <TabsPrimitive.List
      ref={listRef}
      data-slot="tabs-list"
      data-variant={variant}
      data-indicator={indicator ? "ready" : undefined}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        data-slot="tabs-indicator"
        style={indicator ?? undefined}
        className={cn(
          "pointer-events-none absolute top-0 left-0",
          variant === "line" ? "bg-primary" : "rounded-lg bg-background shadow-sm",
          animate &&
            "transition-[transform,width,height] duration-[400ms] ease-spring motion-reduce:transition-none",
          !indicator && "hidden"
        )}
      />
    </TabsPrimitive.List>
  )
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "relative z-10 inline-flex h-full flex-1 items-center justify-center gap-2 rounded-lg border border-transparent px-4 text-sm font-semibold whitespace-nowrap text-muted-foreground group-data-[variant=line]/tabs-list:flex-none group-data-[variant=line]/tabs-list:px-0 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/20 disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 dark:text-muted-foreground dark:hover:text-foreground group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=outline]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent",
        "group-data-[variant=outline]/tabs-list:font-medium group-data-[variant=outline]/tabs-list:data-active:font-semibold group-data-[variant=outline]/tabs-list:data-active:text-foreground",
        "data-active:bg-background data-active:text-primary dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground",
        "after:absolute after:bg-primary after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:-bottom-px group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
        // Once the sliding indicator is measured it replaces the per-tab active styles.
        "group-data-[indicator=ready]/tabs-list:data-active:bg-transparent! group-data-[indicator=ready]/tabs-list:data-active:shadow-none! group-data-[indicator=ready]/tabs-list:after:opacity-0!",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 text-sm outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
