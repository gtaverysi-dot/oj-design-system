"use client"

import * as React from "react"
import { BookmarkIcon } from "lucide-react"
import { cn } from "cn"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { JobTypeBadge } from "@/components/ui/job-type-badge"

/**
 * JobListingCard — one job in the jobseeker's search results.
 *
 * The whole card opens the job (stretched link on the title); Save sits above
 * it as its own toggle. Salary is the most important fact after the title, so
 * it gets the weight — skills stay quiet, and the type pill is color-coded
 * (JobTypeBadge: Full-time blue, Part-time green, Gig amber). Rows sit on one
 * even 8px rhythm inside 24px padding.
 *
 *   posted                  "YYYY-MM-DD HH:mm:ss" — the card adds "Posted on";
 *                           never a relative time ("3 hours ago")
 *   isNew                   "New" pill next to the title
 *   saved / onSavedChange   bookmark toggle (aria-pressed)
 *   onOpen                  optional click handler for client-side routing
 *
 * Below the @md container width the employer and the date stack on two lines.
 */
type JobListingCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: string
  href: string
  employer: string
  type: string
  salary: string
  posted: string
  excerpt: string
  skills: string[]
  isNew?: boolean
  saved?: boolean
  onSavedChange?: (saved: boolean) => void
  onOpen?: (event: React.MouseEvent<HTMLAnchorElement>) => void
}

const MAX_SKILLS = 4

function JobListingCard({
  title,
  href,
  employer,
  type,
  salary,
  posted,
  excerpt,
  skills,
  isNew = false,
  saved = false,
  onSavedChange,
  onOpen,
  className,
  ...props
}: JobListingCardProps) {
  const initials = employer
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")

  return (
    <Card
      data-slot="job-listing-card"
      className={cn(
        "@container/job relative gap-2 p-6 transition-colors hover:border-primary/30",
        className
      )}
      {...props}
    >
      <div className="flex items-start gap-4">
        <Avatar className="hidden size-12 rounded-xl after:rounded-xl @md/job:flex">
          <AvatarFallback className="rounded-xl bg-blue-100 type-label font-semibold text-primary">
            {initials}
          </AvatarFallback>
        </Avatar>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="type-h5">
              <a
                href={href}
                onClick={onOpen}
                className="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-ring/20"
              >
                {title}
              </a>
            </h3>
            {isNew && <Badge variant="info">New</Badge>}
          </div>
          {/* Narrow cards stack employer and date (no separator to dangle at a line end). */}
          <p className="flex flex-col type-body-sm text-muted-foreground @md/job:flex-row @md/job:flex-wrap @md/job:items-center @md/job:gap-x-1.5">
            <span>{employer}</span>
            <span aria-hidden="true" className="hidden @md/job:inline">
              ·
            </span>
            <span>Posted on {posted}</span>
          </p>
        </div>

        {onSavedChange && (
          <Button
            variant="ghost"
            size="icon-sm"
            aria-pressed={saved}
            aria-label={saved ? `Remove ${title} from saved jobs` : `Save ${title}`}
            onClick={() => onSavedChange(!saved)}
            className={cn("relative z-10 -mt-1 -mr-2", saved ? "text-primary" : "text-muted-foreground")}
          >
            <BookmarkIcon className={cn(saved && "fill-current")} />
          </Button>
        )}
      </div>

      <>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="type-body font-semibold text-foreground">{salary}</span>
          <JobTypeBadge type={type} />
        </div>
        <p className="line-clamp-2 type-body-sm text-muted-foreground">{excerpt}</p>
        <ul className="flex flex-wrap gap-1.5" aria-label="Skills">
          {skills.slice(0, MAX_SKILLS).map((s) => (
            <li key={s}>
              <Badge variant="neutral">{s}</Badge>
            </li>
          ))}
          {skills.length > MAX_SKILLS && (
            <li>
              <Badge variant="outline">+{skills.length - MAX_SKILLS} more</Badge>
            </li>
          )}
        </ul>
      </>
    </Card>
  )
}

export { JobListingCard, type JobListingCardProps }
