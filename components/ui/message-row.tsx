"use client"

import * as React from "react"
import { PinIcon } from "lucide-react"
import { cn } from "cn"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

/**
 * MessageRow — one conversation in an inbox list (inbox, pinned, sent, archive).
 *
 *   unread     tinted row + semibold preview/time + dot (never color alone)
 *   selected   checkbox state for bulk actions (onSelectedChange)
 *   pinned     pin toggle (onPinnedChange); omit the handler to hide the pin
 *   badges     chips after the name — application count, labels, etc.
 *
 * The whole row is clickable via a stretched link on the name; the checkbox,
 * pin and badges are separate controls layered above it (no nested
 * interactive elements), so badges can carry tooltips — e.g. ApplyPointsBadge.
 */
type MessageRowProps = Omit<React.ComponentProps<"div">, "children"> & {
  name: string
  avatarSrc?: string
  avatarFallback?: React.ReactNode
  preview: string
  time: string
  href: string
  unread?: boolean
  pinned?: boolean
  onPinnedChange?: (pinned: boolean) => void
  selected?: boolean
  onSelectedChange?: (selected: boolean) => void
  badges?: React.ReactNode
}

function MessageRow({
  name,
  avatarSrc,
  avatarFallback,
  preview,
  time,
  href,
  unread = false,
  pinned = false,
  onPinnedChange,
  selected = false,
  onSelectedChange,
  badges,
  className,
  ...props
}: MessageRowProps) {
  const fallback =
    avatarFallback ??
    name
      .split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("")

  return (
    <div
      role="listitem"
      data-slot="message-row"
      data-unread={unread || undefined}
      data-selected={selected || undefined}
      className={cn(
        "group/message relative flex items-center gap-2 border-b bg-background px-3 py-3 transition-colors hover:bg-muted data-unread:bg-secondary data-unread:hover:bg-secondary-hover data-selected:bg-accent md:gap-3 md:px-6",
        // Neutral label chips ("Follow up") sit one shade darker than the row
        // in every state, so they never vanish into the unread/hover/selected tint.
        "[&_[data-slot=badge][data-variant=neutral]]:bg-gray-200 [&_[data-slot=badge][data-variant=neutral]]:text-gray-700 hover:[&_[data-slot=badge][data-variant=neutral]]:bg-gray-300 data-unread:[&_[data-slot=badge][data-variant=neutral]]:bg-blue-100 data-unread:hover:[&_[data-slot=badge][data-variant=neutral]]:bg-blue-200 data-selected:[&_[data-slot=badge][data-variant=neutral]]:bg-blue-200 data-selected:hover:[&_[data-slot=badge][data-variant=neutral]]:bg-blue-200",
        className
      )}
      {...props}
    >
      {onSelectedChange && (
        <Checkbox
          className="z-10"
          checked={selected}
          onCheckedChange={(v) => onSelectedChange(v === true)}
          aria-label={`Select conversation with ${name}`}
        />
      )}

      {onPinnedChange && (
        <Button
          variant="ghost"
          size="icon-xs"
          aria-pressed={pinned}
          aria-label={pinned ? `Unpin ${name}` : `Pin ${name}`}
          onClick={() => onPinnedChange(!pinned)}
          className={cn(
            "relative z-10 hidden sm:inline-flex",
            pinned ? "text-primary" : "text-muted-foreground"
          )}
        >
          <PinIcon className={cn(pinned && "fill-current")} />
        </Button>
      )}

      {/* Stretched link: the name is the link, its ::after covers the row.
          Checkbox, pin and badges sit above it (relative z-10) so they stay
          separate, valid controls. */}
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <Avatar className="size-10">
          {avatarSrc && <AvatarImage src={avatarSrc} alt="" />}
          <AvatarFallback className="bg-blue-100 type-label font-semibold text-primary">
            {fallback}
          </AvatarFallback>
        </Avatar>

        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            <a
              href={href}
              className="truncate type-body font-semibold text-foreground outline-none after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-ring/20 focus-visible:after:ring-inset"
            >
              {name}
            </a>
            {badges && (
              <div className="relative z-10 flex flex-wrap items-center gap-1.5">
                {badges}
              </div>
            )}
          </div>
          <p
            className={cn(
              "truncate type-body-sm",
              unread ? "font-medium text-foreground" : "text-muted-foreground"
            )}
          >
            {unread && <span className="sr-only">Unread: </span>}
            {preview}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1.5 self-start pt-0.5">
          <span
            className={cn(
              "type-caption whitespace-nowrap",
              unread ? "font-semibold text-primary" : "text-muted-foreground"
            )}
          >
            {time}
          </span>
          {unread && (
            <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
          )}
        </div>
      </div>
    </div>
  )
}

export { MessageRow, type MessageRowProps }
