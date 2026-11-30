"use client"

import * as React from "react"
import {
  BadgeCheckIcon,
  BookmarkIcon,
  CheckIcon,
  ChevronDownIcon,
  PlusIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  XIcon,
} from "lucide-react"
import { cn } from "cn"

import {
  JobFilters,
  JobPostView,
  JobSearchScreen,
  activeChips,
  emptyFilters,
  initials,
  jobs,
  skillFilters,
  type Filters,
  type Job,
} from "@/components/docs/screens/job-search"
import { longDate } from "@/components/prototype/format"
import { JobseekerShell } from "@/components/prototype/shells"
import { useProto } from "@/components/prototype/store"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Field, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { Illustration } from "@/components/ui/illustration"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { JobListingCard } from "@/components/ui/job-listing-card"
import { JobTypeBadge } from "@/components/ui/job-type-badge"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

/* -------------------------------------------------------------------------- */
/* Shared search logic                                                        */
/* -------------------------------------------------------------------------- */

type Applied = Record<string, number>

/** The job seeds' "2026-09-25 17:03:28" → "Sep 25, 2026" (the prototype's one absolute-date style). */
const formatPosted = longDate

const GRID_STEP = 6

/** Same rules as the docs JobSearchScreen, so every layout finds the same jobs. */
function matches(j: Job, f: Filters, applied: Applied) {
  const k = f.keyword.toLowerCase()
  if (k && !`${j.title} ${j.employer} ${j.skills.join(" ")}`.toLowerCase().includes(k)) return false
  if (f.types.length && !f.types.includes(j.type)) return false
  if (f.minSalary !== "any" && j.salaryMonthly < Number(f.minSalary)) return false
  if (f.posted !== "any" && j.postedDays > Number(f.posted)) return false
  if (f.skills.length && !f.skills.some((s) => j.skills.includes(s))) return false
  if (f.hideApplied && applied[j.id]) return false
  return true
}

function search(f: Filters, sort: string, applied: Applied) {
  return jobs
    .filter((j) => matches(j, f, applied))
    .sort((a, b) => (sort === "pay" ? b.salaryMonthly - a.salaryMonthly : a.postedDays - b.postedDays))
}

const count = (f: Filters, applied: Applied) => jobs.filter((j) => matches(j, f, applied)).length

/** Filters, the typed-but-not-submitted keyword, sort and page — one per layout. */
function useJobSearch() {
  const p = useProto()
  const [filters, setFilters] = React.useState<Filters>(emptyFilters)
  const [draft, setDraft] = React.useState("")
  const [sort, setSort] = React.useState("recent")
  const [page, setPage] = React.useState(1)
  // D's "Show more jobs" count; resets with the page whenever the results change.
  const [visible, setVisible] = React.useState(GRID_STEP)
  const update = (f: Filters) => {
    setFilters(f)
    setPage(1)
    setVisible(GRID_STEP)
  }
  const clearAll = () => {
    setDraft("")
    update(emptyFilters)
  }
  return {
    filters,
    update,
    clearAll,
    draft,
    setDraft,
    submit: () => update({ ...filters, keyword: draft.trim() }),
    sort,
    setSort: (s: string) => {
      setSort(s)
      setPage(1)
      setVisible(GRID_STEP)
    },
    visible,
    showMore: () => setVisible((v) => v + GRID_STEP),
    page,
    setPage,
    results: search(filters, sort, p.jobseeker.applied),
    applied: p.jobseeker.applied,
  }
}

type Search = ReturnType<typeof useJobSearch>

/** Opening a job always goes to the Job post page (also from the save-jobs flow). */
function useOpenJob() {
  const p = useProto()
  return (id: string) => {
    p.setJobId(id)
    p.navigate("job-post")
  }
}

const plural = (n: number, word = "job") => `${n} ${word}${n === 1 ? "" : "s"}`

/* -------------------------------------------------------------------------- */
/* Shared pieces                                                              */
/* -------------------------------------------------------------------------- */

