"use client"

import * as React from "react"
import {
  ArrowLeftIcon,
  BadgeCheckIcon,
  BookmarkIcon,
  BriefcaseIcon,
  CalendarIcon,
  CheckIcon,
  CircleDollarSignIcon,
  ClockIcon,
  FlagIcon,
  MapPinIcon,
  MoreHorizontalIcon,
  SearchIcon,
  SearchXIcon,
  Share2Icon,
  ShieldAlertIcon,
  SlidersHorizontalIcon,
  UserCheckIcon,
  UsersIcon,
  XIcon,
} from "lucide-react"
import { toast } from "sonner"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { ApplyPointsSelect } from "@/components/ui/apply-points-select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { DetailItem, DetailList } from "@/components/ui/detail-list"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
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
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { SiteHeader } from "@/components/ui/site-header"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

/* -------------------------------------------------------------------------- */
/* Sample data                                                                */
/* -------------------------------------------------------------------------- */

export type Category = "design" | "va" | "dev" | "support" | "marketing" | "writing"

export const details: Record<Category, { does: string[]; needs: string[] }> = {
  design: {
    does: ["Design social posts, ads and email graphics each week", "Keep every asset on-brand using our style guide", "Turn rough briefs into two or three options fast"],
    needs: ["2+ years of design work with a portfolio", "Confident in Figma or Canva", "Good written English for async feedback"],
  },
  va: {
    does: ["Manage inbox, calendar and travel for the founder", "Keep our CRM and spreadsheets tidy", "Prepare weekly reports and meeting notes"],
    needs: ["1+ year as a virtual or executive assistant", "Organized, proactive, and quick to reply", "Available for at least 4 hours of US time overlap"],
  },
  dev: {
    does: ["Build and ship features in our React / Next.js app", "Fix bugs reported by customers within the week", "Review pull requests from the other developer"],
    needs: ["3+ years with React and TypeScript", "Comfortable with Git and code review", "Can explain technical trade-offs in plain English"],
  },
  support: {
    does: ["Answer customer tickets and live chat", "Process refunds and order changes in Shopify", "Flag recurring issues to the product team"],
    needs: ["1+ year in customer support", "Calm, friendly, and very clear in writing", "Experience with Zendesk, Gorgias or similar"],
  },
  marketing: {
    does: ["Plan and publish content across Facebook, Instagram and TikTok", "Reply to comments and DMs daily", "Report on growth every Friday"],
    needs: ["2+ years managing brand social accounts", "Knows Meta Business Suite", "Examples of accounts you’ve grown"],
  },
  writing: {
    does: ["Write 3–4 blog posts a week from our outlines", "Optimize posts for search with our SEO checklist", "Edit and proofread guest articles"],
    needs: ["Native-level written English", "Published writing samples", "Familiar with WordPress"],
  },
}

export type Job = {
  id: string
  title: string
  category: Category
  employer: string
  verified: boolean
  location: string
  type: "Full-time" | "Part-time" | "Gig"
  salaryMonthly: number
  salary: string
  hours: string
  postedDays: number
  posted: string
  excerpt: string
  skills: string[]
  applicants: number
  employerInfo: { memberSince: string; jobsPosted: number; hires: number; lastActive: string }
}

