"use client"

import * as React from "react"
import { CoinsIcon } from "lucide-react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

/**
 * ApplyPointsBadge — how many apply points a worker spent on an application.
 *
 * Workers spend apply points to apply for a job post, so points signal intent:
 * the more they spend, the more they want the role. Hover or keyboard-focus
 * the badge to see that explanation.
 */
function ApplyPointsBadge({
  points,
  className,
}: {
  points: number
  className?: string
}) {
  const label = `${points} apply point${points === 1 ? "" : "s"}`

  // Own provider so it works even if the app root has none.
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge asChild variant="info" className={cn("cursor-help", className)}>
            <button
              type="button"
              data-slot="apply-points-badge"
              aria-label={`${label}. What are apply points?`}
            >
              <CoinsIcon data-icon="inline-start" />
              {points} AP
            </button>
          </Badge>
        </TooltipTrigger>
        <TooltipContent className="max-w-64 flex-col items-start gap-1 py-2">
          <span className="font-semibold">{label}</span>
          <span>
            Workers spend apply points to apply for a job post. The more points
            they spend, the more they want this role.
          </span>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export { ApplyPointsBadge }
