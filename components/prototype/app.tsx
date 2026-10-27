"use client"

import * as React from "react"
import { cn } from "cn"

import { ControlPanel } from "@/components/prototype/control-panel"
import { pageComponents } from "@/components/prototype/pages"
import { ProtoProvider, useProto } from "@/components/prototype/store"
import { Toaster } from "@/components/ui/sonner"

function CurrentPage() {
  const { page, flow, stepIndex, ready } = useProto()
  if (!ready) return null
  const Page = pageComponents[page]
  // Remount per step so local page state (forms, open dialogs) starts fresh.
  return <Page key={`${flow.id}:${stepIndex}`} />
}

/**
 * Clear of the panel when it's open, above the pill when it isn't. Thread pages keep toasts
 * above their composer (Send sits at the bottom of the frame).
 */
function ProtoToaster({ panelOpen }: { panelOpen: boolean }) {
  const { page } = useProto()
  const thread = page === "message-thread" || page === "worker-thread"
  const bottom = thread ? 120 : panelOpen ? 24 : 88
  return (
    <Toaster
      offset={panelOpen ? { right: 336, bottom } : { right: 16, bottom: Math.max(bottom, 88) }}
      mobileOffset={{ bottom: thread ? 160 : 88 }}
    />
  )
}

export function PrototypeApp() {
  const [open, setOpen] = React.useState(true)
  React.useEffect(() => {
    // Start collapsed on screens too narrow to share with the panel, and collapse when the
    // window narrows past the side-by-side breakpoint (otherwise the panel turns into a modal sheet).
    if (window.innerWidth < 1280) setOpen(false)
    const narrow = window.matchMedia("(max-width: 1023.98px)")
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpen(false)
    narrow.addEventListener("change", onChange)
    return () => narrow.removeEventListener("change", onChange)
  }, [])
  return (
    <ProtoProvider>
      {/*
        Whenever the floating step pill shows (panel collapsed, at any width), the page keeps
        `--proto-pill` free at the bottom so it never covers the last CTA or a thread's Send.
        The page itself is one screen tall at most (the shell's min height gives that room back),
        and full-height frames (threads) subtract the same variable.
      */}
      <div
        id="proto-page"
        className={cn(
          "min-h-svh pb-(--proto-pill) transition-[padding] [--proto-pill:5rem] *:min-h-[calc(100svh-var(--proto-pill))] [&>*>[data-slot=sidebar-wrapper]]:min-h-[calc(100svh-var(--proto-pill))]",
          open && "lg:pr-80 lg:[--proto-pill:0px]"
        )}
      >
        <CurrentPage />
      </div>
      <ControlPanel open={open} onOpenChange={setOpen} />
      <ProtoToaster panelOpen={open} />
    </ProtoProvider>
  )
}
