"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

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
