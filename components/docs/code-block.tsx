"use client"

import * as React from "react"
import { CheckIcon, CodeIcon, CopyIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = React.useState(false)

  return (
    <div className="relative border-t bg-gray-50">
      <pre className="overflow-x-auto p-4 pr-14 font-mono text-[13px] leading-5 text-gray-800">
        <code>{code.trim()}</code>
      </pre>
      <Button
        variant="ghost"
        size="icon-xs"
        className="absolute top-2 right-2 text-muted-foreground"
        aria-label={copied ? "Copied" : "Copy code"}
        onClick={() => {
          navigator.clipboard.writeText(code.trim())
          setCopied(true)
          setTimeout(() => setCopied(false), 1500)
        }}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </Button>
    </div>
  )
}

/** A code icon in a slim bar; the snippet only shows once it's toggled on. */
export function CodeToggle({ code }: { code: string }) {
  const [open, setOpen] = React.useState(false)
  const id = React.useId()

  return (
    <>
      <div className="flex justify-end border-t bg-background px-2 py-1">
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label={open ? "Hide code" : "Show code"}
          title={open ? "Hide code" : "Show code"}
          aria-expanded={open}
          aria-controls={id}
          className={cn(
            "text-muted-foreground",
            open && "bg-secondary text-secondary-foreground"
          )}
          onClick={() => setOpen((o) => !o)}
        >
          <CodeIcon />
        </Button>
      </div>
      {open && (
        <div id={id}>
          <CodeBlock code={code} />
        </div>
      )}
    </>
  )
}
