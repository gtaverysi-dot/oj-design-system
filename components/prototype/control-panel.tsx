"use client"

import * as React from "react"
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CheckIcon,
  PanelRightCloseIcon,
  PanelRightOpenIcon,
  RotateCcwIcon,
} from "lucide-react"
import { cn } from "cn"

import {
  flows,
  journeys,
  pages,
  type JourneyId,
  type Option,
} from "@/components/prototype/flows"
import { useProto, type Plan } from "@/components/prototype/store"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

/* -------------------------------------------------------------------------- */
/* Pieces                                                                     */
/* -------------------------------------------------------------------------- */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="type-caption font-semibold tracking-wider text-muted-foreground uppercase">
      {children}
    </span>
  )
}

function OptionTabs({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: Option[]
  value: string
  onChange: (key: string) => void
}) {
  const note = options.find((o) => o.key === value)?.note
  return (
    <div className="flex flex-col gap-2">
      <SectionLabel>{label}</SectionLabel>
      <Tabs value={value} onValueChange={onChange}>
        <TabsList
          aria-label={label}
          className="w-full flex-wrap justify-start group-data-horizontal/tabs:h-auto"
        >
          {options.map((o) => (
            <TabsTrigger key={o.key} value={o.key} className="h-10 flex-none">
              {o.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      {note && <p className="type-caption text-muted-foreground">{note}</p>}
    </div>
  )
}

function StepMarker({
  state,
  n,
}: {
  state: "done" | "current" | "next"
  n: number
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-6 shrink-0 items-center justify-center rounded-full type-caption font-semibold",
        state === "current" && "bg-primary text-primary-foreground",
        state === "done" && "bg-blue-100 text-primary",
        state === "next" && "border border-gray-300 text-muted-foreground"
      )}
    >
      {state === "done" ? <CheckIcon className="size-3.5" /> : n}
    </span>
  )
}

/* -------------------------------------------------------------------------- */
/* Panel body                                                                 */
/* -------------------------------------------------------------------------- */

function PanelBody({
  onCollapse,
  inSheet = false,
}: {
  onCollapse?: () => void
  inSheet?: boolean
}) {
  const p = useProto()
  const [journey, setJourney] = React.useState<JourneyId>(p.flow.journey)
  React.useEffect(() => setJourney(p.flow.journey), [p.flow.journey])
  const meta = pages[p.page]
  const journeyFlows = flows.filter((f) => f.journey === journey)
  // At the end of a flow, offer the next flow in the same journey.
  const nextFlow = flows.find(
    (f, i) => i > flows.indexOf(p.flow) && f.journey === p.flow.journey
  )

  return (
    <div className="flex h-full flex-col">
      <div
        className={cn(
          "flex items-center justify-between gap-2 border-b px-4 py-3",
          inSheet && "pr-12"
        )}
      >
        <div className="flex flex-col">
          <span className="type-h6">OJPH prototype</span>
          <span className="type-caption text-muted-foreground">
            User journeys, built from the design system
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-sm" asChild>
            <a href="/" aria-label="Back to the design system docs">
              <BookOpenIcon />
            </a>
          </Button>
          {onCollapse && (
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Hide control panel"
              onClick={onCollapse}
            >
              <PanelRightCloseIcon />
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-4 py-4">
        {/* This page — first, since switching layouts is the point of a review */}
        {(meta.variations || meta.states) && (
          <>
            <div className="flex flex-col gap-4 rounded-xl border border-primary/20 bg-secondary p-3">
              <div className="flex flex-col gap-0.5">
                <SectionLabel>This page</SectionLabel>
                <span className="type-label">{meta.title}</span>
              </div>
              {meta.variations && (
                <OptionTabs
                  label="Layout options"
                  options={meta.variations}
                  value={p.variation()}
                  onChange={(k) => p.setVariation(k)}
                />
              )}
              {meta.states && (
                <OptionTabs
                  label="Data state"
                  options={meta.states}
                  value={p.pageState()}
                  onChange={(k) => p.setPageState(k)}
                />
              )}
            </div>
            <Separator />
          </>
        )}

        {/* Where you are */}
        <div className="flex flex-col gap-3">
          <SectionLabel>Flows</SectionLabel>
          <Select value={journey} onValueChange={(v) => setJourney(v as JourneyId)}>
            <SelectTrigger aria-label="Journey" className="w-full" data-density="compact">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {journeys.map((j) => (
                  <SelectItem key={j.id} value={j.id}>
                    {j.label} · {flows.filter((f) => f.journey === j.id).length} flows
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <ul className="flex flex-col gap-2">
            {journeyFlows.map((f) => {
              const current = f.id === p.flow.id
              return (
                <li key={f.id}>
                  <div
                    className={cn(
                      "flex flex-col gap-3 rounded-xl border p-3",
                      current
                        ? "border-primary/30 bg-secondary"
                        : "bg-background"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => p.goTo(f.id, current ? p.stepIndex : 0)}
                      aria-current={current ? "true" : undefined}
                      className="flex flex-col items-start gap-0.5 rounded-lg text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/20"
                    >
                      <span className="flex w-full items-center justify-between gap-2">
                        <span
                          className={cn(
                            "type-label",
                            current && "text-primary"
                          )}
                        >
                          {f.title}
                        </span>
                        <Badge variant="neutral" className="shrink-0">
                          {f.steps.length} steps
                        </Badge>
                      </span>
                      <span className="type-caption text-muted-foreground">
                        {f.summary}
                      </span>
                    </button>

                    {current && (
                      <ol className="flex flex-col gap-1">
                        {f.steps.map((st, i) => {
                          const state =
                            i < p.stepIndex
                              ? "done"
                              : i === p.stepIndex
                                ? "current"
                                : "next"
                          return (
                            <li key={i}>
                              <button
                                type="button"
                                onClick={() => p.goTo(f.id, i)}
                                aria-current={
                                  state === "current" ? "step" : undefined
                                }
                                className={cn(
                                  "flex w-full items-start gap-3 rounded-lg px-2 py-2 text-left transition-colors outline-none hover:bg-background focus-visible:ring-2 focus-visible:ring-ring/20",
                                  state === "current" &&
                                    "bg-background shadow-sm"
                                )}
                              >
                                <StepMarker state={state} n={i + 1} />
                                <span className="flex min-w-0 flex-col gap-0.5">
                                  <span
                                    className={cn(
                                      "type-body-sm font-medium",
                                      state === "current" &&
                                        "font-semibold text-primary"
                                    )}
                                  >
                                    {st.label}
                                  </span>
                                  {state === "current" && (
                                    <span className="type-caption text-muted-foreground">
                                      {st.note}
                                    </span>
                                  )}
                                </span>
                              </button>
                            </li>
                          )
                        })}
                      </ol>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Scenario */}
        <Separator />
        <div className="flex flex-col gap-3">
          <SectionLabel>Scenario</SectionLabel>
          {meta.audience === "employer" && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="proto-plan">Employer plan</Label>
              <Select
                value={p.plan}
                onValueChange={(v) => p.setPlan(v as Plan)}
              >
                <SelectTrigger
                  id="proto-plan"
                  className="w-full"
                  data-density="compact"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="free">Free</SelectItem>
                    <SelectItem value="pro">Pro</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              <p className="type-caption text-muted-foreground">
                Free hides worker names and contact details. Paying at checkout
                upgrades it.
              </p>
            </div>
          )}
          <Button
            variant="outline"
            size="sm"
            className="w-fit"
            onClick={p.reset}
          >
            <RotateCcwIcon data-icon="inline-start" />
            Reset prototype data
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t px-4 py-3">
        <Button
          variant="outline"
          size="sm"
          onClick={p.back}
          disabled={!p.hasPrev}
        >
          <ArrowLeftIcon data-icon="inline-start" />
          Back
        </Button>
        <span className="type-caption text-muted-foreground" aria-live="polite">
          Step {p.stepIndex + 1} of {p.flow.steps.length}
        </span>
        {p.hasNext || !nextFlow ? (
          <Button size="sm" onClick={() => p.proceed()} disabled={!p.hasNext}>
            Next
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        ) : (
          <Button size="sm" onClick={() => p.goTo(nextFlow.id, 0)}>
            Next flow
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Panel                                                                      */
/* -------------------------------------------------------------------------- */

function useWide() {
  const [wide, setWide] = React.useState(true)
  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)")
    const update = () => setWide(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])
  return wide
}

/** "[" and "]" step through the flow when you're not typing. */
function useStepKeys() {
  const p = useProto()
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.target instanceof Element)) return
      const t = e.target
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (
        t.closest(
          "input, textarea, select, [contenteditable=true], [role=dialog], [role=menu], [role=listbox]"
        )
      )
        return
      if (e.key === "]" && p.hasNext) p.proceed()
      if (e.key === "[" && p.hasPrev) p.back()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [p])
}

export function ControlPanel({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const p = useProto()
  const wide = useWide()
  useStepKeys()
  if (!p.ready) return null

  const pill = (
    <div className="fixed right-4 bottom-4 z-50 flex items-center gap-1 rounded-xl border bg-background p-1.5 shadow-lg">
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Previous step"
        onClick={p.back}
        disabled={!p.hasPrev}
      >
        <ArrowLeftIcon />
      </Button>
      <button
        type="button"
        onClick={() => onOpenChange(true)}
        className="flex flex-col items-start rounded-lg px-2 py-1 text-left outline-none hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring/20"
      >
        <span className="type-caption text-muted-foreground">
          Step {p.stepIndex + 1} of {p.flow.steps.length}
        </span>
        <span className="max-w-56 truncate type-label">
          {p.flow.steps[p.stepIndex].label}
        </span>
      </button>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Next step"
        onClick={() => p.proceed()}
        disabled={!p.hasNext}
      >
        <ArrowRightIcon />
      </Button>
      <Separator
        orientation="vertical"
        className="h-6 data-vertical:self-center"
      />
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Show control panel"
        onClick={() => onOpenChange(true)}
      >
        <PanelRightOpenIcon />
      </Button>
    </div>
  )

  if (!wide) {
    return (
      <>
        {pill}
        <Sheet open={open} onOpenChange={onOpenChange}>
          <SheetContent
            side="right"
            className="gap-0 p-0 data-[side=right]:w-[22rem] data-[side=right]:max-w-[calc(100vw-2rem)]"
          >
            <SheetHeader className="sr-only">
              <SheetTitle>Prototype control panel</SheetTitle>
              <SheetDescription>
                Pick a flow, step, layout option or scenario.
              </SheetDescription>
            </SheetHeader>
            <PanelBody inSheet />
          </SheetContent>
        </Sheet>
      </>
    )
  }

  if (!open) return pill

  return (
    <aside
      aria-label="Prototype control panel"
      className="fixed top-0 right-0 z-40 h-svh w-80 border-l bg-background"
    >
      <PanelBody onCollapse={() => onOpenChange(false)} />
    </aside>
  )
}
