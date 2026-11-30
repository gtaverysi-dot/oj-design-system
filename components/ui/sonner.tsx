"use client"

import { Toaster as Sonner, type ToasterProps } from "sonner"
import { cn } from "cn"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

const toastButton = cn(
  "h-8! shrink-0 rounded-lg! bg-transparent! px-3! font-sans text-sm! font-semibold!",
  "transition-colors hover:bg-current/10! active:bg-current/15!",
  "focus-visible:shadow-none! focus-visible:ring-2! focus-visible:ring-current/30!",
  // Neutral toasts (no data-type) are dark text on white: the action is brand
  // blue. Typed toasts take their own tone.
  "text-primary! in-data-type:text-current!"
)

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      richColors
      className="toaster group"
      icons={{
        success: (
          <CircleCheckIcon className="size-4" />
        ),
        info: (
          <InfoIcon className="size-4" />
        ),
        warning: (
          <TriangleAlertIcon className="size-4" />
        ),
        error: (
          <OctagonXIcon className="size-4" />
        ),
        loading: (
          <Loader2Icon className="size-4 animate-spin" />
        ),
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius-xl)",
          "--success-bg": "var(--success-subtle)",
          "--success-text": "var(--success)",
          "--success-border": "var(--success-border)",
          "--error-bg": "var(--destructive-subtle)",
          "--error-text": "var(--destructive)",
          "--error-border": "var(--destructive-border)",
          "--warning-bg": "var(--warning-subtle)",
          "--warning-text": "var(--warning)",
          "--warning-border": "var(--warning-border)",
          "--info-bg": "var(--info-subtle)",
          "--info-text": "var(--info)",
          "--info-border": "var(--info-border)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "cn-toast font-sans shadow-4!",
          // Sonner's default action is a black pill. OJPH: a small ghost button
          // (32px, 8px radius) in the toast's own tone — blue on neutral toasts,
          // green/red/amber/blue on success/error/warning/info. `!` beats Sonner's
          // attribute selectors.
          actionButton: toastButton,
          cancelButton: cn(toastButton, "font-medium! text-muted-foreground! in-data-type:text-current!"),
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