/** Step 2 of the save-jobs flow: point at the bookmark. */
function SaveTip() {
  const p = useProto()
  const [open, setOpen] = React.useState(true)
  if (p.flow.id !== "save-jobs" || !open) return null
  return (
    <Alert variant="info">
      <BookmarkIcon />
      <AlertTitle>Tip: use the bookmark on a job to save it for later</AlertTitle>
      <AlertDescription>They wait for you under Saved jobs, ready when you are.</AlertDescription>
      <AlertAction className="flex items-center gap-1">
        {/* Ghost: AlertAction turns any other variant solid, and Search stays the one primary. */}
        <Button size="xs" variant="ghost" onClick={() => p.proceed("saved-jobs")}>
          View saved jobs
        </Button>
        <Button variant="ghost" size="icon-xs" aria-label="Dismiss tip" onClick={() => setOpen(false)}>
          <XIcon />
        </Button>
      </AlertAction>
    </Alert>
  )
}

/** White band at the top of the tinted page (cancels the shell's padding). */
function Band({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <section
      data-surface="default"
      className={cn("-mx-4 -mt-6 border-b bg-background px-4 py-8 md:-mx-8 md:-mt-8 md:px-8", className)}
    >
      {children}
    </section>
  )
}

/** `secondary` where the view already has a primary (C's Apply now). */
function SearchForm({
  s,
  className,
  buttonVariant = "default",
}: {
  s: Search
  className?: string
  buttonVariant?: "default" | "secondary"
}) {
  return (
    <form
      role="search"
      className={cn("flex gap-3", className)}
      onSubmit={(e) => {
        e.preventDefault()
        s.submit()
      }}
    >
      <InputGroup className="flex-1">
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput
          aria-label="Search jobs"
          placeholder="Job title, skill, or company"
          value={s.draft}
          onChange={(e) => s.setDraft(e.target.value)}
        />
      </InputGroup>
      <Button type="submit" variant={buttonVariant}>
        Search
      </Button>
    </form>
  )
}

