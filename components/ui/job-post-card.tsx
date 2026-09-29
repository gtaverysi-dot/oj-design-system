"use client"

import * as React from "react"
import { ChevronDownIcon, MoreHorizontalIcon } from "lucide-react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

/**
 * JobPostCard — one of the employer's job posts (dashboard, job posts list).
 *
 *   status            active | paused | archived. With onStatusChange the badge
 *                     becomes a dropdown to switch status.
 *   newApplications   unread applications — shown as a red count on the CTA
 *   menu              DropdownMenuItem elements for the ••• menu (edit, delete…)
 */
type JobPostStatus = "active" | "paused" | "archived"

const statusMeta: Record<
  JobPostStatus,
  { label: string; variant: "success" | "warning" | "neutral" }
> = {
  active: { label: "Active", variant: "success" },
  paused: { label: "Paused", variant: "warning" },
  archived: { label: "Archived", variant: "neutral" },
}

type JobPostCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: string
  status: JobPostStatus
  onStatusChange?: (status: JobPostStatus) => void
  applicants: number
  hits: number
  postedOn: string
  newApplications?: number
  applicationsHref: string
  menu?: React.ReactNode
}

function plural(n: number, word: string) {
  return `${n.toLocaleString()} ${word}${n === 1 ? "" : "s"}`
}

function JobPostCard({
  title,
  status,
  onStatusChange,
  applicants,
  hits,
  postedOn,
  newApplications = 0,
  applicationsHref,
  menu,
  className,
  ...props
}: JobPostCardProps) {
  const meta = statusMeta[status]

  return (
    <Card
      size="sm"
      data-slot="job-post-card"
      className={cn("h-full", className)}
      {...props}
    >
      <CardHeader className="gap-3">
        {onStatusChange ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Badge asChild variant={meta.variant}>
                <button type="button" aria-label={`Status: ${meta.label}. Change status`}>
                  {meta.label}
                  <ChevronDownIcon data-icon="inline-end" />
                </button>
              </Badge>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuRadioGroup
                value={status}
                onValueChange={(v) => onStatusChange(v as JobPostStatus)}
              >
                {(Object.keys(statusMeta) as JobPostStatus[]).map((s) => (
                  <DropdownMenuRadioItem key={s} value={s}>
                    {statusMeta[s].label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Badge variant={meta.variant}>{meta.label}</Badge>
        )}

        <CardTitle className="line-clamp-2">{title}</CardTitle>

        {menu && (
          <CardAction>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Job post actions"
                  className="text-muted-foreground"
                >
                  <MoreHorizontalIcon />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>{menu}</DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardAction>
        )}
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{plural(applicants, "applicant")}</Badge>
          <Badge variant="secondary">{plural(hits, "hit")}</Badge>
        </div>
        <p className="type-caption text-muted-foreground">Posted {postedOn}</p>
      </CardContent>

      <CardFooter className="mt-auto">
        <Button variant="secondary" className="w-full" asChild>
          <a href={applicationsHref}>
            View applications
            {newApplications > 0 && (
              <Badge variant="count">
                {newApplications}
                <span className="sr-only"> new</span>
              </Badge>
            )}
          </a>
        </Button>
      </CardFooter>
    </Card>
  )
}

export { JobPostCard, type JobPostCardProps, type JobPostStatus }
