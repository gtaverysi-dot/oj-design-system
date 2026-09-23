"use client"

import * as React from "react"
import { BadgeCheckIcon, BookmarkIcon, CheckIcon, ClockIcon } from "lucide-react"
import { cn } from "cn"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

/**
 * JobListingCard — one job in the jobseeker's search results.
 *
 * The whole card opens the job (stretched link on the title); Save sits above
 * it as its own toggle. Salary is the most important fact after the title, so
 * it gets the weight — type, hours and skills stay quiet.
 *
 *   saved / onSavedChange   bookmark toggle (aria-pressed)
 *   applied                 shows an "Applied" badge instead of "New"
 *   onOpen                  optional click handler for client-side routing
 */
type JobListingCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: string
  href: string
  employer: string
  employerVerified?: boolean
  type: string
  salary: string
  hours?: string
  posted: string
  excerpt: string
  skills: string[]
  isNew?: boolean
  applied?: boolean
  saved?: boolean
  onSavedChange?: (saved: boolean) => void
  onOpen?: (event: React.MouseEvent<HTMLAnchorElement>) => void
}

const MAX_SKILLS = 4

function JobListingCard({
  title,
  href,
  employer,
  employerVerified = false,
  type,
  salary,
  hours,
  posted,
  excerpt,
  skills,
  isNew = false,
  applied = false,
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
        "@container/job relative gap-4 transition-colors hover:border-primary/30",
        className
      )}
      {...props}
    >
      <div className="flex items-start gap-4 px-(--card-spacing)">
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
            {applied ? (
              <Badge variant="success">
                <CheckIcon data-icon="inline-start" />
                Applied
              </Badge>
            ) : isNew ? (
              <Badge variant="info">New</Badge>
            ) : null}
          </div>
          <p className="flex flex-wrap items-center gap-x-1.5 type-body-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              {employer}
              {employerVerified && (
                <BadgeCheckIcon aria-label="Verified employer" className="size-4 text-primary" />
              )}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <ClockIcon aria-hidden="true" className="size-3.5" />
              {posted}
            </span>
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

      <div className="flex flex-col gap-3 px-(--card-spacing)">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="type-body font-semibold text-foreground">{salary}</span>
          <Badge variant="secondary">{type}</Badge>
          {hours && <span className="type-body-sm text-muted-foreground">{hours}</span>}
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
      </div>
    </Card>
  )
}

export { JobListingCard, type JobListingCardProps }
