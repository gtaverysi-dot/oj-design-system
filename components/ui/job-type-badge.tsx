import * as React from "react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"

/**
 * JobTypeBadge — employment type on job cards and job posts, one color each
 * so types can be told apart while scanning a list:
 *
 *   Full-time  blue
 *   Part-time  green
 *   Gig        amber
 *
 * Soft fill, no border — status badges (Active, Hired…) keep the bordered
 * look, so a type never reads as a state. Any other value falls back to gray.
 */
const jobTypeStyles: Record<string, string> = {
  fulltime: "bg-blue-100 text-blue-700",
  parttime: "bg-green-100 text-green-800",
  gig: "bg-amber-100 text-amber-700",
}

function JobTypeBadge({
  type,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Badge>, "variant" | "children"> & {
  type: string
}) {
  const key = type.toLowerCase().replace(/[^a-z]/g, "")
  return (
    <Badge
      variant="neutral"
      data-slot="job-type-badge"
      data-type={key}
      className={cn(jobTypeStyles[key], className)}
      {...props}
    >
      {type}
    </Badge>
  )
}

export { JobTypeBadge }