function SortSelect({ s }: { s: Search }) {
  return (
    <div data-density="compact">
      <Select value={s.sort} onValueChange={s.setSort}>
        <SelectTrigger size="sm" aria-label="Sort jobs" className="w-auto">
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper" align="end">
          <SelectGroup>
            <SelectItem value="recent">Most recent</SelectItem>
            <SelectItem value="pay">Highest pay</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}

function ResultCount({ n, keyword }: { n: number; keyword?: string }) {
  return (
    <h2 className="type-body-sm text-muted-foreground" aria-live="polite">
      <span className="font-semibold text-foreground">{n}</span> job{n === 1 ? "" : "s"}
      {keyword ? ` for “${keyword}”` : ""}
    </h2>
  )
}

function NoResults({ onClear }: { onClear: () => void }) {
  return (
    <Card>
      <CardContent>
        <Empty>
          <EmptyHeader>
            <EmptyMedia>
              <Illustration src="/assets/illustrations/job-hunt.svg" />
            </EmptyMedia>
            <EmptyTitle>No jobs match these filters</EmptyTitle>
            <EmptyDescription>Try removing a filter or searching for a broader skill.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" onClick={onClear}>
              Clear all filters
            </Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}

function Pager({ page, pages, onChange }: { page: number; pages: number; onChange: (p: number) => void }) {
  if (pages < 2) return null
  const go = (e: React.MouseEvent, to: number) => {
    e.preventDefault()
    if (to >= 1 && to <= pages) onChange(to)
  }
  return (
    <Pagination className="pt-2">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#job-search"
            aria-disabled={page === 1}
            className={page === 1 ? "pointer-events-none opacity-50" : undefined}
            onClick={(e) => go(e, page - 1)}
          />
        </PaginationItem>
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <PaginationItem key={n}>
            <PaginationLink href="#job-search" isActive={n === page} onClick={(e) => go(e, n)}>
              {n}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext
            href="#job-search"
            aria-disabled={page === pages}
            className={page === pages ? "pointer-events-none opacity-50" : undefined}
            onClick={(e) => go(e, page + 1)}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

function Listing({ job }: { job: Job }) {
  const p = useProto()
  const open = useOpenJob()
  return (
    <JobListingCard
      title={job.title}
      href="#job-post"
      employer={job.employer}
      type={job.type}
      salary={job.salary}
      posted={formatPosted(job.posted)}
      excerpt={job.excerpt}
      skills={job.skills}
      isNew={job.postedDays === 0}
      saved={p.jobseeker.saved.has(job.id)}
      onSavedChange={() => p.jobseekerActions.toggleSave(job.id, job.title)}
      onOpen={(e) => {
        e.preventDefault()
        open(job.id)
      }}
    />
  )
}

function SaveToggle({ job, className }: { job: Job; className?: string }) {
  const p = useProto()
  const saved = p.jobseeker.saved.has(job.id)
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${job.title} from saved jobs` : `Save ${job.title}`}
      onClick={() => p.jobseekerActions.toggleSave(job.id, job.title)}
      className={cn("relative z-10", saved ? "text-primary" : "text-muted-foreground", className)}
    >
      <BookmarkIcon className={cn(saved && "fill-current")} />
    </Button>
  )
}

function EmployerAvatar({ name, className }: { name: string; className?: string }) {
  return (
    <Avatar className={cn("size-10 rounded-xl after:rounded-xl", className)}>
      <AvatarFallback className="rounded-xl bg-blue-100 type-caption font-semibold text-primary">
        {initials(name)}
      </AvatarFallback>
    </Avatar>
  )
}

/* -------------------------------------------------------------------------- */
/* Filter pills (B and C)                                                     */
/* -------------------------------------------------------------------------- */

type Facet = "types" | "skills" | "minSalary" | "posted"

const facets: Record<Facet, { label: string; multi: boolean; options: [string, string][] }> = {
  types: { label: "Employment type", multi: true, options: [["Full-time", "Full-time"], ["Part-time", "Part-time"], ["Gig", "Gig"]] },
  skills: { label: "Skills", multi: true, options: skillFilters.map((x) => [x, x]) },
  minSalary: {
    label: "Minimum pay",
    multi: false,
    options: [["any", "Any"], ["500", "$500+/mo"], ["800", "$800+/mo"], ["1200", "$1,200+/mo"]],
  },
  posted: {
    label: "Date posted",
    multi: false,
    options: [["any", "Any time"], ["1", "Past 24 hours"], ["7", "Past week"], ["30", "Past month"]],
  },
}

function activeIn(f: Filters, facet: Facet) {
  if (facet === "types" || facet === "skills") return f[facet].length
  return f[facet] === "any" ? 0 : 1
}

function FilterPill({ facet, s }: { facet: Facet; s: Search }) {
  const def = facets[facet]
  const id = React.useId()
  const [open, setOpen] = React.useState(false)
  const [draft, setDraft] = React.useState<Filters>(s.filters)
  const active = activeIn(s.filters, facet)
  const clearFacet = (f: Filters): Filters =>
    facet === "types" || facet === "skills" ? { ...f, [facet]: [] } : { ...f, [facet]: "any" }
  const withOption = (v: string): Filters =>
    facet === "types" || facet === "skills" ? { ...draft, [facet]: [v] } : { ...draft, [facet]: v }
  const total = count(draft, s.applied)

  return (
    <Popover
      open={open}
      onOpenChange={(o) => {
        if (o) setDraft(s.filters)
        setOpen(o)
      }}
    >
      <PopoverTrigger asChild>
        <Button variant={active ? "outline" : "secondary"} size="sm">
          {def.label}
          {active > 0 && (
            <Badge className="h-5 min-w-5 px-1.5 tabular-nums">
              {active}
              <span className="sr-only"> selected</span>
            </Badge>
          )}
          <ChevronDownIcon data-icon="inline-end" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-72 gap-3 p-4">
        <FieldSet data-density="compact" className="gap-3">
          <FieldLegend variant="label" className="type-caption font-semibold text-muted-foreground">
            {def.label}
          </FieldLegend>
          {def.multi ? (
            def.options.map(([v, label]) => {
              const list = draft[facet] as string[]
              return (
                <Field key={v} orientation="horizontal">
                  <Checkbox
                    id={`${id}-${v}`}
                    checked={list.includes(v)}
                    onCheckedChange={(c) =>
                      setDraft({ ...draft, [facet]: c === true ? [...list, v] : list.filter((x) => x !== v) })
                    }
                  />
                  <FieldLabel htmlFor={`${id}-${v}`}>{label}</FieldLabel>
                  <span className="type-body-sm text-muted-foreground tabular-nums">{count(withOption(v), s.applied)}</span>
                </Field>
              )
            })
          ) : (
            <RadioGroup value={draft[facet] as string} onValueChange={(v) => setDraft({ ...draft, [facet]: v })}>
              {def.options.map(([v, label]) => (
                <Field key={v} orientation="horizontal">
                  <RadioGroupItem value={v} id={`${id}-${v}`} />
                  <FieldLabel htmlFor={`${id}-${v}`}>{label}</FieldLabel>
                  <span className="type-body-sm text-muted-foreground tabular-nums">{count(withOption(v), s.applied)}</span>
                </Field>
              ))}
            </RadioGroup>
          )}
        </FieldSet>
        <Separator />
        <div className="flex items-center justify-between gap-3">
          <Button variant="ghost" size="xs" onClick={() => setDraft(clearFacet(draft))}>
            Clear
          </Button>
          <Button
            size="sm"
            onClick={() => {
              s.update(draft)
              setOpen(false)
            }}
          >
            Show {plural(total)}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

function FilterPills({ s, showHideApplied = true }: { s: Search; showHideApplied?: boolean }) {
  const any = activeChips(s.filters).length > 0
  const switchId = React.useId()
  return (
    <div className="flex flex-wrap items-center gap-3">
      {(Object.keys(facets) as Facet[]).map((f) => (
        <FilterPill key={f} facet={f} s={s} />
      ))}
      <div className="ml-auto flex flex-wrap items-center gap-x-6 gap-y-3">
        {showHideApplied && (
          <Field orientation="horizontal" className="w-auto">
            <Switch
              id={switchId}
              checked={s.filters.hideApplied}
              onCheckedChange={(v) => s.update({ ...s.filters, hideApplied: v })}
            />
            <FieldLabel htmlFor={switchId}>Hide jobs I’ve applied to</FieldLabel>
          </Field>
        )}
        {any && (
          <Button variant="link" size="xs" onClick={s.clearAll}>
            Clear all
          </Button>
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* B · Filter bar + popovers                                                  */
/* -------------------------------------------------------------------------- */

const LIST_PAGE = 5

function FilterBarLayout() {
  const s = useJobSearch()
  const pages = Math.max(1, Math.ceil(s.results.length / LIST_PAGE))
  const shown = s.results.slice((s.page - 1) * LIST_PAGE, s.page * LIST_PAGE)
  return (
    <>
      <Band>
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
          <SaveTip />
          <div className="flex flex-col gap-2">
            <h1 className="type-h1">Find remote work</h1>
            <p className="type-body-lg text-muted-foreground">
              Full-time, part-time and project jobs from employers around the world.
            </p>
          </div>
          <SearchForm s={s} />
          <FilterPills s={s} />
        </div>
      </Band>
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <ResultCount n={s.results.length} keyword={s.filters.keyword} />
          <SortSelect s={s} />
        </div>
        {shown.length === 0 ? (
          <NoResults onClear={s.clearAll} />
        ) : (
          <div className="flex flex-col gap-4">
            {shown.map((j) => (
              <Listing key={j.id} job={j} />
            ))}
          </div>
        )}
        <Pager
          page={s.page}
          pages={pages}
          onChange={(n) => {
            s.setPage(n)
            document.getElementById("proto-page")?.scrollTo({ top: 0, behavior: "smooth" })
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
        />
      </div>
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* C · Split view                                                             */
/* -------------------------------------------------------------------------- */

const SPLIT_PAGE = 6

/** Compact result row: the whole card selects the job. */
function CompactRow({ job, selected, onSelect }: { job: Job; selected: boolean; onSelect: () => void }) {
  return (
    <Card
      size="sm"
      className={cn(
        "relative gap-3 px-4 transition-colors hover:border-primary/30",
        selected && "border-primary ring-1 ring-primary hover:border-primary"
      )}
    >
      <div className="flex items-start gap-3">
        <EmployerAvatar name={job.employer} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="type-h6">
              <a
                href="#job-post"
                aria-current={selected ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  onSelect()
                }}
                className="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-ring/20"
              >
                {job.title}
              </a>
            </h3>
            {job.postedDays === 0 && <Badge variant="info">New</Badge>}
          </div>
          {/* The "·" belongs to the second item and is clipped when it wraps to a new line. */}
          <p className="overflow-hidden type-caption text-muted-foreground">
            <span className="-ml-3 flex flex-wrap *:pl-3">
              <span>{job.employer}</span>
              <span className="relative whitespace-nowrap before:absolute before:left-1 before:content-['·']">
                Posted on {formatPosted(job.posted)}
              </span>
            </span>
          </p>
        </div>
        <SaveToggle job={job} className="-mt-1 -mr-2" />
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="type-body-sm font-semibold">{job.salary}</span>
        <JobTypeBadge type={job.type} />
      </div>
      <ul className="flex flex-wrap gap-1.5" aria-label="Skills">
        {job.skills.slice(0, 3).map((x) => (
          <li key={x}>
            <Badge variant="neutral">{x}</Badge>
          </li>
        ))}
      </ul>
    </Card>
  )
}

function useWide(ref: React.RefObject<HTMLElement | null>, min: number) {
  const [wide, setWide] = React.useState(true)
  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    // Measure now too: ResizeObserver only reports on the next frame.
    setWide(el.getBoundingClientRect().width >= min)
    const ro = new ResizeObserver(([e]) => setWide(e.contentRect.width >= min))
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref, min])
  return wide
}

function SplitLayout() {
  const p = useProto()
  const s = useJobSearch()
  const open = useOpenJob()
  const ref = React.useRef<HTMLDivElement>(null)
  const wide = useWide(ref, 1000)
  const [selectedId, setSelectedId] = React.useState<string | null>(null)
  const [sheetOpen, setSheetOpen] = React.useState(false)

  const pages = Math.max(1, Math.ceil(s.results.length / SPLIT_PAGE))
  const shown = s.results.slice((s.page - 1) * SPLIT_PAGE, s.page * SPLIT_PAGE)
  // The detail follows the visible page: keep the selection if it's on it, else its first job.
  const selected = shown.find((j) => j.id === selectedId) ?? shown[0]
  const sheetJob = jobs.find((j) => j.id === selectedId)

  const select = (id: string) => {
    setSelectedId(id)
    if (!wide) setSheetOpen(true)
  }
  // "Similar jobs" in the detail: jump to that job's page so list and detail agree.
  const openFromDetail = (id: string) => {
    const i = s.results.findIndex((j) => j.id === id)
    if (i < 0) return open(id)
    s.setPage(Math.floor(i / SPLIT_PAGE) + 1)
    setSelectedId(id)
  }
  const onApplied = (id: string) => {
    p.setJobId(id)
    p.navigate("application-sent")
  }

  return (
    <>
      <h1 className="sr-only">Find remote work</h1>
      <Band className="py-4 md:py-4">
        <div className="flex flex-col gap-4">
          <SaveTip />
          <div className="flex flex-wrap items-center gap-3">
            <SearchForm s={s} className="w-full lg:w-md" buttonVariant="secondary" />
            <FilterPills s={s} showHideApplied={false} />
          </div>
        </div>
      </Band>

      <div ref={ref} className="min-w-0">
        {s.results.length === 0 ? (
          <NoResults onClear={s.clearAll} />
        ) : (
          <div className={cn("grid items-start gap-6", wide && "grid-cols-[minmax(320px,400px)_1fr]")}>
            <div className="flex min-w-0 flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <ResultCount n={s.results.length} keyword={s.filters.keyword} />
                <SortSelect s={s} />
              </div>
              <div className="flex flex-col gap-3">
                {shown.map((j) => (
                  <CompactRow key={j.id} job={j} selected={wide && j.id === selected?.id} onSelect={() => select(j.id)} />
                ))}
              </div>
              <Pager page={s.page} pages={pages} onChange={(n) => s.setPage(n)} />
            </div>
            {wide && selected && (
              <div className="min-w-0">
                <JobPostView
                  key={selected.id}
                  job={selected}
                  state={p.jobseeker}
                  actions={p.jobseekerActions}
                  onOpenJob={openFromDetail}
                  onApplied={onApplied}
                  formatPosted={formatPosted}
                />
              </div>
            )}
          </div>
        )}
      </div>

      <Sheet open={!wide && sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="right" className="overflow-y-auto data-[side=right]:w-full data-[side=right]:sm:max-w-2xl">
          <SheetHeader className="sr-only">
            <SheetTitle>{sheetJob?.title ?? "Job post"}</SheetTitle>
            <SheetDescription>{sheetJob?.employer}</SheetDescription>
          </SheetHeader>
          <div className="px-4 pt-14 pb-6">
            {sheetJob && (
              <JobPostView
                job={sheetJob}
                state={p.jobseeker}
                actions={p.jobseekerActions}
                onOpenJob={setSelectedId}
                onApplied={onApplied}
                formatPosted={formatPosted}
              />
            )}
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* D · Hero + card grid                                                       */
/* -------------------------------------------------------------------------- */

const MAX_SKILLS = 3
const types = ["Full-time", "Part-time", "Gig"] as const

function GridCard({ job }: { job: Job }) {
  const open = useOpenJob()
  return (
    <Card className="relative h-full gap-4 px-6 transition-colors hover:border-primary/30">
      <div className="flex items-center gap-3">
        <EmployerAvatar name={job.employer} />
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="flex items-center gap-1 truncate type-label">
            {job.employer}
            {job.verified && <BadgeCheckIcon aria-label="Verified employer" className="size-4 shrink-0 text-primary" />}
          </span>
          <span className="truncate type-caption text-muted-foreground">{job.location}</span>
        </div>
        <SaveToggle job={job} className="-mr-2" />
      </div>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <h3 className="type-h5">
          <a
            href="#job-post"
            onClick={(e) => {
              e.preventDefault()
              open(job.id)
            }}
            className="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-ring/20"
          >
            {job.title}
          </a>
        </h3>
        {job.postedDays === 0 && <Badge variant="info">New</Badge>}
      </div>
      <p className="-mt-2 type-caption text-muted-foreground">Posted on {formatPosted(job.posted)}</p>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="type-body font-semibold">{job.salary}</span>
        <JobTypeBadge type={job.type} />
      </div>
      <p className="line-clamp-2 type-body-sm text-muted-foreground">{job.excerpt}</p>
      <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label="Skills">
        {job.skills.slice(0, MAX_SKILLS).map((x) => (
          <li key={x}>
            <Badge variant="neutral">{x}</Badge>
          </li>
        ))}
      </ul>
    </Card>
  )
}

function HeroGridLayout() {
  const s = useJobSearch()
  const { update, clearAll, visible } = s
  const chips = activeChips(s.filters)
  const shown = s.results.slice(0, visible)
  const typeTab = s.filters.types.length === 0 ? "all" : s.filters.types.length === 1 ? s.filters.types[0] : ""
  const typeCount = (t?: string) => count({ ...s.filters, types: t ? [t] : [] }, s.applied)
  const toggleSkill = (skill: string) => {
    const on = s.filters.skills.includes(skill)
    update({ ...s.filters, skills: on ? s.filters.skills.filter((x) => x !== skill) : [...s.filters.skills, skill] })
  }
  const full = s.filters.skills.length >= 3

  return (
    <>
      <Band className="py-12 md:py-16">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 text-center">
          <SaveTip />
          <div className="flex flex-col gap-3">
            <h1 className="type-h1">Find remote work</h1>
            <p className="type-body-lg text-muted-foreground">
              Full-time, part-time and project jobs from employers around the world.
            </p>
          </div>
          <SearchForm s={s} className="w-full text-left" />

          <div role="group" aria-labelledby="popular-skills" className="flex flex-col items-center gap-3">
            <p id="popular-skills" className="type-label">
              Popular skills <span className="type-caption font-normal text-muted-foreground">Select up to 3</span>
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {skillFilters.map((skill) => {
                const on = s.filters.skills.includes(skill)
                return (
                  <Button
                    key={skill}
                    size="xs"
                    variant={on ? "outline" : "secondary"}
                    aria-pressed={on}
                    disabled={!on && full}
                    onClick={() => toggleSkill(skill)}
                  >
                    {on && <CheckIcon data-icon="inline-start" />}
                    {skill}
                  </Button>
                )
              })}
              <MoreFilters s={s} update={update} trigger="skills" />
            </div>
          </div>

          <Tabs
            value={typeTab}
            onValueChange={(v) => update({ ...s.filters, types: v === "all" ? [] : [v] })}
            className="max-w-full"
          >
            <TabsList aria-label="Employment type" className="max-w-full">
              <TabsTrigger value="all" className="px-2 sm:px-4">
                <span>
                  All<span className="hidden sm:inline"> jobs</span>
                </span>{" "}
                <span className="font-normal text-muted-foreground">{typeCount()}</span>
              </TabsTrigger>
              {types.map((t) => (
                <TabsTrigger key={t} value={t} className="px-2 sm:px-4">
                  {t} <span className="font-normal text-muted-foreground">{typeCount(t)}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </Band>

      <div className="@container/grid flex w-full flex-col gap-6">
        <div className="flex flex-wrap items-center gap-3">
          <ResultCount n={s.results.length} keyword={s.filters.keyword} />
          <div className="ml-auto flex items-center gap-3">
            <SortSelect s={s} />
            <MoreFilters s={s} update={update} trigger="button" count={chips.length} />
          </div>
        </div>

        {shown.length === 0 ? (
          <NoResults onClear={clearAll} />
        ) : (
          <ul className="grid gap-6 @2xl/grid:grid-cols-2 @5xl/grid:grid-cols-3">
            {shown.map((j) => (
              <li key={j.id}>
                <GridCard job={j} />
              </li>
            ))}
          </ul>
        )}

        {shown.length > 0 && (
          <div className="flex flex-col items-center gap-3 pt-2">
            {visible < s.results.length && (
              <Button variant="outline" size="lg" onClick={s.showMore}>
                Show more jobs
              </Button>
            )}
            <p className="type-caption text-muted-foreground">
              Showing {shown.length} of {plural(s.results.length)}
            </p>
          </div>
        )}
      </div>
    </>
  )
}

/** The full filter list in a sheet: D's "More filters" and "More skills". */
function MoreFilters({
  s,
  update,
  trigger,
  count: active = 0,
}: {
  s: Search
  update: (f: Filters) => void
  trigger: "button" | "skills"
  count?: number
}) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        {trigger === "skills" ? (
          <Button size="xs" variant="ghost">
            <PlusIcon data-icon="inline-start" />
            More skills
          </Button>
        ) : (
          <Button size="sm" variant="secondary">
            <SlidersHorizontalIcon data-icon="inline-start" />
            More filters
            {active > 0 && (
              <Badge className="h-5 min-w-5 px-1.5 tabular-nums">
                {active}
                <span className="sr-only"> active</span>
              </Badge>
            )}
          </Button>
        )}
      </SheetTrigger>
      <SheetContent side="right" className="w-80 overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Narrow the jobs by type, pay, date and skills.</SheetDescription>
        </SheetHeader>
        <div className="px-4">
          <JobFilters filters={s.filters} onChange={update} idPrefix={`more-${trigger}`} />
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button className="w-full">Show {plural(s.results.length)}</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

export function JobSearchPage() {
  const p = useProto()
  const open = useOpenJob()
  const v = p.variation()
  return (
    <JobseekerShell active="Job board" showSearch={false}>
      {v === "b" ? (
        <FilterBarLayout />
      ) : v === "c" ? (
        <SplitLayout />
      ) : v === "d" ? (
        <HeroGridLayout />
      ) : (
        <>
          <SaveTip />
          <JobSearchScreen
            jobseeker={[p.jobseeker, p.jobseekerActions]}
            framed={false}
            titleAs="h1"
            onOpenJob={open}
            formatPosted={formatPosted}
          />
        </>
      )}
    </JobseekerShell>
  )
}
