"use client"

import * as React from "react"
import { cn } from "cn"
import {
  CircleAlertIcon,
  FileTextIcon,
  ImageIcon,
  UploadIcon,
  XIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

export type FileRejection = { file: File; reason: string }

/** "1.2 MB", "340 KB" */
export function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(/\.0$/, "")} MB`
}

function matchesAccept(file: File, accept?: string) {
  if (!accept) return true
  return accept.split(",").some((raw) => {
    const a = raw.trim().toLowerCase()
    if (a.startsWith(".")) return file.name.toLowerCase().endsWith(a)
    if (a.endsWith("/*")) return file.type.startsWith(a.slice(0, -1))
    return file.type === a
  })
}

/**
 * FileUpload — pick or drop files. It only checks type and size and hands the
 * accepted files to `onFilesAdded`; uploading is up to the app. Show each file
 * below with <FileUploadItem>.
 *
 * - `variant="dropzone"` (default): dashed 12px-radius area for forms where the
 *   file is the main input (resume, ID proof).
 * - `variant="compact"`: a single outline button for attachments in dense UI.
 */
function FileUpload({
  accept,
  maxSize,
  multiple = false,
  disabled,
  variant = "dropzone",
  hint,
  onFilesAdded,
  onFilesRejected,
  className,
  id,
  "aria-invalid": ariaInvalid,
}: {
  /** Same format as <input accept>, e.g. ".pdf,.docx" or "image/*". */
  accept?: string
  /** Max size per file in bytes. */
  maxSize?: number
  multiple?: boolean
  disabled?: boolean
  variant?: "dropzone" | "compact"
  /** Line under the title, e.g. "PDF or Word, up to 5 MB". */
  hint?: React.ReactNode
  onFilesAdded?: (files: File[]) => void
  onFilesRejected?: (rejections: FileRejection[]) => void
  className?: string
  id?: string
  "aria-invalid"?: boolean
}) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = React.useState(false)

  const handle = (list: FileList | null) => {
    if (!list?.length) return
    const files = Array.from(list).slice(0, multiple ? undefined : 1)
    const ok: File[] = []
    const bad: FileRejection[] = []
    for (const f of files) {
      if (!matchesAccept(f, accept)) bad.push({ file: f, reason: "This file type isn’t allowed." })
      else if (maxSize && f.size > maxSize)
        bad.push({ file: f, reason: `This file is over ${formatFileSize(maxSize)}.` })
      else ok.push(f)
    }
    if (ok.length) onFilesAdded?.(ok)
    if (bad.length) onFilesRejected?.(bad)
  }

  const input = (
    <input
      ref={inputRef}
      id={id}
      type="file"
      className="sr-only"
      accept={accept}
      multiple={multiple}
      disabled={disabled}
      aria-invalid={ariaInvalid}
      onChange={(e) => {
        handle(e.target.files)
        e.target.value = ""
      }}
    />
  )

  if (variant === "compact") {
    return (
      <div data-slot="file-upload" className={cn("flex items-center gap-3", className)}>
        {input}
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
        >
          <UploadIcon data-icon="inline-start" />
          {multiple ? "Attach files" : "Attach a file"}
        </Button>
        {hint && <span className="type-body-sm text-muted-foreground">{hint}</span>}
      </div>
    )
  }

  return (
    <div
      data-slot="file-upload"
      data-dragging={dragging || undefined}
      data-disabled={disabled || undefined}
      aria-invalid={ariaInvalid}
      onDragOver={(e) => {
        if (disabled) return
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        if (!disabled) handle(e.dataTransfer.files)
      }}
      className={cn(
        "relative flex flex-col items-center gap-3 rounded-xl border-2 border-dashed border-field-border-hover bg-(--field-fill) px-6 py-8 text-center transition-colors duration-150",
        "hover:border-primary/50 data-dragging:border-primary data-dragging:bg-accent",
        "has-focus-visible:border-primary has-focus-visible:ring-2 has-focus-visible:ring-ring/10",
        "aria-invalid:border-destructive",
        "data-disabled:cursor-not-allowed data-disabled:border-transparent data-disabled:bg-field-disabled data-disabled:opacity-70",
        className
      )}
    >
      {input}
      <span className="inline-flex size-12 items-center justify-center rounded-full border bg-background text-primary">
        <UploadIcon className="size-5" />
      </span>
      <div className="flex flex-col gap-1">
        <p className="type-body">
          <button
            type="button"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
            className="font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:underline disabled:pointer-events-none after:absolute after:inset-0 after:rounded-xl"
          >
            {multiple ? "Choose files" : "Choose a file"}
          </button>{" "}
          or drag {multiple ? "them" : "it"} here
        </p>
        {hint && <p className="type-body-sm text-muted-foreground">{hint}</p>}
      </div>
    </div>
  )
}

/**
 * One file in the list under FileUpload. Pass `progress` (0–100) while it
 * uploads, `error` if it failed. Images can show a `previewUrl` thumbnail.
 */
function FileUploadItem({
  name,
  size,
  progress,
  error,
  previewUrl,
  onRemove,
  className,
}: {
  name: string
  size?: number
  progress?: number
  error?: string
  previewUrl?: string
  onRemove?: () => void
  className?: string
}) {
  const uploading = progress !== undefined && progress < 100 && !error
  const isImage = /\.(png|jpe?g|gif|webp|avif|svg)$/i.test(name)
  const Icon = error ? CircleAlertIcon : isImage ? ImageIcon : FileTextIcon

  return (
    <div
      data-slot="file-upload-item"
      data-invalid={error ? true : undefined}
      className={cn(
        "flex items-center gap-3 rounded-xl border bg-card p-3 data-invalid:border-destructive-border data-invalid:bg-destructive-subtle",
        className
      )}
    >
      {previewUrl && !error ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={previewUrl} alt="" className="size-10 shrink-0 rounded-lg object-cover" />
      ) : (
        <span
          className={cn(
            "inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary",
            error && "bg-background text-destructive"
          )}
        >
          <Icon className="size-5" />
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-baseline justify-between gap-3">
          <span className="truncate type-label">{name}</span>
          {size !== undefined && (
            <span className="shrink-0 type-caption text-muted-foreground tabular-nums">
              {uploading ? `${Math.round(progress!)}%` : formatFileSize(size)}
            </span>
          )}
        </div>
        {error ? (
          <span className="type-caption text-destructive">{error}</span>
        ) : uploading ? (
          <Progress value={progress} className="h-1.5" aria-label={`Uploading ${name}`} />
        ) : null}
      </div>
      {onRemove && (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          aria-label={uploading ? `Cancel ${name}` : `Remove ${name}`}
          className="text-muted-foreground"
          onClick={onRemove}
        >
          <XIcon />
        </Button>
      )}
    </div>
  )
}

export { FileUpload, FileUploadItem }