export const jobs: Job[] = [
  { id: "j1", title: "Graphic Designer for E-commerce Brand", category: "design", employer: "Brightside Goods", verified: true, location: "Austin, USA", type: "Full-time", salaryMonthly: 1000, salary: "$900–$1,100/mo", hours: "8 hrs/day", postedDays: 0, posted: "2026-09-29 07:45:03", excerpt: "We sell home goods online and need a designer to own our social graphics, product images and email banners.", skills: ["Graphic Design", "Canva", "Figma", "Photoshop", "Email Design"], applicants: 18, employerInfo: { memberSince: "2020", jobsPosted: 14, hires: 9, lastActive: "Today" } },
  { id: "j2", title: "Executive Virtual Assistant (US hours)", category: "va", employer: "Northwind Consulting", verified: true, location: "Denver, USA", type: "Full-time", salaryMonthly: 900, salary: "$800–$1,000/mo", hours: "8 hrs/day", postedDays: 1, posted: "2026-09-28 16:22:41", excerpt: "Support our founder with inbox, calendar, travel and client follow-ups. Long-term role for the right person.", skills: ["Virtual Assistant", "Google Workspace", "Calendar Management", "CRM"], applicants: 42, employerInfo: { memberSince: "2018", jobsPosted: 22, hires: 15, lastActive: "Yesterday" } },
  { id: "j3", title: "React Developer for SaaS Dashboard", category: "dev", employer: "Metric Labs", verified: true, location: "Toronto, Canada", type: "Full-time", salaryMonthly: 1800, salary: "$1,600–$2,000/mo", hours: "8 hrs/day", postedDays: 2, posted: "2026-09-27 14:18:52", excerpt: "Join a small team building analytics dashboards. You’ll ship features weekly and work directly with the founder.", skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Git", "REST APIs"], applicants: 27, employerInfo: { memberSince: "2021", jobsPosted: 6, hires: 4, lastActive: "Today" } },
  { id: "j4", title: "Customer Support Specialist — Live Chat", category: "support", employer: "Pawprint Supply Co.", verified: false, location: "Sydney, Australia", type: "Part-time", salaryMonthly: 550, salary: "$500–$600/mo", hours: "4 hrs/day", postedDays: 0, posted: "2026-09-29 06:12:36", excerpt: "Answer chats and emails for our pet supplies store. Friendly, fast, and clear writers only.", skills: ["Customer Service", "Zendesk", "Shopify", "Live Chat"], applicants: 35, employerInfo: { memberSince: "2022", jobsPosted: 3, hires: 2, lastActive: "Today" } },
  { id: "j5", title: "Social Media Manager", category: "marketing", employer: "Glow Skin Studio", verified: true, location: "London, UK", type: "Part-time", salaryMonthly: 650, salary: "$600–$700/mo", hours: "4 hrs/day", postedDays: 4, posted: "2026-09-25 17:03:28", excerpt: "Plan and post content for a growing skincare brand across Instagram and TikTok. Must love short-form video.", skills: ["Social Media Marketing", "Instagram", "TikTok", "Canva", "Copywriting"], applicants: 51, employerInfo: { memberSince: "2019", jobsPosted: 11, hires: 7, lastActive: "2 days ago" } },
  { id: "j6", title: "SEO Blog Writer", category: "writing", employer: "Trailhead Media", verified: true, location: "Seattle, USA", type: "Gig", salaryMonthly: 400, salary: "$40 per article", hours: "Flexible", postedDays: 6, posted: "2026-09-23 07:55:41", excerpt: "Write outdoor and travel articles from our outlines. Paid per article, around 10 articles a month.", skills: ["Content Writing", "SEO", "WordPress"], applicants: 22, employerInfo: { memberSince: "2020", jobsPosted: 8, hires: 5, lastActive: "Today" } },
  { id: "j7", title: "Admin Assistant for Real Estate Team", category: "va", employer: "Keystone Realty", verified: false, location: "Phoenix, USA", type: "Full-time", salaryMonthly: 750, salary: "$700–$800/mo", hours: "8 hrs/day", postedDays: 9, posted: "2026-09-20 09:30:12", excerpt: "Keep listings, contracts and our CRM up to date for a busy team of five agents.", skills: ["Virtual Assistant", "Data Entry", "CRM", "Google Sheets"], applicants: 60, employerInfo: { memberSince: "2017", jobsPosted: 19, hires: 12, lastActive: "4 days ago" } },
  { id: "j8", title: "Brand & Packaging Designer", category: "design", employer: "Koa Coffee Roasters", verified: true, location: "Honolulu, USA", type: "Gig", salaryMonthly: 600, salary: "$1,200 fixed project", hours: "Project-based", postedDays: 3, posted: "2026-09-26 11:40:09", excerpt: "Redesign labels and bags for four coffee blends. Two-month project with room to continue.", skills: ["Graphic Design", "Illustrator", "Packaging Design", "Branding"], applicants: 14, employerInfo: { memberSince: "2023", jobsPosted: 2, hires: 1, lastActive: "Today" } },
  { id: "j9", title: "WordPress Developer (Part-time)", category: "dev", employer: "Brightside Goods", verified: true, location: "Austin, USA", type: "Part-time", salaryMonthly: 900, salary: "$800–$1,000/mo", hours: "4 hrs/day", postedDays: 12, posted: "2026-09-17 15:26:33", excerpt: "Maintain our WordPress + WooCommerce site: speed fixes, plugin updates, and small new features.", skills: ["WordPress", "PHP", "WooCommerce", "CSS"], applicants: 19, employerInfo: { memberSince: "2020", jobsPosted: 14, hires: 9, lastActive: "Today" } },
  { id: "j10", title: "Customer Success Associate", category: "support", employer: "Metric Labs", verified: true, location: "Toronto, Canada", type: "Full-time", salaryMonthly: 1000, salary: "$950–$1,050/mo", hours: "8 hrs/day", postedDays: 1, posted: "2026-09-28 09:05:17", excerpt: "Onboard new customers, run short training calls, and turn feedback into product requests.", skills: ["Customer Service", "Intercom", "Onboarding", "Google Meet"], applicants: 24, employerInfo: { memberSince: "2021", jobsPosted: 6, hires: 4, lastActive: "Today" } },
  { id: "j11", title: "Facebook Ads Specialist", category: "marketing", employer: "Summit Fitness", verified: false, location: "Miami, USA", type: "Gig", salaryMonthly: 700, salary: "$700/mo retainer", hours: "Flexible", postedDays: 20, posted: "2026-09-09 12:48:20", excerpt: "Run and optimize Meta ads for three gym locations. Report on leads and cost per lead monthly.", skills: ["Facebook Ads", "Meta Business Suite", "Analytics"], applicants: 31, employerInfo: { memberSince: "2022", jobsPosted: 4, hires: 2, lastActive: "Last week" } },
  { id: "j12", title: "Technical Writer for API Docs", category: "writing", employer: "Metric Labs", verified: true, location: "Toronto, Canada", type: "Part-time", salaryMonthly: 800, salary: "$750–$850/mo", hours: "4 hrs/day", postedDays: 8, posted: "2026-09-21 08:14:59", excerpt: "Write clear guides and API reference docs for developers using our analytics platform.", skills: ["Technical Writing", "Markdown", "APIs"], applicants: 9, employerInfo: { memberSince: "2021", jobsPosted: 6, hires: 4, lastActive: "Today" } },
]

export const skillFilters = ["Virtual Assistant", "Graphic Design", "Customer Service", "React", "WordPress", "Social Media Marketing"]

export type Filters = {
  keyword: string
  types: string[]
  minSalary: string
  posted: string
  skills: string[]
  hideApplied: boolean
}

export const emptyFilters: Filters = { keyword: "", types: [], minSalary: "any", posted: "any", skills: [], hideApplied: false }

export function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
}

