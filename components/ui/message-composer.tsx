"use client"

import * as React from "react"
import {
  BoldIcon,
  CodeIcon,
  HeadingIcon,
  IndentIncreaseIcon,
  ItalicIcon,
  ListIcon,
  ListOrderedIcon,
  QuoteIcon,
  Redo2Icon,
  SendIcon,
  Undo2Icon,
} from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { Separator } from "@/components/ui/separator"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

/**
 * MessageComposer — reply box with a Markdown formatting toolbar.
 *
 * Toolbar buttons insert Markdown at the cursor (**bold**, _italic_, `code`,
 * "> " quotes, "- " / "1. " lists, "## " headings). Edits go through the
 * browser's own undo stack, so Undo/Redo and Ctrl/⌘+Z work. Ctrl/⌘+Enter sends.
 * Swap in a rich-text editor later without changing the surface.
 */
function MessageComposer({
  onSend,
  placeholder = "Write a reply…",
  sendLabel = "Send message",
  label = "Reply",
  className,
}: {
  onSend: (text: string) => void
  placeholder?: string
  sendLabel?: string
  label?: string
  className?: string
}) {
  const ref = React.useRef<HTMLTextAreaElement>(null)
  const [value, setValue] = React.useState("")

  // execCommand("insertText") keeps edits on the native undo stack.
  const insert = (text: string) => {
    ref.current?.focus()
    document.execCommand("insertText", false, text)
  }

  const wrap = (before: string, after = before, fallback = "text") => {
    const ta = ref.current
    if (!ta) return
    const { selectionStart: s, selectionEnd: e } = ta
    const selected = ta.value.slice(s, e) || fallback
    insert(before + selected + after)
    // Re-select the wrapped text so the user can keep typing over it.
    ta.setSelectionRange(s + before.length, s + before.length + selected.length)
  }

  const prefixLine = (prefix: string) => {
    const ta = ref.current
    if (!ta) return
    const lineStart = ta.value.lastIndexOf("\n", ta.selectionStart - 1) + 1
    ta.focus()
    ta.setSelectionRange(lineStart, lineStart)
    insert(prefix)
  }

  const send = () => {
    const text = value.trim()
    if (!text) return
    onSend(text)
    setValue("")
  }

  const tools: {
    label: string
    icon: React.ComponentType
    run: () => void
  }[][] = [
    [
      { label: "Bold", icon: BoldIcon, run: () => wrap("**") },
      { label: "Italic", icon: ItalicIcon, run: () => wrap("_") },
    ],
    [
      { label: "Heading", icon: HeadingIcon, run: () => prefixLine("## ") },
      { label: "Quote", icon: QuoteIcon, run: () => prefixLine("> ") },
      { label: "Code", icon: CodeIcon, run: () => wrap("`", "`", "code") },
      { label: "Bulleted list", icon: ListIcon, run: () => prefixLine("- ") },
      { label: "Numbered list", icon: ListOrderedIcon, run: () => prefixLine("1. ") },
      { label: "Indent", icon: IndentIncreaseIcon, run: () => prefixLine("  ") },
    ],
  ]

  const toolButton = (t: (typeof tools)[number][number]) => (
    <Tooltip key={t.label}>
      <TooltipTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          aria-label={t.label}
          className="text-muted-foreground hover:text-foreground"
          // Keep the textarea's selection when clicking a tool.
          onMouseDown={(e) => e.preventDefault()}
          onClick={t.run}
        >
          <t.icon />
        </Button>
      </TooltipTrigger>
      <TooltipContent>{t.label}</TooltipContent>
    </Tooltip>
  )

  return (
    <form
      data-slot="message-composer"
      className={cn("w-full", className)}
      onSubmit={(e) => {
        e.preventDefault()
        send()
      }}
    >
      <TooltipProvider>
        <InputGroup>
          <InputGroupAddon
            align="block-start"
            role="toolbar"
            aria-label="Formatting"
            className="flex-wrap gap-1 border-b py-2 [.border-b]:pb-2"
          >
            {tools.map((group, i) => (
              <React.Fragment key={i}>
                {i > 0 && <Separator orientation="vertical" className="mx-1 h-5" />}
                {group.map(toolButton)}
              </React.Fragment>
            ))}
            <div className="ml-auto flex gap-1">
              {toolButton({ label: "Undo", icon: Undo2Icon, run: () => { ref.current?.focus(); document.execCommand("undo") } })}
              {toolButton({ label: "Redo", icon: Redo2Icon, run: () => { ref.current?.focus(); document.execCommand("redo") } })}
            </div>
          </InputGroupAddon>

          <InputGroupTextarea
            ref={ref}
            aria-label={label}
            placeholder={placeholder}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                send()
              }
            }}
            className="min-h-24 py-3"
          />

          <InputGroupAddon align="block-end" className="justify-between gap-3">
            <span className="hidden type-caption text-muted-foreground sm:inline">
              Markdown supported · Ctrl/⌘ + Enter to send
            </span>
            <Button type="submit" size="sm" disabled={!value.trim()} className="ml-auto">
              <SendIcon data-icon="inline-start" />
              {sendLabel}
            </Button>
          </InputGroupAddon>
        </InputGroup>
      </TooltipProvider>
    </form>
  )
}

export { MessageComposer }
