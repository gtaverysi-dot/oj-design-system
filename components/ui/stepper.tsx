import * as React from "react"
import { cn } from "cn"
import { CheckIcon } from "lucide-react"

export type StepperStep = { title: string; description?: string }

/**
 * Stepper — where you are in a multi-step flow (post a job, sign up, ID
 * verification). Done steps get a check, the current step is solid blue,
 * upcoming steps are grey. Not a navigation control: pair it with Back /
 * Continue buttons.
 *
 * Numbered circles joined by a line, in either layout:
 * - `orientation`: "horizontal" (top of a form) or "vertical" (side panel).
 *   Horizontal falls back to a compact "Step 2 of 4" line under 40rem.
 * - `current` is 0-based.
 */
function Stepper({
  steps,
  current,
  orientation = "horizontal",
  showDescriptions = true,
  className,
  "aria-label": ariaLabel = "Progress",
}: {
  steps: StepperStep[]
  current: number
  orientation?: "horizontal" | "vertical"
  showDescriptions?: boolean
  className?: string
  "aria-label"?: string
}) {
  const state = (i: number) =>
    i < current ? "complete" : i === current ? "current" : "upcoming"
  const now = steps[Math.min(current, steps.length - 1)]

  const mobileSummary = orientation === "horizontal" && (
    <p className="type-body-sm text-muted-foreground sm:hidden">
      Step {Math.min(current + 1, steps.length)} of {steps.length}
      {now && (
        <>
          {" · "}
          <span className="font-medium text-foreground">{now.title}</span>
        </>
      )}
    </p>
  )

  return (
    <nav aria-label={ariaLabel} className={cn("flex flex-col gap-3", className)}>
      <ol
        className={cn(
          "flex",
          orientation === "vertical" ? "flex-col" : "items-start max-sm:hidden"
        )}
      >
        {steps.map((s, i) => {
          const last = i === steps.length - 1
          return (
            <li
              key={s.title}
              data-state={state(i)}
              aria-current={i === current ? "step" : undefined}
              className={cn(
                "group/step relative flex gap-3",
                orientation === "vertical" ? "pb-8 last:pb-0" : "flex-1 flex-col last:flex-none"
              )}
            >
              <div
                className={cn(
                  "flex items-center",
                  orientation === "vertical" && "flex-col self-stretch"
                )}
              >
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-border bg-background type-label text-muted-foreground tabular-nums transition-colors duration-200 group-data-[state=complete]/step:border-primary group-data-[state=complete]/step:bg-primary group-data-[state=complete]/step:text-primary-foreground group-data-[state=current]/step:border-primary group-data-[state=current]/step:text-primary">
                  {i < current ? (
                    <>
                      <CheckIcon className="size-4" strokeWidth={3} />
                      <span className="sr-only">Done:</span>
                    </>
                  ) : (
                    i + 1
                  )}
                </span>
                {!last && (
                  <span
                    aria-hidden
                    className={cn(
                      "bg-border transition-colors duration-200 group-data-[state=complete]/step:bg-primary",
                      orientation === "vertical"
                        ? "absolute top-10 bottom-2 left-[15px] w-0.5"
                        : "mx-2 h-0.5 flex-1"
                    )}
                  />
                )}
              </div>
              <StepText
                step={s}
                i={i}
                showDescriptions={showDescriptions}
                className={orientation === "horizontal" ? "pr-6" : "pt-1"}
              />
            </li>
          )
        })}
      </ol>
      {mobileSummary}
    </nav>
  )
}

function StepText({
  step,
  showDescriptions,
  className,
}: {
  step: StepperStep
  i: number
  showDescriptions: boolean
  className?: string
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-0.5", className)}>
      <span className="type-label text-muted-foreground group-data-[state=complete]/step:text-foreground group-data-[state=current]/step:text-foreground">
        {step.title}
      </span>
      {showDescriptions && step.description && (
        <span className="type-caption text-muted-foreground">{step.description}</span>
      )}
    </div>
  )
}

export { Stepper }