/* -------------------------------------------------------------------------- */
/* Filters                                                                    */
/* -------------------------------------------------------------------------- */

export function JobFilters({
  filters,
  onChange,
  idPrefix,
}: {
  filters: Filters
  onChange: (f: Filters) => void
  idPrefix: string
}) {
  const toggle = (key: "types" | "skills", v: string, on: boolean) =>
    onChange({ ...filters, [key]: on ? [...filters[key], v] : filters[key].filter((x) => x !== v) })

  return (
    <FieldGroup data-density="compact" className="gap-6">
      <FieldSet>
        <FieldLegend variant="label">Employment type</FieldLegend>
        {["Full-time", "Part-time", "Gig"].map((t) => (
          <Field key={t} orientation="horizontal">
            <Checkbox
              id={`${idPrefix}-type-${t}`}
              checked={filters.types.includes(t)}
              onCheckedChange={(v) => toggle("types", t, v === true)}
            />
            <FieldLabel htmlFor={`${idPrefix}-type-${t}`}>{t}</FieldLabel>
          </Field>
        ))}
      </FieldSet>

      <Field>
        <FieldLabel htmlFor={`${idPrefix}-salary`}>Minimum pay</FieldLabel>
        <Select value={filters.minSalary} onValueChange={(v) => onChange({ ...filters, minSalary: v })}>
          <SelectTrigger id={`${idPrefix}-salary`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper">
            <SelectGroup>
              <SelectItem value="any">Any</SelectItem>
              <SelectItem value="500">$500+/mo</SelectItem>
              <SelectItem value="800">$800+/mo</SelectItem>
              <SelectItem value="1200">$1,200+/mo</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>

      <FieldSet>
        <FieldLegend variant="label">Date posted</FieldLegend>
        <RadioGroup value={filters.posted} onValueChange={(v) => onChange({ ...filters, posted: v })}>
          {[
            ["any", "Any time"],
            ["1", "Past 24 hours"],
            ["7", "Past week"],
            ["30", "Past month"],
          ].map(([v, label]) => (
            <Field key={v} orientation="horizontal">
              <RadioGroupItem value={v} id={`${idPrefix}-posted-${v}`} />
              <FieldLabel htmlFor={`${idPrefix}-posted-${v}`}>{label}</FieldLabel>
            </Field>
          ))}
        </RadioGroup>
      </FieldSet>

      <FieldSet>
        <FieldLegend variant="label">Skills</FieldLegend>
        {skillFilters.map((s) => (
          <Field key={s} orientation="horizontal">
            <Checkbox
              id={`${idPrefix}-skill-${s}`}
              checked={filters.skills.includes(s)}
              onCheckedChange={(v) => toggle("skills", s, v === true)}
            />
            <FieldLabel htmlFor={`${idPrefix}-skill-${s}`}>{s}</FieldLabel>
          </Field>
        ))}
      </FieldSet>

      <Separator />

      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor={`${idPrefix}-hide-applied`}>Hide jobs I’ve applied to</FieldLabel>
        </FieldContent>
        <Switch
          id={`${idPrefix}-hide-applied`}
          checked={filters.hideApplied}
          onCheckedChange={(v) => onChange({ ...filters, hideApplied: v })}
        />
      </Field>
    </FieldGroup>
  )
}

export function activeChips(f: Filters): { label: string; clear: (f: Filters) => Filters }[] {
  const chips: { label: string; clear: (f: Filters) => Filters }[] = []
  if (f.keyword) chips.push({ label: `“${f.keyword}”`, clear: (x) => ({ ...x, keyword: "" }) })
  f.types.forEach((t) => chips.push({ label: t, clear: (x) => ({ ...x, types: x.types.filter((v) => v !== t) }) }))
  if (f.minSalary !== "any") chips.push({ label: `$${Number(f.minSalary).toLocaleString()}+/mo`, clear: (x) => ({ ...x, minSalary: "any" }) })
  if (f.posted !== "any") chips.push({ label: { "1": "Past 24 hours", "7": "Past week", "30": "Past month" }[f.posted] ?? "", clear: (x) => ({ ...x, posted: "any" }) })
  f.skills.forEach((s) => chips.push({ label: s, clear: (x) => ({ ...x, skills: x.skills.filter((v) => v !== s) }) }))
  if (f.hideApplied) chips.push({ label: "Not applied", clear: (x) => ({ ...x, hideApplied: false }) })
  return chips
}

/* -------------------------------------------------------------------------- */
/* Job post view                                                              */
/* -------------------------------------------------------------------------- */

export type ApplyState = {
  applied: Record<string, number>
  saved: Set<string>
  balance: number
}

export type JobseekerActions = {
  apply: (id: string, points: number) => void
  toggleSave: (id: string, title: string) => void
}

/** Shared apply/save state. The prototype passes its own via the `jobseeker` prop. */
export type Jobseeker = [ApplyState, JobseekerActions]

function useJobseekerState(): Jobseeker {
  const [state, setState] = React.useState<ApplyState>({
    applied: { j7: 2 },
    saved: new Set(["j3"]),
    balance: 12,
  })
  return [
    state,
    {
      apply: (id, points) =>
        setState((s) => ({ ...s, applied: { ...s.applied, [id]: points }, balance: s.balance - points })),
      toggleSave: (id, title) =>
        setState((s) => {
          const saved = new Set(s.saved)
          if (saved.has(id)) {
            saved.delete(id)
            toast(`Removed “${title}” from saved jobs`)
          } else {
            saved.add(id)
            toast.success(`Saved “${title}”`)
          }
          return { ...s, saved }
        }),
    },
  ]
}

function ApplyDialog({
  job,
  balance,
  onApply,
}: {
  job: Job
  balance: number
  onApply: (points: number) => void
}) {
  const [open, setOpen] = React.useState(false)
  const [points, setPoints] = React.useState(1)
  const [letter, setLetter] = React.useState("")
  const [touched, setTouched] = React.useState(false)
  const MIN = 50
  const tooShort = letter.trim().length < MIN
  const noPoints = balance === 0

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Apply now</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Apply to {job.title}</DialogTitle>
          <DialogDescription>
            {job.employer} will see your profile, your cover letter, and how many
            apply points you spend.
          </DialogDescription>
        </DialogHeader>
        {noPoints ? (
          <Alert variant="warning">
            <ShieldAlertIcon />
            <AlertTitle>You’re out of apply points</AlertTitle>
            <AlertDescription>You get new apply points every month. You can still save this job for later.</AlertDescription>
          </Alert>
        ) : (
          <FieldGroup>
            <ApplyPointsSelect value={points} onValueChange={setPoints} balance={balance} />
            <Field data-invalid={touched && tooShort ? true : undefined}>
              <FieldLabel htmlFor={`letter-${job.id}`} required>
                Cover letter
              </FieldLabel>
              <Textarea
                id={`letter-${job.id}`}
                required
                aria-invalid={touched && tooShort}
                placeholder={`Hi ${job.employer} team, I’d love to help with…`}
                value={letter}
                onChange={(e) => setLetter(e.target.value)}
                onBlur={() => setTouched(true)}
                className="min-h-36"
              />
              {touched && tooShort ? (
                <FieldError>Write at least {MIN} characters so the employer knows why you’re a fit.</FieldError>
              ) : (
                <FieldDescription>
                  {Math.min(letter.trim().length, MIN)}/{MIN} characters minimum
                </FieldDescription>
              )}
            </Field>
          </FieldGroup>
        )}
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button
            disabled={noPoints}
            onClick={() => {
              setTouched(true)
              if (tooShort) return
              onApply(points)
              setOpen(false)
              setLetter("")
              setTouched(false)
              toast.success(`Application sent · ${points} apply point${points === 1 ? "" : "s"} used`)
            }}
          >
            Send application
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function JobPostView({
  job,
  state,
  actions,
  onBack,
  onOpenJob,
  onApplied,
  applyBlock,
  applyDisabled = false,
  canSave = true,
  closed = false,
  formatPosted,
  formatLastActive,
}: {
  job: Job
  state: ApplyState
  actions: JobseekerActions
  onBack?: () => void
  onOpenJob?: (id: string) => void
  /** Called after an application is sent (after `actions.apply`). */
  onApplied?: (id: string, points: number) => void
  /**
   * Why the jobseeker can't apply (e.g. an Alert: job closed, no points,
   * profile unfinished). Shown above the actions and replaces Apply, unless
   * `applyDisabled` keeps a disabled Apply button in place.
   */
  applyBlock?: React.ReactNode
  /** With `applyBlock`: show Apply, disabled, instead of hiding it. */
  applyDisabled?: boolean
  /** false: hide Save (e.g. a closed job). */
  canSave?: boolean
  /** The job no longer takes applications: the applicant count reads as final ("51 applied"). */
  closed?: boolean
  /** Format a job's "posted" value for display (the docs show the raw timestamp). */
  formatPosted?: (posted: string) => string
  /** Format the employer's "last active" value (e.g. relative → absolute dates). */
  formatLastActive?: (lastActive: string) => string
}) {
  const fmt = formatPosted ?? ((posted: string) => posted)
  // With Apply hidden and nothing to save, Share and More sit in the header instead of a row of their own.
  const hasButtons = !applyBlock || applyDisabled || canSave
  const iconActions = (
    <>
      <Button variant="ghost" size="icon" aria-label="Copy link to job" onClick={() => toast.success("Job link copied")}>
        <Share2Icon />
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="More actions">
            <MoreHorizontalIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuGroup>
            <DropdownMenuItem onSelect={() => toast("Thanks — we’ll review this job")}>
              <FlagIcon /> Report this job
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  )
  const appliedPoints = state.applied[job.id]
  const saved = state.saved.has(job.id)
  const d = details[job.category]
  const similar = jobs.filter((j) => j.id !== job.id && j.category === job.category).slice(0, 2)

  return (
    <div className="@container/post flex flex-col gap-6">
      {onBack && (
        <Button variant="ghost" size="sm" className="-ml-2 w-fit" onClick={onBack}>
          <ArrowLeftIcon data-icon="inline-start" />
          Back to results
        </Button>
      )}

      <Card>
        <CardContent className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <Avatar className="size-12 rounded-xl after:rounded-xl">
              <AvatarFallback className="rounded-xl bg-blue-100 type-label font-semibold text-primary">
                {initials(job.employer)}
              </AvatarFallback>
            </Avatar>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="flex items-center gap-1 type-label">
                {job.employer}
                {job.verified && <BadgeCheckIcon aria-label="Verified employer" className="size-4 text-primary" />}
              </span>
              <span className="flex items-center gap-1 type-caption text-muted-foreground">
                <MapPinIcon aria-hidden="true" className="size-3.5" /> {job.location}
              </span>
            </div>
            {!hasButtons && <div className="-mr-2 flex shrink-0 items-center">{iconActions}</div>}
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="type-h2">{job.title}</h2>
            {/* Each item carries its own leading gap; the one that starts a line has its "·" clipped, so it never dangles. */}
            <div className="overflow-hidden">
              <div className="-ml-4 flex flex-wrap items-center gap-y-2 *:pl-4">
                <span className="type-h5">{job.salary}</span>
                <span className="flex">
                  <JobTypeBadge type={job.type} />
                </span>
                <span className="type-body-sm text-muted-foreground">{job.hours}</span>
                <span className="relative type-body-sm text-muted-foreground before:absolute before:left-1.5 before:content-['·']">
                  Posted on {fmt(job.posted)}
                </span>
              </div>
            </div>
          </div>

          {applyBlock}

          {hasButtons && (
            <div className="flex flex-wrap items-center gap-3">
              {applyBlock ? (
                applyDisabled ? <Button disabled>Apply now</Button> : null
              ) : appliedPoints ? (
                <div
                  role="status"
                  className="flex h-12 items-center gap-2 rounded-xl border border-success-border bg-success-subtle px-4 type-body font-semibold text-success"
                >
                  <CheckIcon aria-hidden="true" className="size-5" />
                  Applied · {appliedPoints} AP spent
                </div>
              ) : (
                <ApplyDialog job={job} balance={state.balance} onApply={(p) => {
                    actions.apply(job.id, p)
                    onApplied?.(job.id, p)
                  }}
                />
              )}
              {canSave && (
                <Button variant="outline" aria-pressed={saved} onClick={() => actions.toggleSave(job.id, job.title)}>
                  <BookmarkIcon data-icon="inline-start" className={saved ? "fill-current" : undefined} />
                  {saved ? "Saved" : "Save"}
                </Button>
              )}
              {iconActions}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid items-start gap-6 @4xl/post:grid-cols-[1fr_320px]">
        <Card>
          <CardContent className="flex flex-col gap-8">
            <section className="flex flex-col gap-3">
              <h3 className="type-h4">About the role</h3>
              <p className="max-w-prose type-body">{job.excerpt}</p>
            </section>
            <section className="flex flex-col gap-3">
              <h3 className="type-h4">What you’ll do</h3>
              <ul className="flex max-w-prose list-disc flex-col gap-2 pl-5 type-body">
                {d.does.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </section>
            <section className="flex flex-col gap-3">
              <h3 className="type-h4">What we’re looking for</h3>
              <ul className="flex max-w-prose list-disc flex-col gap-2 pl-5 type-body">
                {d.needs.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </section>
            <section className="flex flex-col gap-3">
              <h3 className="type-h4">Skills</h3>
              <ul className="flex flex-wrap gap-2">
                {job.skills.map((s) => (
                  <li key={s}>
                    <Badge variant="neutral">{s}</Badge>
                  </li>
                ))}
              </ul>
            </section>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Job overview</CardTitle>
            </CardHeader>
            <CardContent>
              <DetailList>
                <DetailItem icon={CircleDollarSignIcon} label="Pay">{job.salary}</DetailItem>
                <DetailItem icon={ClockIcon} label="Hours">{job.hours}</DetailItem>
                <DetailItem icon={BriefcaseIcon} label="Employment type">{job.type}</DetailItem>
                <DetailItem icon={CalendarIcon} label="Posted">{fmt(job.posted)}</DetailItem>
                <DetailItem icon={UsersIcon} label="Applicants">{job.applicants} {closed ? "applied" : "so far"}</DetailItem>
              </DetailList>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>About the employer</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="type-label">{job.employer}</span>
                {job.verified ? (
                  <Badge variant="info">
                    <BadgeCheckIcon data-icon="inline-start" />
                    Verified
                  </Badge>
                ) : (
                  <Badge variant="neutral">Not verified yet</Badge>
                )}
              </div>
              <DetailList>
                <DetailItem icon={MapPinIcon} label="Location">{job.location}</DetailItem>
                <DetailItem icon={CalendarIcon} label="Member since">{job.employerInfo.memberSince}</DetailItem>
                <DetailItem icon={BriefcaseIcon} label="Jobs posted">{job.employerInfo.jobsPosted}</DetailItem>
                <DetailItem icon={UserCheckIcon} label="Hires made">{job.employerInfo.hires}</DetailItem>
                <DetailItem icon={ClockIcon} label="Last active">
                  {formatLastActive ? formatLastActive(job.employerInfo.lastActive) : job.employerInfo.lastActive}
                </DetailItem>
              </DetailList>
            </CardContent>
          </Card>

          <Alert variant="warning">
            <ShieldAlertIcon />
            <AlertTitle>Never pay to get a job</AlertTitle>
            <AlertDescription>
              Real employers won’t ask you for money, IDs or bank details before
              hiring. <a href="#job-post">Report a suspicious job</a>.
            </AlertDescription>
          </Alert>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="flex flex-col gap-4">
          <h3 className="type-h4">Similar jobs</h3>
          <div className="grid gap-4 @3xl/post:grid-cols-2">
            {similar.map((j) => (
              <JobListingCard
                key={j.id}
                title={j.title}
                href="#job-search"
                employer={j.employer}
                type={j.type}
                salary={j.salary}
                posted={fmt(j.posted)}
                excerpt={j.excerpt}
                skills={j.skills}
                isNew={j.postedDays === 0}
                saved={state.saved.has(j.id)}
                onSavedChange={() => actions.toggleSave(j.id, j.title)}
                onOpen={
                  onOpenJob
                    ? (e) => {
                        e.preventDefault()
                        onOpenJob(j.id)
                      }
                    : undefined
                }
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Screens                                                                    */
/* -------------------------------------------------------------------------- */

const PAGE_SIZE = 5

function Frame({
  anchor,
  showSearch = true,
  framed = true,
  children,
}: {
  anchor: string
  showSearch?: boolean
  /** false: no border or header — the host page supplies its own chrome. */
  framed?: boolean
  children: React.ReactNode
}) {
  if (!framed) return <div className="@container/jobs flex flex-col gap-6">{children}</div>
  return (
    <div className="@container/jobs overflow-hidden rounded-xl border bg-background">
      <SiteHeader audience="jobseeker" userName="Maria Santos" showSearch={showSearch} href={`#${anchor}`} />
      <div data-surface="tinted" className="flex flex-col gap-6 bg-secondary p-4 md:p-8">
        {children}
      </div>
    </div>
  )
}

type ScreenProps = {
  /** External apply/save state (the prototype shares one across pages). */
  jobseeker?: Jobseeker
  /** false: drop the docs frame (border + header). */
  framed?: boolean
  onApplied?: (id: string, points: number) => void
  /** Format a job's "posted" value for display (the docs show the raw timestamp). */
  formatPosted?: (posted: string) => string
}

export function JobSearchScreen({
  jobseeker,
  framed = true,
  onApplied,
  onOpenJob,
  formatPosted,
  titleAs: Title = "h2",
}: ScreenProps & {
  /** Open a job somewhere else instead of in place. */
  onOpenJob?: (id: string) => void
  /** Heading level for "Find remote work" — h1 when the screen is the whole page. */
  titleAs?: "h1" | "h2"
} = {}) {
  const own = useJobseekerState()
  const [state, actions] = jobseeker ?? own
  const [filters, setFilters] = React.useState<Filters>(emptyFilters)
  const [draft, setDraft] = React.useState("")
  const [sort, setSort] = React.useState("recent")
  const [page, setPage] = React.useState(1)
  const [openJob, setOpenJob] = React.useState<string | null>(null)
  const topRef = React.useRef<HTMLDivElement>(null)

  const update = (f: Filters) => {
    setFilters(f)
    setPage(1)
  }

  const results = jobs
    .filter((j) => {
      const k = filters.keyword.toLowerCase()
      if (k && !`${j.title} ${j.employer} ${j.skills.join(" ")}`.toLowerCase().includes(k)) return false
      if (filters.types.length && !filters.types.includes(j.type)) return false
      if (filters.minSalary !== "any" && j.salaryMonthly < Number(filters.minSalary)) return false
      if (filters.posted !== "any" && j.postedDays > Number(filters.posted)) return false
      if (filters.skills.length && !filters.skills.some((s) => j.skills.includes(s))) return false
      if (filters.hideApplied && state.applied[j.id]) return false
      return true
    })
    .sort((a, b) => (sort === "pay" ? b.salaryMonthly - a.salaryMonthly : a.postedDays - b.postedDays))

  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE))
  const shown = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const chips = activeChips(filters)

  const goTo = (p: number) => {
    setPage(p)
    topRef.current?.scrollIntoView({ block: "start", behavior: "smooth" })
  }

  const job = openJob ? jobs.find((j) => j.id === openJob) : undefined
  if (job) {
    return (
      <Frame anchor="job-search" framed={framed}>
        <JobPostView
          job={job}
          state={state}
          actions={actions}
          onBack={() => setOpenJob(null)}
          onOpenJob={setOpenJob}
          onApplied={onApplied}
          formatPosted={formatPosted}
        />
      </Frame>
    )
  }

  return (
    <Frame anchor="job-search" showSearch={false} framed={framed}>
      <div ref={topRef} className="flex scroll-mt-24 flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Title className="type-h2">Find remote work</Title>
          <p className="type-body-lg text-muted-foreground">
            Full-time, part-time and project jobs from employers around the world.
          </p>
        </div>
        <form
          role="search"
          className="flex gap-3"
          onSubmit={(e) => {
            e.preventDefault()
            update({ ...filters, keyword: draft.trim() })
          }}
        >
          <InputGroup className="flex-1">
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput
              aria-label="Search jobs"
              placeholder="Job title, skill, or company"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
          </InputGroup>
          <Button type="submit">Search</Button>
        </form>
      </div>

      <div className="grid items-start gap-6 @4xl/jobs:grid-cols-[260px_1fr]">
        <Card size="sm" className="hidden @4xl/jobs:flex">
          <CardHeader>
            <CardTitle>Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <JobFilters filters={filters} onChange={update} idPrefix="side" />
          </CardContent>
        </Card>

        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="@4xl/jobs:hidden">
                  <SlidersHorizontalIcon data-icon="inline-start" />
                  Filters{chips.length ? ` (${chips.length})` : ""}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="px-4">
                  <JobFilters filters={filters} onChange={update} idPrefix="sheet" />
                </div>
                <SheetFooter>
                  <SheetClose asChild>
                    <Button className="w-full">Show {results.length} jobs</Button>
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
            <p className="type-body-sm text-muted-foreground" aria-live="polite">
              <span className="font-semibold text-foreground">{results.length}</span>{" "}
              job{results.length === 1 ? "" : "s"}
            </p>
            <div data-density="compact" className="ml-auto">
              <Select value={sort} onValueChange={setSort}>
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
          </div>

          {chips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {chips.map((c) => (
                <Badge key={c.label} variant="secondary" className="pr-1">
                  {c.label}
                  <button
                    type="button"
                    aria-label={`Remove filter ${c.label}`}
                    onClick={() => update(c.clear(filters))}
                    className="inline-flex size-4 items-center justify-center rounded-full hover:bg-secondary-hover"
                  >
                    <XIcon />
                  </button>
                </Badge>
              ))}
              <Button
                variant="link"
                size="xs"
                onClick={() => {
                  setDraft("")
                  update(emptyFilters)
                }}
              >
                Clear all
              </Button>
            </div>
          )}

          {shown.length === 0 ? (
            <Card>
              <CardContent>
                <Empty>
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <SearchXIcon />
                    </EmptyMedia>
                    <EmptyTitle>No jobs match these filters</EmptyTitle>
                    <EmptyDescription>Try removing a filter or searching for a broader skill.</EmptyDescription>
                  </EmptyHeader>
                  <EmptyContent>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setDraft("")
                        update(emptyFilters)
                      }}
                    >
                      Clear all filters
                    </Button>
                  </EmptyContent>
                </Empty>
              </CardContent>
            </Card>
          ) : (
            <div className="flex flex-col gap-4">
              {shown.map((j) => (
                <JobListingCard
                  key={j.id}
                  title={j.title}
                  href="#job-search"
                  employer={j.employer}
                  type={j.type}
                  salary={j.salary}
                  posted={formatPosted ? formatPosted(j.posted) : j.posted}
                  excerpt={j.excerpt}
                  skills={j.skills}
                  isNew={j.postedDays === 0}
                  saved={state.saved.has(j.id)}
                  onSavedChange={() => actions.toggleSave(j.id, j.title)}
                  onOpen={(e) => {
                    e.preventDefault()
                    if (onOpenJob) onOpenJob(j.id)
                    else setOpenJob(j.id)
                  }}
                />
              ))}
            </div>
          )}

          {pages > 1 && (
            <Pagination className="pt-2">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#job-search"
                    aria-disabled={page === 1}
                    className={page === 1 ? "pointer-events-none opacity-50" : undefined}
                    onClick={(e) => {
                      e.preventDefault()
                      if (page > 1) goTo(page - 1)
                    }}
                  />
                </PaginationItem>
                {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                  <PaginationItem key={p}>
                    <PaginationLink
                      href="#job-search"
                      isActive={p === page}
                      onClick={(e) => {
                        e.preventDefault()
                        goTo(p)
                      }}
                    >
                      {p}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext
                    href="#job-search"
                    aria-disabled={page === pages}
                    className={page === pages ? "pointer-events-none opacity-50" : undefined}
                    onClick={(e) => {
                      e.preventDefault()
                      if (page < pages) goTo(page + 1)
                    }}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </div>
      </div>
    </Frame>
  )
}

export function JobPostScreen({
  jobseeker,
  framed = true,
  onApplied,
  jobId,
  onOpenJob,
  onBack,
  applyBlock,
  applyDisabled,
  canSave,
  closed,
  formatPosted,
  formatLastActive,
}: ScreenProps & {
  /** Controlled job id; omit to let the screen manage it. */
  jobId?: string
  onOpenJob?: (id: string) => void
  onBack?: () => void
} & Pick<React.ComponentProps<typeof JobPostView>, "applyBlock" | "applyDisabled" | "canSave" | "closed" | "formatLastActive"> = {}) {
  const own = useJobseekerState()
  const [state, actions] = jobseeker ?? own
  const [ownId, setOwnId] = React.useState("j3")
  const id = jobId ?? ownId
  const job = jobs.find((j) => j.id === id) ?? jobs[0]
  return (
    <Frame anchor="job-post" framed={framed}>
      <JobPostView
        job={job}
        state={state}
        actions={actions}
        onOpenJob={onOpenJob ?? setOwnId}
        onBack={onBack}
        onApplied={onApplied}
        applyBlock={applyBlock}
        applyDisabled={applyDisabled}
        canSave={canSave}
        closed={closed}
        formatPosted={formatPosted}
        formatLastActive={formatLastActive}
      />
    </Frame>
  )
}
