"use client"

import * as React from "react"
import {
  BookOpenIcon,
  BriefcaseIcon,
  CalendarIcon,
  CheckIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  ClockIcon,
  CreditCardIcon,
  DollarSignIcon,
  HourglassIcon,
  InfoIcon,
  LockIcon,
  MailIcon,
  PlusIcon,
  ReplyIcon,
  SearchIcon,
  SparklesIcon,
  TriangleAlertIcon,
  UserRoundIcon,
  UsersIcon,
  UserXIcon,
  type LucideIcon,
} from "lucide-react"
import { toast } from "sonner"
import { cn } from "cn"

import { initials } from "@/components/docs/screens/job-search"
import { inboxRows } from "@/components/prototype/inbox"
import { longDate } from "@/components/prototype/format"
import { PostAJobScreen } from "@/components/docs/screens/post-a-job"
import { defaultOffer, jobStats, maria, TODAY } from "@/components/prototype/data"
import type { PageId } from "@/components/prototype/flows"
import { EmployerShell, FocusShell } from "@/components/prototype/shells"
import { hiringStatusBadge, previewText, workerLabel } from "@/components/prototype/offer"
import { useProto, type Offer, type Plan, type Proto, type UpgradeReason } from "@/components/prototype/store"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { DetailItem, DetailList } from "@/components/ui/detail-list"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Illustration } from "@/components/ui/illustration"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"
import { JobPostCard, type JobPostStatus } from "@/components/ui/job-post-card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"
import { UpgradeBanner } from "@/components/ui/upgrade-banner"

/* -------------------------------------------------------------------------- */
/* Shared data & helpers                                                      */
/* -------------------------------------------------------------------------- */

type PaidPlan = Exclude<Plan, "free">

const plans: Record<PaidPlan, { name: string; price: number; features: string[] }> = {
  pro: {
    name: "Pro",
    price: 69,
    features: [
      "Job posts go live instantly",
      "See workers’ names and contact details",
      "Message any worker",
      "Up to 3 job posts",
    ],
  },
  premium: {
    name: "Premium",
    price: 99,
    features: [
      "Everything in Pro",
      "Unlimited job posts",
      "Background data check",
      "Premium hiring courses",
    ],
  },
}

const planBadgeVariant = { pro: "default", premium: "premium" } as const

/** Page that follows the current step in the flow (if any). */
function nextPage(p: Proto): PageId | undefined {
  return p.flow.steps[p.stepIndex + 1]?.page
}

/** Go to `page` as the flow's next step when it is one, otherwise jump there. */
function goForward(p: Proto, page: PageId, opts?: { state?: string }) {
  if (nextPage(p) === page) p.proceed()
  else p.navigate(page, opts)
}

/**
 * "Post a job" for a new post. Free allows one post (in review or live counts),
 * so a second one opens the post limit instead of the same form again.
 */
function postNewJob(p: Proto) {
  const hasPost = p.jobStatus === "live" || p.jobStatus === "active" || p.jobStatus === "in-review"
  if (p.plan === "free" && hasPost) p.navigate("post-job", { state: "limit" })
  else p.navigate("post-job")
}

/**
 * JobPostCard renders its "View applications" CTA as a plain anchor. Route it
 * here (before the shell's label router sees it).
 */
const APPLICATIONS_HREF = "#proto-applications"
function onApplicationsLink(open: () => void) {
  return (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest(`a[href="${APPLICATIONS_HREF}"]`)) {
      e.preventDefault()
      open()
    }
  }
}

/*
 * The plan picked on Choose a plan, waiting for payment. It only becomes the
 * account plan (`p.finishUpgrade`) after checkout succeeds.
 */
let pendingPlan: PaidPlan = "premium"
const PENDING_KEY = "ojph-proto-pending-plan"

function savePendingPlan(plan: PaidPlan) {
  pendingPlan = plan
  try {
    sessionStorage.setItem(PENDING_KEY, plan)
  } catch {}
}

function readPendingPlan(): PaidPlan {
  try {
    const v = sessionStorage.getItem(PENDING_KEY)
    if (v === "pro" || v === "premium") return v
  } catch {}
  return pendingPlan
}

/**
 * Pages that are themselves a status change (submitted, approved) set it on
 * mount, so the job record is right however you got here (flow or panel).
 */
function useJobStatusOnMount(status: Proto["jobStatus"]) {
  const set = React.useRef(useProto().setJobStatus)
  React.useEffect(() => set.current(status), [status])
}

/* -------------------------------------------------------------------------- */
/* Employer dashboard: shared model                                           */
/* -------------------------------------------------------------------------- */

/** Why review sent the post back. The dashboard and the edit form quote the same words. */
const REVIEW_REASON =
  "Your post asks applicants to pay for a background check. Employers can’t charge workers any fees on OnlineJobs.ph. Remove that line and resubmit."

/** The line the reviewer flagged; the edit form opens with it still in the description. */
const FEE_LINE = "Shortlisted applicants pay a $25 background check fee before the interview."

/** The post's description, written from the job the employer entered (title, skill, pay). */
function jobDescription(job: { title: string; salary: string; skill: string }, company: string) {
  return `${company} is a small US business hiring a ${job.title}. You’ll own our day-to-day ${job.skill.toLowerCase()} work: plan each week with us on Monday, get it done in the tools we already use, and send a short update every Friday. Full-time, 8 hours a day, with at least 4 hours overlapping US Eastern time. Pay: ${job.salary}.`
}

/** "hired" isn't a state of its own: "active" shows the team once `p.hired`. */
type DashState = "new" | "in-review" | "live" | "active" | "needs-changes"

const dashStates: DashState[] = ["new", "in-review", "live", "active", "needs-changes"]

/** What the job record is in each dashboard state (needs-changes is hidden from workers, like in-review). */
const dashJobStatus: Record<DashState, Proto["jobStatus"]> = {
  new: "none",
  "in-review": "in-review",
  "needs-changes": "needs-changes",
  live: "live",
  active: "active",
}

/** Pro's other two live posts (the third is the job from the store). Free allows 1 post, Pro 3. */
const otherPosts = [
  { id: "support", title: "Customer Support Representative", posted: longDate("2026-08-14"), applicants: 37, hits: 1204 },
  { id: "books", title: "Bookkeeper (Xero)", posted: longDate("2026-09-02"), applicants: 12, hits: 389 },
]

/**
 * Everything the dashboard shows, read from the store so it agrees with the
 * inbox, the thread, Hired workers and the job post pages.
 */
function useDashboard() {
  const p = useProto()
  const raw = p.pageState()
  const state: DashState = dashStates.includes(raw as DashState) ? (raw as DashState) : "active"
  const record = state === "active" ? "active" : state === "live" ? "live" : "in-review"
  const stats = jobStats[record]

  // Keep the job record in step with the state shown, so the sidebar, inbox and
  // Applications agree with the dashboard (e.g. no applications before it's live).
  const setJobStatus = React.useRef(p.setJobStatus)
  setJobStatus.current = p.setJobStatus
  // Only follow a state picked here (the panel's state switch). Steps pin their own jobStatus, so
  // syncing on every jobStatus change would undo a page that just set it (e.g. Resubmit → in review).
  const jobStatus = dashJobStatus[state]
  React.useEffect(() => {
    setJobStatus.current(jobStatus)
  }, [jobStatus])

  const c = p.conversation
  // A withdrawn offer is off the table: the dashboard treats it as no offer.
  const offer = c.offer && c.offer.status !== "withdrawn" ? (c.offer as OpenOffer) : null
  // The conversation's last message (events too), worded by the same helper as the Inbox.
  const last = c.messages[c.messages.length - 1]
  // A new employer (no post, in review, or just live) has an empty inbox: no fixtures, no Maria.
  const fresh = p.employerFresh || state === "new"
  // Maria's thread only exists once applications came in (or she and John talked): the store decides.
  const mariaVisible = p.threadVisible && !fresh
  // The pipeline is this job's: nobody can be messaged about it before it's live with applicants.
  const johnWrote = state === "active" && c.messages.some((m) => m.from === "employer" && m.kind !== "event")
  const mariaReplied = mariaVisible && last?.from === "worker" && (last.kind ?? "text") === "text" && last.id !== "application"
  const hired = state === "active" && p.hired
  const terms = offer ?? defaultOffer(p.job.title, p.job.salary)

  const upgraded = p.plan !== "free"
  const mariaName = upgraded ? maria.name : "Applicant"

  // After a hire, John can close the post so new applicants know it's filled (kept in the store).
  const postClosed = p.postClosed && hired
  // A closed post stops counting new applicants.
  const jobNumbers = postClosed ? { ...stats, newApplicants: 0 } : stats

  // John's conversations, exactly as the Inbox lists them (same people, previews, times and read state).
  // The unread ones in the Inbox page's order (newest first); when everything's read, the latest few.
  const rows = fresh ? [] : inboxRows(p).filter((r) => !r.archived && (r.id !== "maria" || mariaVisible))
  const unreadRows = rows.filter((r) => r.unread)
  const shownRows = (unreadRows.length ? unreadRows : rows).slice(0, 3)

  return {
    p,
    state,
    record,
    stats: jobNumbers,
    /** The post was closed after the hire (this visit only). */
    postClosed,
    closePost: () => p.setPostClosed(true),
    hasJob: state !== "new",
    /** No conversations at all yet (a new employer): the inbox shows one calm line. */
    fresh,
    lastMessage: last,
    upgraded,
    offer,
    hired,
    johnWrote,
    mariaReplied,
    mariaName,
    team: hired ? { title: terms.title, pay: terms.pay, hours: terms.hours, start: terms.start } : null,
    /** Same number as the sidebar badge and the Inbox page. */
    unread: fresh ? 0 : p.inboxUnread.employer,
    /** Inbox preview rows: the top unread conversations, in the Inbox page's order. */
    conversations: shownRows.map((r) => {
      // Free never shows a name or initials, except the worker you hired (and OnlineJobs.ph's own notices).
      const named = upgraded || r.system || (r.id === "maria" && hired)
      return {
        id: r.id,
        name: named ? r.name : "Applicant",
        // A named person shows initials; a hidden one the generic person icon.
        initials: r.system ? "OJ" : named ? initials(r.name) : "",
        preview: r.preview,
        time: r.time,
        unread: !!r.unread,
      }
    }),
  }
}

type Dashboard = ReturnType<typeof useDashboard>

/** An offer that's still on the table or was answered (withdrawn ones count as no offer). */
type OpenOffer = Offer & { status: Exclude<Offer["status"], "withdrawn"> }

/** Same words as Applications and the Inbox: Offer sent / Hired / Declined offer. */
const offerBadge: Record<OpenOffer["status"], (typeof hiringStatusBadge)[keyof typeof hiringStatusBadge]> = {
  pending: hiringStatusBadge["offer-sent"],
  accepted: hiringStatusBadge.hired,
  declined: hiringStatusBadge.declined,
}

const offerStage: Record<OpenOffer["status"], string> = { pending: "Pending", accepted: "Accepted", declined: "Declined" }

function PersonAvatar({ initials: text, className }: { initials: string; className?: string }) {
  return (
    <Avatar className={cn("size-10", className)}>
      <AvatarFallback className="bg-blue-100 type-label font-semibold text-primary">
        {text || <UserRoundIcon className="size-5" aria-hidden="true" />}
      </AvatarFallback>
    </Avatar>
  )
}

/** A count of conversations, never "messages": "1 unread conversation", "3 unread conversations". */
function unreadLabel(n: number) {
  return `${n} unread ${n === 1 ? "conversation" : "conversations"}`
}

function firstName(name: string) {
  return name.trim().split(/\s+/)[0] || name
}

/** No time-of-day greeting: employers are in many time zones. */
function greeting(p: Proto) {
  const name = firstName(p.people.employer.name)
  return p.pageState() === "new" ? `Welcome, ${name}` : `Welcome back, ${name}`
}

/* -------------------------------------------------------------------------- */
/* Employer dashboard: pieces both layouts share                              */
/* -------------------------------------------------------------------------- */

/** Mirrors JobPostCard, which has no "In review" status. Nobody can see the post yet, so no applications link. */
function InReviewJobCard() {
  const p = useProto()
  const stats = jobStats["in-review"]
  return (
    <Card size="sm" className="h-full">
      <CardHeader className="gap-3">
        <Badge variant="info">In review</Badge>
        <CardTitle className="line-clamp-2" role="heading" aria-level={3}>
          {p.job.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{stats.applicants} applicants</Badge>
          <Badge variant="secondary">{stats.hits} hits</Badge>
        </div>
        <p className="type-caption text-muted-foreground">
          {stats.posted} · {p.plan === "free" ? "approved usually within 2 working days" : "re-checked usually within a few hours"}
        </p>
      </CardContent>
      <CardFooter className="mt-auto">
        <Button variant="outline" className="w-full" onClick={() => p.navigate("post-job")}>
          Edit post
        </Button>
      </CardFooter>
    </Card>
  )
}

/** Same shape as the in-review card: review sent the post back, so it isn't visible to workers. */
function NeedsChangesJobCard() {
  const p = useProto()
  return (
    <Card size="sm" className="h-full">
      <CardHeader className="gap-3">
        <Badge variant="warning">
          <TriangleAlertIcon data-icon="inline-start" />
          Needs changes
        </Badge>
        <CardTitle className="line-clamp-2" role="heading" aria-level={3}>
          {p.job.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">0 applicants</Badge>
          <Badge variant="secondary">0 hits</Badge>
        </div>
        <p className="type-caption text-muted-foreground">Sent back {TODAY.label} · hidden from workers</p>
      </CardContent>
      {/* No button here: the review notice above carries "Fix and resubmit". */}
    </Card>
  )
}

/** The employer's live job; numbers come from `jobStats` so every screen agrees. */
function ActiveJobCard({ record, newApplicants }: { record: "live" | "active"; newApplicants?: number }) {
  const p = useProto()
  const stats = jobStats[record]
  const applicationsState = record === "active" ? "filled" : "empty"
  const [status, setStatus] = React.useState<JobPostStatus>("active")
  return (
    <div className="h-full" onClick={onApplicationsLink(() => p.navigate("applications", { state: applicationsState }))}>
      <JobPostCard
        title={p.job.title}
        status={status}
        onStatusChange={(s) => {
          setStatus(s)
          toast.success(s === "active" ? "Job post is live again" : s === "paused" ? "Job post paused" : "Job post archived")
        }}
        applicants={stats.applicants}
        hits={stats.hits}
        newApplications={newApplicants ?? stats.newApplicants}
        // "Posted today" for a post that just went live; otherwise the date ("Posted Sep 25, 2026").
        postedOn={stats.posted.replace(/^Posted /, "")}
        applicationsHref={APPLICATIONS_HREF}
        menu={
          <>
            <DropdownMenuItem onSelect={() => p.navigate("post-job")}>Edit post</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => toast.success(`Duplicated “${p.job.title}” as a draft`)}>
              Duplicate
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onSelect={() => toast("Not part of this prototype", { description: "Delete" })}>
              Delete
            </DropdownMenuItem>
          </>
        }
      />
    </div>
  )
}

/** The job after John closed it (post-hire). Mirrors JobPostCard, which has no "Closed" status. */
function ClosedJobCard() {
  const p = useProto()
  const stats = jobStats.active
  return (
    <Card size="sm" className="h-full">
      <CardHeader className="gap-3">
        <Badge variant="neutral">Closed</Badge>
        <CardTitle className="line-clamp-2" role="heading" aria-level={3}>
          {p.job.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{stats.applicants} applicants</Badge>
          <Badge variant="secondary">{stats.hits} hits</Badge>
        </div>
        <p className="type-caption text-muted-foreground">Closed today · filled by {maria.first}</p>
      </CardContent>
      <CardFooter className="mt-auto">
        <Button variant="secondary" className="w-full" onClick={() => p.navigate("applications", { state: "filled" })}>
          View applications
        </Button>
      </CardFooter>
    </Card>
  )
}

/**
 * After a hire: a quiet nudge to close the post so new applicants know it's
 * filled. Confirm, toast, and the card shows "Closed".
 */
function ClosePostPrompt({ d }: { d: Dashboard }) {
  const { p } = d
  const [open, setOpen] = React.useState(false)
  if (!d.hired || d.postClosed) return null
  return (
    <>
      <Item variant="outline" size="sm" className="items-start sm:items-center">
        <ItemMedia variant="icon">
          <CircleCheckIcon className="text-success" />
        </ItemMedia>
        <ItemContent className="min-w-48">
          <ItemDescription className="text-foreground">
            You hired {maria.first}. Close this post so new applicants know it’s filled?
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
            Close post
            <span className="sr-only">: {p.job.title}</span>
          </Button>
        </ItemActions>
      </Item>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Close “{p.job.title}”?</AlertDialogTitle>
            <AlertDialogDescription>
              It comes off the job board and stops taking applications. You keep its {jobStats.active.applicants}{" "}
              applicants and your messages with them.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep it open</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                d.closePost()
                toast.success(`Closed “${p.job.title}”`, { description: "It’s off the job board. Your applicants and messages stay where they are." })
              }}
            >
              Close post
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

/** Pro/Premium's other live posts. Only the store's job is built, so their links explain that. */
function OtherJobCard({ post }: { post: (typeof otherPosts)[number] }) {
  const p = useProto()
  const [status, setStatus] = React.useState<JobPostStatus>("active")
  const onlyThis = () => toast(`Only “${p.job.title}” is built in this prototype`)
  return (
    <div className="h-full" onClick={onApplicationsLink(onlyThis)}>
      <JobPostCard
        title={post.title}
        status={status}
        onStatusChange={(s) => {
          setStatus(s)
          toast.success(s === "active" ? "Job post is live again" : s === "paused" ? "Job post paused" : "Job post archived")
        }}
        applicants={post.applicants}
        hits={post.hits}
        postedOn={post.posted}
        applicationsHref={APPLICATIONS_HREF}
        menu={
          <>
            <DropdownMenuItem onSelect={onlyThis}>Edit post</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => toast.success(`Duplicated “${post.title}” as a draft`)}>Duplicate</DropdownMenuItem>
          </>
        }
      />
    </div>
  )
}

function ReviewNotice() {
  const p = useProto()
  return (
    <Alert variant="warning">
      <TriangleAlertIcon />
      <AlertTitle>“{p.job.title}” needs changes before it can go live</AlertTitle>
      <AlertDescription>{REVIEW_REASON}</AlertDescription>
      <AlertAction>
        <Button size="xs" onClick={() => p.navigate("post-job", { state: "edit" })}>
          Fix and resubmit
        </Button>
      </AlertAction>
    </Alert>
  )
}

function SimulateApproval() {
  const p = useProto()
  return (
    <Button variant="link" size="xs" className="self-start px-0" onClick={() => p.proceed("job-approved")}>
      Simulate approval (prototype)
    </Button>
  )
}

/** Maria on the team: who, what, when she starts and her pay. */
function TeamMember({ team }: { team: NonNullable<Dashboard["team"]> }) {
  // Named on every plan (you hired her), so her initials show on Free too.
  return (
    <Item variant="outline" className="items-start sm:items-center">
      <ItemMedia>
        <PersonAvatar initials={maria.initials} className="size-12" />
      </ItemMedia>
      <ItemContent className="min-w-48">
        <ItemTitle>
          {maria.name}
          <Badge variant="success">
            <CheckIcon data-icon="inline-start" />
            Hired
          </Badge>
        </ItemTitle>
        <ItemDescription>
          {team.title} · Starts {team.start}
        </ItemDescription>
      </ItemContent>
      <div className="flex flex-col sm:items-end">
        <span className="type-label tabular-nums">{team.pay}</span>
        <span className="type-caption text-muted-foreground">{team.hours.split(" · ")[0]}</span>
      </div>
    </Item>
  )
}

/* -------------------------------------------------------------------------- */
/* Employer dashboard A: Overview                                             */
/* -------------------------------------------------------------------------- */

function DashboardHeader() {
  const p = useProto()
  return (
    <header className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <h1 className="type-h3">{greeting(p)}</h1>
      <form
        role="search"
        className="max-w-sm min-w-0 flex-1 basis-64"
        onSubmit={(e) => {
          e.preventDefault()
          p.navigate("worker-search")
        }}
      >
        <InputGroup>
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput aria-label="Search talent" placeholder="What role are you looking to hire?" />
        </InputGroup>
      </form>
      <p className="ml-auto type-caption text-muted-foreground">PH time · Tue, 9:12 AM</p>
    </header>
  )
}

function NewJobPosts() {
  const p = useProto()
  return (
    <Card>
      <CardHeader>
        <CardTitle role="heading" aria-level={2}>
          Your job posts
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Empty className="py-4">
          <EmptyHeader>
            <EmptyMedia>
              <Illustration src="/assets/illustrations/hiring.svg" />
            </EmptyMedia>
            <EmptyTitle role="heading" aria-level={3}>
              Post your first job
            </EmptyTitle>
            <EmptyDescription>
              Describe the role and the pay. Filipino professionals start applying as soon as it’s live
              {p.plan === "free" ? " — posting is free." : "."}
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button onClick={() => goForward(p, "post-job")}>
              <PlusIcon data-icon="inline-start" />
              Post a job
            </Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}

function JobPostsSection({ d }: { d: Dashboard }) {
  const { p, state } = d
  if (state === "new") return <NewJobPosts />
  return (
    <Card>
      <CardHeader>
        <CardTitle role="heading" aria-level={2}>
          Your job posts
        </CardTitle>
        <CardAction>
          {/* The fix is the main job when review sent the post back. */}
          <Button variant={state === "needs-changes" ? "outline" : "default"} onClick={() => postNewJob(p)}>
            <PlusIcon data-icon="inline-start" />
            Post a job
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="@container flex flex-col gap-4">
        {state === "needs-changes" && <ReviewNotice />}
        <ClosePostPrompt d={d} />
        <div className="grid gap-4 @lg:grid-cols-2 @4xl:grid-cols-3">
          {state === "in-review" ? (
            <InReviewJobCard />
          ) : state === "needs-changes" ? (
            <NeedsChangesJobCard />
          ) : d.postClosed ? (
            <ClosedJobCard />
          ) : (
            <ActiveJobCard record={d.record === "live" ? "live" : "active"} newApplicants={d.stats.newApplicants} />
          )}
          {d.upgraded && !d.p.employerFresh && otherPosts.map((post) => <OtherJobCard key={post.id} post={post} />)}
        </div>
        {state === "in-review" && (
          <>
            <Alert variant="info">
              <InfoIcon />
              <AlertDescription>
                Workers can’t see this post yet. You can still edit it while it’s in review.
              </AlertDescription>
            </Alert>
            <SimulateApproval />
          </>
        )}
      </CardContent>
    </Card>
  )
}

function TeamSection({ d }: { d: Dashboard }) {
  if (!d.team) return null
  return (
    <Card>
      <CardHeader>
        <CardTitle role="heading" aria-level={2}>
          Your team
        </CardTitle>
        <CardDescription>1 worker · pay them directly, or through EasyPay</CardDescription>
      </CardHeader>
      <CardContent>
        <TeamMember team={d.team} />
      </CardContent>
      <CardFooter>
        <Button variant="secondary" className="w-full sm:w-auto" onClick={() => d.p.navigate("hired-workers")}>
          View hired workers
        </Button>
      </CardFooter>
    </Card>
  )
}

/** John's top conversations, as the Inbox lists them. `compact` sits inside a to-do row (dashboard B). */
function ConversationList({ d, compact = false }: { d: Dashboard; compact?: boolean }) {
  const { p } = d
  const open = (id: string) => (id === "maria" ? p.navigate("message-thread") : p.navigate("employer-inbox"))
  return (
    <ItemGroup className="gap-0">
      {d.conversations.map((m, i) => {
        const status = m.id === "maria" && d.offer ? offerBadge[d.offer.status] : null
        return (
          <div key={m.id} role="listitem">
            {i > 0 && <ItemSeparator className="my-1" />}
            <Item asChild size={compact ? "sm" : "default"} className={compact ? "-mx-3 w-auto" : "-mx-4 w-auto"}>
              <a
                href="#employer-inbox"
                onClick={(e) => {
                  e.preventDefault()
                  open(m.id)
                }}
              >
                <ItemMedia>
                  <PersonAvatar initials={m.initials} className={compact ? "size-8" : undefined} />
                </ItemMedia>
                <ItemContent className="min-w-0 gap-0.5">
                  <ItemTitle className={cn(!m.unread && "font-medium")}>
                    {m.name}
                    {m.unread && <span className="sr-only"> (unread)</span>}
                  </ItemTitle>
                  <ItemDescription className="line-clamp-1">{m.preview}</ItemDescription>
                </ItemContent>
                <ItemActions className="flex-col items-end gap-1">
                  <span className={cn("type-caption whitespace-nowrap", m.unread ? "font-semibold text-foreground" : "text-muted-foreground")}>
                    {m.time}
                  </span>
                  {(status || m.unread) && (
                    <span className="flex items-center gap-2">
                      {status && <Badge variant={status.variant}>{status.label}</Badge>}
                      {m.unread && <span aria-hidden="true" className="size-2 rounded-full bg-primary" />}
                    </span>
                  )}
                </ItemActions>
              </a>
            </Item>
          </div>
        )
      })}
    </ItemGroup>
  )
}

function InboxSection({ d }: { d: Dashboard }) {
  const { p } = d
  return (
    <Card>
      <CardHeader>
        <CardTitle role="heading" aria-level={2}>
          Inbox
        </CardTitle>
        {/* A new employer gets one line in the body instead. */}
        {!d.fresh && (
          <CardDescription>
            {d.unread > 0 ? unreadLabel(d.unread) : d.conversations.length ? "All read" : "No conversations yet"}
          </CardDescription>
        )}
        <CardAction>
          <Button variant="secondary" onClick={() => p.navigate("employer-inbox")}>
            View inbox
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        {d.conversations.length ? (
          <ConversationList d={d} />
        ) : d.fresh ? (
          // A new employer: nothing to read yet, and nothing to do about it.
          <p className="flex items-center gap-3 type-body-sm text-muted-foreground">
            <MailIcon aria-hidden="true" className="size-5 shrink-0" />
            {d.state === "live"
              ? "Your post is live. Messages from applicants show up here."
              : "Messages from applicants show up here once your post is live."}
          </p>
        ) : (
          <Empty className="border py-8">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <MailIcon />
              </EmptyMedia>
              <EmptyTitle role="heading" aria-level={3}>
                Your inbox is empty
              </EmptyTitle>
              <EmptyDescription>Messages from applicants and workers you contact will show up here.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </CardContent>
    </Card>
  )
}

/** Decorative: generic people, never initials (Free never shows who's who). */
function StaffIllustration() {
  return (
    <div aria-hidden="true" className="flex pb-8">
      {[0, 1, 2, 3, 4].map((n) => (
        <Avatar key={n} className="-ml-3 size-16 ring-4 ring-primary first:ml-0 even:-translate-y-3">
          <AvatarFallback className="bg-blue-100 text-primary">
            <UserRoundIcon className="size-8" />
          </AvatarFallback>
        </Avatar>
      ))}
    </div>
  )
}

function FreePlanBanner() {
  const p = useProto()
  return (
    <UpgradeBanner
      title="Upgrade to hire staff"
      illustration={<StaffIllustration />}
      action={
        <Button variant="inverse" onClick={() => p.startUpgrade("account")}>
          Upgrade my account
        </Button>
      }
    >
      <p>
        <strong>Note:</strong> You can&rsquo;t hire from a free account — it lets you gauge whether the talent
        exists. Messaging, interviewing, and hiring need an upgraded account.{" "}
        <a
          href="#scam-protection"
          onClick={(e) => {
            e.preventDefault()
            toast("Not part of this prototype", { description: "How we protect you from scams" })
          }}
        >
          This protects you from scams.
        </a>
      </p>
    </UpgradeBanner>
  )
}

function EducationSection() {
  const p = useProto()
  const unlocked = p.plan === "premium"
  return (
    <Card>
      <CardHeader>
        <CardTitle role="heading" aria-level={2} className="flex flex-wrap items-center gap-3">
          Education
          <Badge variant="success">
            {!unlocked && <LockIcon data-icon="inline-start" />}
            {unlocked ? "Included in Premium" : "Premium access"}
          </Badge>
        </CardTitle>
        <CardAction>
          {unlocked ? (
            <Button variant="outline" onClick={() => toast("Not part of this prototype", { description: "Education" })}>
              Open courses
            </Button>
          ) : (
            // A link, so the page keeps one green upgrade CTA.
            <Button variant="link" className="px-0" onClick={() => p.startUpgrade("account")}>
              Upgrade to access
            </Button>
          )}
        </CardAction>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2">
        {courses.map((c) => (
          <Card key={c.title} size="sm">
            <CardHeader className="gap-2">
              <Badge variant="secondary">{c.tag}</Badge>
              <CardTitle role="heading" aria-level={3}>
                {c.title}
              </CardTitle>
              {!unlocked && (
                <CardAction>
                  <LockIcon aria-label="Premium only" className="size-4 text-muted-foreground" />
                </CardAction>
              )}
            </CardHeader>
            <CardContent>
              <ul className="flex list-disc flex-col gap-1 pl-5 type-body-sm text-muted-foreground">
                {c.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
        <Card size="sm" className="md:col-span-2">
          <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex size-20 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
              <BookOpenIcon className="size-8" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="type-h6">Done-for-you SOP training library</h3>
              <p className="max-w-prose type-body-sm text-muted-foreground">
                Dozens of tailor-made training courses for VAs, to make them more productive in your business.
              </p>
            </div>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  )
}

const courses = [
  {
    tag: "Hiring",
    title: "One VA Away Fast Hiring Method",
    points: ["Spend less time hiring", "Make fewer mistakes", "Great hires every time"],
  },
  {
    tag: "Compliance",
    title: "Hiring Contracts and Documents",
    points: ["Contracts", "Policies and procedures", "Philippine employment norms", "Working forms"],
  },
]

function FaqRow() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 pb-2">
      <h2 className="type-h4">Still have questions?</h2>
      <Button variant="outline" onClick={() => toast("Not part of this prototype", { description: "FAQs" })}>
        View our FAQs
      </Button>
    </div>
  )
}

function OverviewDashboard({ d }: { d: Dashboard }) {
  return (
    <>
      <DashboardHeader />
      <JobPostsSection d={d} />
      <TeamSection d={d} />
      <InboxSection d={d} />
      {d.p.plan === "free" && <FreePlanBanner />}
      {/* Once someone is hired the courses are noise; the team and inbox matter. */}
      {!d.hired && <EducationSection />}
      <FaqRow />
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* Employer dashboard B: Action center                                        */
/* -------------------------------------------------------------------------- */

type Todo = {
  id: string
  icon: LucideIcon
  /** urgent = blocked on you; action = yours to do; waiting = on someone else (not counted, link only). */
  tone: "urgent" | "action" | "waiting"
  title: string
  detail?: string
  /** Extra content under the title (e.g. the unread conversations). */
  content?: React.ReactNode
  /** Rows with nothing to open yet (e.g. a post with no applications) have no button. */
  cta?: string
  /** Upgrade CTAs are always the green highlight button. */
  upgrade?: boolean
  onClick?: () => void
}

const toneStyles: Record<Todo["tone"], string> = {
  urgent: "bg-warning-subtle text-warning",
  action: "bg-secondary text-primary",
  waiting: "bg-muted text-muted-foreground",
}

/** The to-do list, most urgent first. Each item only appears when it applies. */
function useTodos(d: Dashboard): Todo[] {
  const { p, state, offer } = d
  // Someone you hired keeps their name on Free; anyone else stays anonymous.
  const who = d.upgraded || d.hired ? maria.first : "An applicant"
  const locked = !d.upgraded
  const todos: (Todo | false)[] = [
    state === "needs-changes" && {
      id: "fix",
      icon: TriangleAlertIcon,
      tone: "urgent",
      title: "Fix your job post",
      detail: `Review sent “${p.job.title}” back: it asks applicants to pay a fee.`,
      cta: "Fix and resubmit",
      onClick: () => p.navigate("post-job", { state: "edit" }),
    },
    d.mariaReplied && {
      id: "replied",
      icon: ReplyIcon,
      tone: "action",
      title: `${who} replied — waiting on you`,
      detail: previewText(d.lastMessage, "employer", p.people, p.plan, p.conversation.offer),
      // Free can read but not reply: the locked path, not a dead end.
      cta: locked ? "Upgrade to reply" : "Reply",
      upgrade: locked,
      onClick: () => (locked ? p.startUpgrade("contact") : p.navigate("message-thread")),
    },
    state === "active" &&
      offer?.status === "declined" && {
        id: "declined",
        icon: UserXIcon,
        tone: "action",
        title: `${who} declined your offer`,
        detail: `${d.stats.applicants - 1} other applicants are still waiting to hear from you.`,
        cta: "Review applicants",
        onClick: () => p.navigate("applications", { state: "filled" }),
      },
    d.record === "active" &&
      !d.hired &&
      d.stats.newApplicants > 0 && {
        id: "applicants",
        icon: UsersIcon,
        tone: "action",
        title: `${d.stats.newApplicants} new applicants for ${p.job.title}`,
        detail: `${d.stats.applicants} in total — the ones who spent more apply points are at the top.`,
        cta: "Review",
        onClick: () => p.navigate("applications", { state: "filled" }),
      },
    locked &&
      (d.record === "active" || state === "live" || state === "in-review") &&
      !d.hired && {
        id: "upgrade",
        icon: LockIcon,
        tone: "action",
        title: "Upgrade to message applicants",
        detail:
          d.record === "active"
            ? "Free accounts can read applications but can’t see names, reply or hire."
            : "When applications come in, Free accounts can read them but can’t see names, reply or hire.",
        cta: "See plans",
        upgrade: true,
        onClick: () => p.startUpgrade("contact"),
      },
    d.unread > 0 && {
      id: "unread",
      icon: MailIcon,
      tone: "action",
      title: unreadLabel(d.unread),
      // The same rows as the Inbox page: people, previews and times agree.
      content: <ConversationList d={d} compact />,
      cta: "View inbox",
      onClick: () => p.navigate("employer-inbox"),
    },
    !!d.team && {
      id: "starts",
      icon: CalendarIcon,
      tone: "action",
      title: `${maria.first} starts ${d.team.start}`,
      detail: locked
        ? `You’re on Free: ${maria.first} stays on your team, but messaging her needs a paid plan. Pay her directly or through EasyPay.`
        : "Send a welcome note and set up her first salary payment through EasyPay.",
      cta: locked ? "Upgrade to message" : `Message ${maria.first}`,
      upgrade: locked,
      onClick: () => (locked ? p.startUpgrade("contact") : p.navigate("message-thread")),
    },
    state === "active" &&
      offer?.status === "pending" && {
        id: "offer",
        icon: HourglassIcon,
        tone: "waiting",
        title: `Offer sent — ${workerLabel(p.plan)} hasn’t answered yet`,
        detail: `${offer.title} at ${offer.pay}. Most workers answer within a day.`,
        cta: "View offer",
        onClick: () => (locked ? p.startUpgrade("contact") : p.navigate("message-thread")),
      },
    state === "in-review" && {
      id: "review",
      icon: ClockIcon,
      tone: "waiting",
      title: d.upgraded ? "We’re re-checking your post — usually within a few hours" : "Your post is in review — usually within 2 working days",
      detail: `We’ll email ${p.people.employer.email} when “${p.job.title}” is live.`,
      cta: "Edit post",
      onClick: () => p.navigate("post-job"),
    },
    state === "live" && {
      id: "live",
      icon: CircleCheckIcon,
      tone: "waiting",
      title: `“${p.job.title}” is live — no applications yet`,
      detail: "Most posts get their first applicants within a day.",
      // Nothing to open yet: no button until applications come in.
    },
    state === "new" && {
      id: "first",
      icon: PlusIcon,
      tone: "action",
      title: "Post your first job",
      detail: `${p.plan === "free" ? "It’s free. " : ""}Filipino professionals start applying as soon as it’s live.`,
      cta: "Post a job",
      onClick: () => goForward(p, "post-job"),
    },
  ]
  return todos.filter((t): t is Todo => !!t)
}

/**
 * New pattern: ranked to-do rows (icon, title, wrapping detail, one CTA). The
 * first actionable row carries the page's primary; the rest are secondary.
 * Waiting rows (on someone else) only get a link and aren't counted.
 */
function TodoList({ todos }: { todos: Todo[] }) {
  const actionable = todos.filter((t) => t.tone !== "waiting")
  const first = actionable[0]
  return (
    <Card>
      <CardHeader>
        <CardTitle role="heading" aria-level={2} className="flex items-center gap-2">
          To do
          {actionable.length > 0 && (
            <Badge variant="neutral">
              {actionable.length}
              <span className="sr-only"> waiting on you</span>
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {todos.length ? (
          <ul className="flex flex-col">
            {todos.map((t) => {
              const waiting = t.tone === "waiting"
              const variant = waiting ? "link" : t.upgrade ? "highlight" : t === first ? "default" : "secondary"
              return (
                <li
                  key={t.id}
                  className={cn(
                    "flex flex-wrap gap-x-4 gap-y-3 border-b py-4 first:pt-0 last:border-0 last:pb-0",
                    // A row with a list under its title lines up at the top.
                    t.content ? "items-start" : "items-center"
                  )}
                >
                  <span aria-hidden="true" className={cn("flex size-10 shrink-0 items-center justify-center rounded-full", toneStyles[t.tone])}>
                    <t.icon className="size-5" />
                  </span>
                  <div className="flex min-w-0 flex-1 basis-56 flex-col gap-0.5">
                    <p className={cn("type-body", waiting ? "text-muted-foreground" : "font-medium")}>{t.title}</p>
                    {t.detail && <p className="type-body-sm break-words text-muted-foreground">{t.detail}</p>}
                    {t.content && <div className="mt-2">{t.content}</div>}
                  </div>
                  {t.cta && (
                    <Button size="sm" variant={variant} className="ml-14 sm:ml-0" onClick={t.onClick}>
                      {t.cta}
                    </Button>
                  )}
                </li>
              )
            })}
          </ul>
        ) : (
          <div role="status" className="flex items-center gap-3">
            <CircleCheckIcon aria-hidden="true" className="size-5 shrink-0 text-success" />
            <p className="type-body">
              You’re all caught up. <span className="text-muted-foreground">New applications and messages will show up here.</span>
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

/** One line under the pipeline: what this stage means and what's next. */
function pipelineNote(d: Dashboard, furthest: number) {
  const { state, offer, stats } = d
  const who = d.upgraded || d.hired ? maria.first : "The applicant"
  if (state === "needs-changes") return "Fix the post and resubmit — applications open once it’s approved."
  if (state === "in-review")
    return d.upgraded
      ? "Applications open once we’ve re-checked your post, usually within a few hours."
      : "Applications open once the post is approved, usually within 2 working days."
  if (state === "live") return "Your post went live today. Applicants show up here as they apply."
  if (d.team && d.postClosed) return `Post closed. ${who} starts ${d.team.start}.`
  if (d.team) return `${who} accepted — she starts ${d.team.start}. Hiring for this post is done.`
  if (offer?.status === "pending") return `Offer sent. Waiting for ${who === "The applicant" ? "the applicant" : who} to answer.`
  if (offer?.status === "declined") return `${who} declined. ${stats.applicants - 1} other applicants are still waiting.`
  if (furthest >= 2) return `You’re talking to ${who === "The applicant" ? "an applicant" : who}. Send an offer when you’re ready.`
  return `${stats.applicants} applied, ${stats.newApplicants} new. Message the ones you like to move them forward.`
}

/** New pattern: hiring pipeline — one block per stage, then progress to the furthest stage reached. */
function HiringPipeline({ d }: { d: Dashboard }) {
  const { p, offer } = d
  const stages = [
    {
      label: "Applied",
      count: d.stats.applicants,
      note: d.postClosed
        ? "Post closed"
        : d.stats.newApplicants
          ? `${d.stats.newApplicants} new`
          : d.record === "in-review"
            ? "Opens when live"
            : "None yet",
    },
    { label: "Messaged", count: d.johnWrote ? 1 : 0, note: d.johnWrote ? (d.hired ? maria.name : d.mariaName) : "No one yet" },
    { label: "Offer", count: d.state === "active" && offer ? 1 : 0, note: d.state === "active" && offer ? offerStage[offer.status] : "None sent" },
    { label: "Hired", count: d.hired ? 1 : 0, note: d.team ? `Starts ${d.team.start}` : "No one yet" },
  ]
  // Furthest stage reached: Applied 25%, Messaged 50%, Offer 75%, Hired 100%.
  const furthest = stages.reduce((n, s, i) => (s.count > 0 ? i + 1 : n), 0)
  // Free can't message, offer or hire: those stages are locked until there's something in them.
  const locked = !d.upgraded && furthest <= 1
  return (
    <Card>
      <CardHeader>
        <CardTitle role="heading" aria-level={2}>
          Hiring pipeline
        </CardTitle>
        <CardDescription>{p.job.title}</CardDescription>
      </CardHeader>
      <CardContent className="@container flex flex-col gap-4">
        <ol className="grid grid-cols-2 gap-3 @xl:grid-cols-4">
          {stages.map((s, i) => {
            const stageLocked = locked && i > 0
            return (
              <li
                key={s.label}
                className={cn(
                  "flex flex-col gap-1 rounded-xl p-4",
                  stageLocked ? "bg-muted" : s.count > 0 ? "bg-secondary" : "border border-dashed"
                )}
              >
                <span className="flex items-center gap-1.5 type-caption text-muted-foreground">
                  <span className="sr-only">Stage {i + 1}: </span>
                  {s.label}
                  {stageLocked && <LockIcon aria-label="Locked" className="size-3.5" />}
                </span>
                <span className={cn("type-h3 tabular-nums", s.count > 0 ? "text-primary" : "text-muted-foreground", stageLocked && "opacity-50")}>
                  {s.count}
                </span>
                <span className="type-caption break-words text-muted-foreground">{stageLocked ? "Paid plans" : s.note}</span>
              </li>
            )
          })}
        </ol>
        <div className="flex flex-col gap-2">
          <Progress
            value={furthest * 25}
            aria-valuetext={
              furthest ? `Stage ${furthest} of ${stages.length}: ${stages[furthest - 1].label}` : "No applications yet"
            }
            aria-label="Hiring progress"
          />
          <p className="type-caption text-muted-foreground">{pipelineNote(d, furthest)}</p>
        </div>
      </CardContent>
    </Card>
  )
}

function CompactJobPosts({ d }: { d: Dashboard }) {
  const { p, state, stats } = d
  const status =
    state === "in-review"
      ? { label: "In review", variant: "info" as const }
      : state === "needs-changes"
        ? { label: "Needs changes", variant: "warning" as const }
        : d.postClosed
          ? { label: "Closed", variant: "neutral" as const }
          : { label: "Active", variant: "success" as const }
  const open = () =>
    state === "needs-changes"
      ? p.navigate("post-job", { state: "edit" })
      : state === "in-review"
        ? p.navigate("post-job")
        : p.navigate("applications")
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle role="heading" aria-level={2}>
          Job posts
        </CardTitle>
        {/* First visit: the to-do's "Post a job" is the one way in. */}
        {d.hasJob && (
          <CardAction>
            <Button variant="outline" size="sm" onClick={() => postNewJob(p)}>
              <PlusIcon data-icon="inline-start" />
              Post a job
            </Button>
          </CardAction>
        )}
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        {d.hasJob ? (
          <>
            <ItemGroup className="gap-2">
            <Item variant="outline" size="sm" role="listitem">
              <ItemContent className="min-w-0">
                <ItemTitle className="flex-wrap">
                  {p.job.title}
                  <Badge variant={status.variant}>{status.label}</Badge>
                </ItemTitle>
                <ItemDescription>
                  {state === "needs-changes"
                    ? "Hidden from workers"
                    : d.postClosed
                      ? `${stats.applicants} applicants · Closed today`
                      : `${stats.applicants} applicants · ${stats.hits} hits · ${stats.posted}`}
                </ItemDescription>
              </ItemContent>
              {/* Needs changes: the to-do's "Fix and resubmit" is the one way in. Live with no
                  applications yet: nothing to view. */}
              {state !== "needs-changes" && !(state === "live" && stats.applicants === 0) && (
                <ItemActions>
                  <Button variant="ghost" size="xs" onClick={open}>
                    {state === "in-review" ? "Edit" : "View"}
                    <span className="sr-only"> {p.job.title}</span>
                  </Button>
                </ItemActions>
              )}
            </Item>
            {d.upgraded &&
              !d.p.employerFresh &&
              otherPosts.map((post) => (
                <Item key={post.id} variant="outline" size="sm" role="listitem">
                  <ItemContent className="min-w-0">
                    <ItemTitle className="flex-wrap">
                      {post.title}
                      <Badge variant="success">Active</Badge>
                    </ItemTitle>
                    <ItemDescription>
                      {post.applicants} applicants · {post.hits.toLocaleString("en-US")} hits · Posted {post.posted}
                    </ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <Button variant="ghost" size="xs" onClick={() => toast(`Only “${p.job.title}” is built in this prototype`)}>
                      View
                      <span className="sr-only"> {post.title}</span>
                    </Button>
                  </ItemActions>
                </Item>
              ))}
            </ItemGroup>
            <ClosePostPrompt d={d} />
            {state === "in-review" && <SimulateApproval />}
          </>
        ) : (
          <p className="type-body-sm text-muted-foreground">No job posts yet.</p>
        )}
      </CardContent>
    </Card>
  )
}

function CompactTeam({ d }: { d: Dashboard }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle role="heading" aria-level={2}>
          Your team
        </CardTitle>
        {d.team && (
          <CardAction>
            <Button variant="secondary" size="sm" onClick={() => d.p.navigate("hired-workers")}>
              View hired workers
            </Button>
          </CardAction>
        )}
      </CardHeader>
      <CardContent>
        {d.team ? (
          <TeamMember team={d.team} />
        ) : (
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <UsersIcon className="size-5" />
            </span>
            <p className="type-body-sm text-muted-foreground">
              No one yet. When a worker accepts your offer, they show up here.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function ActionCenterDashboard({ d }: { d: Dashboard }) {
  const todos = useTodos(d)
  // Same number as the To do badge: waiting rows aren't on you.
  const waitingOnYou = todos.filter((t) => t.tone !== "waiting").length
  return (
    <>
      <header className="flex flex-col gap-1">
        <h1 className="type-h3">{greeting(d.p)}</h1>
        <p className="type-body text-muted-foreground">
          {waitingOnYou === 0
            ? "Nothing needs you right now."
            : `${waitingOnYou} ${waitingOnYou === 1 ? "thing needs" : "things need"} you today.`}
        </p>
      </header>
      <TodoList todos={todos} />
      {d.hasJob && <HiringPipeline d={d} />}
      <div className="@container">
        <div className="grid gap-8 @3xl:grid-cols-2">
          <CompactJobPosts d={d} />
          <CompactTeam d={d} />
        </div>
      </div>
    </>
  )
}

export function EmployerDashboardPage() {
  const d = useDashboard()
  return (
    <EmployerShell active="Job posts">
      {d.p.variation() === "b" ? <ActionCenterDashboard d={d} /> : <OverviewDashboard d={d} />}
    </EmployerShell>
  )
}

/* -------------------------------------------------------------------------- */
/* Post a Job                                                                 */
/* -------------------------------------------------------------------------- */

/**
 * Post limit: Free allows 1 job post, Pro 3 (Premium has no limit, so it never
 * shows this). Close one or upgrade to keep posting.
 */
function PostLimit({ onFreed }: { onFreed: () => void }) {
  const p = useProto()
  const free = p.plan === "free"
  // The store's job with its real numbers (a post in review still counts toward the limit).
  const record = p.jobStatus === "in-review" || p.jobStatus === "live" ? p.jobStatus : "active"
  const main = jobStats[record]
  // Closed after the hire (dashboard "Close job post"): it no longer uses a slot.
  const mainClosed = p.postClosed && p.hired
  const posts = [
    {
      id: "main",
      title: p.job.title,
      when: mainClosed ? "Closed today" : record === "in-review" ? main.posted : `Posted ${main.posted.replace(/^Posted /, "")}`,
      applicants: main.applicants,
      inReview: record === "in-review",
      closed: mainClosed,
    },
    ...(free || p.employerFresh ? [] : otherPosts.map((o) => ({ id: o.id, title: o.title, when: `Posted ${o.posted}`, applicants: o.applicants, inReview: false, closed: false }))),
  ]
  const [closing, setClosing] = React.useState<(typeof posts)[number] | null>(null)
  // Keep the last post's words while the dialog animates out (closing is already null then).
  const lastClosing = React.useRef(closing)
  if (closing) lastClosing.current = closing
  const shown = closing ?? lastClosing.current
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <h1 className="type-h2 text-center">Post a Job</h1>
      <Card>
        <CardHeader>
          <CardTitle role="heading" aria-level={2}>
            {mainClosed
              ? "You have 1 free job post slot"
              : free
                ? "Free accounts can have 1 job post"
                : "You’ve used all 3 job posts on Pro"}
          </CardTitle>
          <CardDescription>
            {mainClosed
              ? `You closed “${p.job.title}” after hiring, so it no longer counts toward your ${free ? "1 job post" : "3 job posts"}.`
              : free
                ? "Close your current post to write a new one, or upgrade to Pro for 3 job posts that go live instantly."
                : "Close a post you’ve filled or no longer need to free a slot, or move to Premium for unlimited posts."}
          </CardDescription>
          {mainClosed && (
            <CardAction>
              <Button size="sm" onClick={onFreed}>
                Write a new post
              </Button>
            </CardAction>
          )}
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <ItemGroup className="gap-2">
            {posts.map((post) => (
              <Item key={post.id} variant="outline" size="sm" role="listitem">
                <ItemContent className="min-w-0 basis-48">
                  <ItemTitle className="flex-wrap">
                    {post.title}
                    {post.closed ? (
                      <Badge variant="neutral">Closed</Badge>
                    ) : post.inReview ? (
                      <Badge variant="info">In review</Badge>
                    ) : (
                      <Badge variant="success">Active</Badge>
                    )}
                  </ItemTitle>
                  <ItemDescription>
                    {post.applicants} applicants · {post.when}
                  </ItemDescription>
                </ItemContent>
                {!post.closed && (
                  <ItemActions>
                    <Button variant="outline" size="sm" onClick={() => setClosing(post)}>
                      Close post
                      <span className="sr-only">: {post.title}</span>
                    </Button>
                  </ItemActions>
                )}
              </Item>
            ))}
          </ItemGroup>
          <div className="flex flex-col items-center gap-3 rounded-xl bg-highlight-subtle p-4 text-center sm:flex-row sm:text-left">
            <p className="flex-1 type-body-sm">
              {free ? (
                <>
                  <span className="font-semibold">Pro</span> has 3 job posts that skip the approval wait, plus contact
                  details and messaging — ${plans.pro.price}/mo.
                </>
              ) : (
                <>
                  <span className="font-semibold">Premium</span> has unlimited job posts, plus background data checks — $
                  {plans.premium.price}/mo.
                </>
              )}
            </p>
            <Button
              variant="highlight"
              className="w-full sm:w-auto"
              onClick={() => {
                savePendingPlan(free ? "pro" : "premium")
                // The edge-case flow goes straight to paying for the plan named on the button.
                if (!free && nextPage(p) === "checkout") {
                  // Go to the next step, but as a fresh card form (that step's demo state is "declined").
                  p.proceed()
                  p.setPageState("form", "checkout")
                }
                else p.startUpgrade("account")
              }}
            >
              {free ? "See plans" : "Upgrade to Premium (unlimited)"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={!!closing} onOpenChange={(open) => !open && setClosing(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Close “{shown?.title}”?</AlertDialogTitle>
            <AlertDialogDescription>
              {shown?.applicants
                ? `It comes off the job board and stops taking applications. You keep its ${shown.applicants} applicants and your messages with them.`
                : "It comes off the job board and won’t take applications."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep it open</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                toast.success(`Closed “${closing?.title}”`, {
                  description: free ? "You can post a new job now." : "You have 1 free job post slot on Pro.",
                })
                setClosing(null)
                onFreed()
              }}
            >
              Close post
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

export function PostJobPage() {
  const p = useProto()
  const state = p.pageState()
  const upgraded = p.plan !== "free" ? plans[p.plan].name : undefined
  const editing = state === "edit"
  // After closing a post to free a slot, the new post starts empty.
  const [blank, setBlank] = React.useState(false)

  // Premium has no post limit, so it gets the normal form.
  if (state === "limit" && p.plan !== "premium") {
    return (
      <EmployerShell active="Job posts">
        <PostLimit
          onFreed={() => {
            setBlank(true)
            p.setPageState("default")
          }}
        />
      </EmployerShell>
    )
  }

  const description = jobDescription(p.job, p.people.employer.company)
  const contact = { email: p.people.employer.email, contactPerson: p.people.employer.name }

  return (
    <EmployerShell active="Job posts">
      <PostAJobScreen
        // Fresh form when switching between a new post and the fix.
        key={`${state}-${blank}`}
        titleAs="h1"
        pageTitle={editing ? "Edit job post" : undefined}
        // The job is full-time (the offer and Applications say so); a blank post starts at "Any".
        defaultEmploymentType={blank ? "any" : "full"}
        upgradedPlan={upgraded}
        defaultValues={
          blank && !editing
            ? contact
            : {
                ...p.job,
                description: editing ? `${description}\n\n${FEE_LINE}` : description,
                ...contact,
              }
        }
        notice={
          editing ? (
            <Alert variant="warning">
              <TriangleAlertIcon />
              <AlertTitle>Review sent this post back</AlertTitle>
              <AlertDescription>{REVIEW_REASON}</AlertDescription>
            </Alert>
          ) : upgraded ? undefined : (
            <Alert variant="warning">
              <InfoIcon />
              <AlertDescription>
                On a free account you can read every application to this job, so you can judge whether the right person
                is out there — like a free trial. You won’t see applicants’ names or contact details.{" "}
                <a
                  href="#choose-plan"
                  className="font-semibold"
                  onClick={(e) => {
                    e.preventDefault()
                    savePendingPlan("premium")
                    p.startUpgrade("post")
                  }}
                >
                  Upgrade
                </a>{" "}
                to see them.
              </AlertDescription>
            </Alert>
          )
        }
        salaryPlaceholder="e.g. $1,000/mo or $6/hr (USD)"
        salaryInfo="Pay is in US dollars. Include the period, e.g. $1,000/mo or $6/hr."
        // "Submit and upgrade" is an upgrade CTA: green. The free submit stays the primary.
        upgradeVariant="highlight"
        // ID Proof scores are out of 100 (Maria's is 93).
        idProof={{
          label: "Minimum ID Proof score",
          options: [
            { value: "0", label: "Any" },
            { value: "50", label: "50+" },
            { value: "80", label: "80+" },
            { value: "90", label: "90+" },
          ],
        }}
        submitLabel={editing ? "Resubmit for approval" : undefined}
        submitNote={
          editing
            ? upgraded
              ? `On ${upgraded}, a post that was sent back gets a quick re-check, usually within a few hours. It goes live as soon as it’s approved.`
              : "We’ll check your changes, usually within 2 working days."
            : undefined
        }
        validate={
          editing
            ? (data) =>
                /\bfees?\b/i.test(data.description)
                  ? { description: "Remove the background check fee. Workers can’t be charged any fees." }
                  : {}
            : undefined
        }
        onUpgrade={() => {
          savePendingPlan("premium")
          p.startUpgrade("post")
        }}
        onHelp={() => toast("Not part of this prototype", { description: "Need help hiring?" })}
        onSubmit={(mode, data) => {
          // An established account posting another job: it goes live beside the main post,
          // which keeps its applicants, conversation and hire.
          if (!editing && mode === "post" && !p.employerNew) {
            toast.success(`“${data.title}” is live`, { description: "Applicants will show up in your Inbox." })
            p.navigate("employer-dashboard")
            return
          }
          p.setJob({ title: data.title, salary: data.salary, skill: data.skill })
          if (editing) {
            p.setJobStatus("in-review")
            toast.success("Resubmitted for approval", {
              description: upgraded ? "We’ll re-check it, usually within a few hours." : "We’ll check it, usually within 2 working days.",
            })
            // Back to the dashboard with the post in review (the flow's next step is a different story: the post limit).
            p.navigate("employer-dashboard", { state: "in-review" })
          } else if (mode === "post") {
            p.setJobStatus("live")
            goForward(p, "job-live")
          } else if (mode === "upgrade") {
            savePendingPlan("premium")
            p.startUpgrade("post")
          } else {
            p.setJobStatus("in-review")
            if (p.flow.id === "post-free") p.proceed()
            else p.navigate("job-submitted")
          }
        }}
      />
    </EmployerShell>
  )
}

/* -------------------------------------------------------------------------- */
/* Path A: submitted, approved                                                */
/* -------------------------------------------------------------------------- */

function JobSummary() {
  const { job } = useProto()
  return (
    <DetailList layout="grid" className="rounded-xl border p-4 text-left">
      <DetailItem icon={BriefcaseIcon} label="Job title">
        {job.title}
      </DetailItem>
      <DetailItem icon={DollarSignIcon} label="Wage / Salary">
        {job.salary}
      </DetailItem>
    </DetailList>
  )
}

export function JobSubmittedPage() {
  const p = useProto()
  useJobStatusOnMount("in-review")
  return (
    <EmployerShell active="Job posts">
      <Card className="mx-auto w-full max-w-xl">
        <CardContent className="flex flex-col items-center gap-6 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-secondary text-primary">
            <ClockIcon className="size-7" />
          </span>
          <div className="flex flex-col gap-2">
            <h1 className="type-h3">{p.plan === "free" ? "Your job is in review" : "Your changes are in review"}</h1>
            <p className="mx-auto max-w-md type-body text-muted-foreground">
              {p.plan === "free"
                ? "We check every post to keep OnlineJobs.ph safe for workers, usually within 2 working days — "
                : `On ${plans[p.plan].name}, a post that was sent back gets a quick re-check, usually within a few hours — `}
              we’ll email you at <span className="font-medium text-foreground">{p.people.employer.email}</span> when it’s
              live.
            </p>
          </div>

          <JobSummary />

          {p.plan === "free" && (
          <section
            aria-labelledby="skip-wait"
            className="flex w-full flex-col gap-3 rounded-xl border border-success-border bg-highlight-subtle p-4 text-left"
          >
            <h2 id="skip-wait" className="type-label font-semibold text-success">
              Don’t want to wait?
            </h2>
            <p className="type-body-sm text-foreground">
              Upgrade and your job is approved instantly — plus you can see applicants’ contact details.
            </p>
            <Button
              variant="highlight"
              className="w-full"
              onClick={() => {
                savePendingPlan("premium")
                p.startUpgrade("post")
              }}
            >
              Upgrade to post now
            </Button>
          </section>
          )}

          <Button variant="outline" className="w-full" onClick={() => p.proceed("employer-dashboard")}>
            Go to dashboard
          </Button>
        </CardContent>
      </Card>
    </EmployerShell>
  )
}

/**
 * "Your job is live", however it got there (approved on Free, or paid and
 * posted instantly): one illustration, the heading, one line, the dashboard
 * button, then the post card. JobApproved and JobLive both use it.
 */
function JobLiveOutcome({ badge, note, children }: { badge?: React.ReactNode; note?: string; children?: React.ReactNode }) {
  const p = useProto()
  return (
    <EmployerShell active="Job posts">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
        <Card role="status">
          <CardContent className="flex flex-col items-center gap-6 text-center">
            <Illustration src="/assets/illustrations/hiring.svg" />
            <div className="flex flex-col items-center gap-2">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <h1 className="type-h3">Your job is live</h1>
                {badge}
              </div>
              {note && <p className="type-caption text-muted-foreground">{note}</p>}
              <p className="max-w-md type-body text-muted-foreground">
                “{p.job.title}” is now visible to workers. Applications will show up on the Applications page.
              </p>
            </div>
            <div className="flex w-full flex-col items-center gap-2">
              {/* No "View applications" here: there are none yet, and the post card below links to them. */}
              <Button className="w-full sm:w-auto sm:min-w-80" onClick={() => p.navigate("employer-dashboard", { state: "live" })}>
                Go to dashboard
              </Button>
              {children}
            </div>
          </CardContent>
        </Card>

        <section aria-labelledby="your-posts" className="flex flex-col gap-4">
          <h2 id="your-posts" className="type-h5">
            Your job posts
          </h2>
          <div className="max-w-sm">
            <ActiveJobCard record="live" />
          </div>
        </section>
      </div>
    </EmployerShell>
  )
}

export function JobApprovedPage() {
  useJobStatusOnMount("live")
  // This notice arrives ~2 working days after "Submitted today", so no calendar date here.
  return <JobLiveOutcome note="Approved today — we’ve emailed you too" />
}

/* -------------------------------------------------------------------------- */
/* Path B: choose a plan, checkout, live                                      */
/* -------------------------------------------------------------------------- */

function choosePlanCopy(reason: UpgradeReason, jobTitle: string) {
  if (reason === "contact")
    return {
      title: "Upgrade to contact workers",
      lead: "Free accounts can browse. Upgrade to see workers’ full names and contact details, and to message them directly.",
    }
  if (reason === "post")
    return {
      title: "Choose a plan to post now",
      lead: `Your job is saved. Upgrade and “${jobTitle}” goes live immediately.`,
    }
  return {
    title: "Upgrade your account",
    lead: "Post jobs instantly, see contact details and message any worker. Cancel anytime.",
  }
}

function PlanCard({ id, onChoose }: { id: PaidPlan; onChoose: (plan: PaidPlan) => void }) {
  const { plan: current } = useProto()
  const plan = plans[id]
  const recommended = id === "premium"
  const isCurrent = current === id
  return (
    <Card className={cn("h-full", recommended && "border-highlight")}>
      <CardHeader>
        <CardTitle role="heading" aria-level={2}>
          {plan.name}
        </CardTitle>
        {(recommended || isCurrent) && (
          <CardAction>
            <Badge variant={isCurrent ? "secondary" : "highlight"}>{isCurrent ? "Current plan" : "Recommended"}</Badge>
          </CardAction>
        )}
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <p className="flex items-baseline gap-1">
          <span className="type-h2">${plan.price}</span>
          <span className="type-body-sm text-muted-foreground">/mo</span>
        </p>
        <ul className="flex flex-col gap-3">
          {plan.features.map((f) => (
            <li key={f} className="flex gap-2 type-body-sm">
              <CheckIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
              {f}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="mt-auto">
        <Button
          className="w-full"
          variant={recommended ? "highlight" : "outline"}
          disabled={isCurrent}
          onClick={() => onChoose(id)}
        >
          {isCurrent ? "Your current plan" : `Choose ${plan.name}`}
        </Button>
      </CardFooter>
    </Card>
  )
}

export function ChoosePlanPage() {
  const p = useProto()
  const reason = p.upgrade.reason
  const copy = choosePlanCopy(reason, p.job.title)
  return (
    <FocusShell area="employer" onBack={p.cancelUpgrade}>
      <div className="flex w-full max-w-3xl flex-col gap-8">
        <div className="flex flex-col gap-2 text-center">
          <h1 className="type-h2">{copy.title}</h1>
          <p className="mx-auto max-w-xl type-body-lg text-muted-foreground">{copy.lead}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {(["pro", "premium"] as const).map((id) => (
            <PlanCard
              key={id}
              id={id}
              onChoose={(plan) => {
                savePendingPlan(plan)
                goForward(p, "checkout")
              }}
            />
          ))}
        </div>

        <div className="flex justify-center">
          {reason === "post" ? (
            <Button variant="link" onClick={() => p.navigate("job-submitted")}>
              Keep it free — submit for approval instead
            </Button>
          ) : (
            <Button variant="link" onClick={p.cancelUpgrade}>
              Not now — stay on the free plan
            </Button>
          )}
        </div>
      </div>
    </FocusShell>
  )
}

/* Card field formatting & validation ---------------------------------------- */

function formatCardNumber(v: string) {
  return v
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ")
}

function formatExpiry(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 4)
  return d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d
}

type CardErrors = Partial<Record<"number" | "expiry" | "cvc", string>>

function validateCard(number: string, expiry: string, cvc: string): CardErrors {
  const errors: CardErrors = {}
  if (number.replace(/\D/g, "").length !== 16) errors.number = "Enter the 16-digit card number."
  const d = expiry.replace(/\D/g, "")
  const month = Number(d.slice(0, 2))
  const year = 2000 + Number(d.slice(2, 4))
  const now = new Date()
  if (d.length !== 4 || month < 1 || month > 12) errors.expiry = "Enter the expiry as MM / YY."
  else if (year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1))
    errors.expiry = "This card has expired."
  if (!/^\d{3,4}$/.test(cvc)) errors.cvc = "Enter the 3 or 4 digits on the back."
  return errors
}

/** Test card that always declines (Stripe's convention). */
const DECLINED_CARD = "4000 0000 0000 0002"

export function CheckoutPage() {
  const p = useProto()
  // On Pro the only upgrade is Premium, whatever was picked earlier in the session.
  const [planId] = React.useState<PaidPlan>(() => (p.plan === "pro" ? "premium" : readPendingPlan()))
  const plan = plans[planId]
  const posting = p.upgrade.reason === "post"
  const declined = p.pageState() === "declined"
  // Opened straight on the declined state: show the card that just failed.
  const [number, setNumber] = React.useState(declined ? DECLINED_CARD : "")
  const [expiry, setExpiry] = React.useState(declined ? "12 / 29" : "")
  const [cvc, setCvc] = React.useState(declined ? "123" : "")
  const [errors, setErrors] = React.useState<CardErrors>({})
  const [submitted, setSubmitted] = React.useState(false)
  const [paying, setPaying] = React.useState(false)
  const payTimer = React.useRef<number | undefined>(undefined)

  // After a decline, put the cursor back in the card number once it's enabled again.
  const refocus = React.useRef(false)
  React.useEffect(() => {
    if (!paying && declined && refocus.current) {
      refocus.current = false
      document.getElementById("card-number")?.focus()
    }
  }, [paying, declined])

  // Never finish a payment after the page is gone.
  React.useEffect(() => () => window.clearTimeout(payTimer.current), [])

  // After the first attempt, errors update as the fields change.
  React.useEffect(() => {
    if (submitted) setErrors(validateCard(number, expiry, cvc))
  }, [submitted, number, expiry, cvc])

  function pay(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
    const next = validateCard(number, expiry, cvc)
    setErrors(next)
    const first = (Object.keys(next) as (keyof CardErrors)[])[0]
    if (first) {
      document.getElementById(`card-${first}`)?.focus()
      return
    }
    setPaying(true)
    payTimer.current = window.setTimeout(() => {
      if (number === DECLINED_CARD) {
        setPaying(false)
        p.setPageState("declined")
        refocus.current = true
        return
      }
      toast.success(`You’re on ${plan.name}`, {
        description: posting
          ? `“${p.job.title}” is live now.`
          : p.upgrade.reason === "contact"
            ? "Contact details and messaging are unlocked."
            : "Instant job posts, contact details and messaging are unlocked.",
      })
      p.finishUpgrade(planId)
    }, 1200)
  }

  // Back and "Change" return to the plans, wherever checkout was opened from.
  const toPlans = () => (p.flow.steps[p.stepIndex - 1]?.page === "choose-plan" ? p.back() : p.navigate("choose-plan"))

  const price = `$${plan.price}`
  return (
    <FocusShell area="employer" onBack={toPlans}>
      <Card className="w-full max-w-lg">
        <CardHeader>
          <h1 className="type-h3">Checkout</h1>
        </CardHeader>

        <CardContent className="flex flex-col gap-3">
          <h2 className="sr-only">Order summary</h2>
          <div className="flex items-baseline justify-between gap-4 type-body">
            <span>
              {plan.name} · monthly{" "}
              <Button variant="link" className="h-auto p-0 type-body-sm" onClick={toPlans}>
                Change
              </Button>
            </span>
            <span className="tabular-nums">{price}.00</span>
          </div>
          {posting && (
            <div className="flex items-baseline justify-between gap-4 type-body-sm">
              <span className="min-w-0 text-muted-foreground">Job post: {p.job.title}</span>
              <span className="shrink-0 font-medium text-success">Posts instantly</span>
            </div>
          )}
          <Separator />
          <div className="flex items-baseline justify-between gap-4 type-body font-semibold">
            <span>Due today</span>
            <span className="tabular-nums">{price}.00</span>
          </div>
        </CardContent>

        <CardContent>
          <form noValidate onSubmit={pay} className="flex flex-col gap-6">
            {declined && (
              <Alert variant="destructive">
                <CircleAlertIcon />
                <AlertTitle>Payment didn’t go through</AlertTitle>
                <AlertDescription>
                  Your card was declined. Nothing was charged. Try another card or contact your bank.
                </AlertDescription>
              </Alert>
            )}
            <FieldGroup>
              <Field data-invalid={!!errors.number || declined || undefined}>
                <FieldLabel htmlFor="card-number" required>
                  Card number
                </FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <CreditCardIcon />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="card-number"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="1234 1234 1234 1234"
                    value={number}
                    onChange={(e) => {
                      setNumber(formatCardNumber(e.target.value))
                      // A new number is a new attempt: drop the decline.
                      if (declined) p.setPageState("form")
                    }}
                    aria-invalid={!!errors.number || declined || undefined}
                    disabled={paying}
                    required
                  />
                </InputGroup>
                <FieldError>{errors.number ?? (declined ? "This card was declined. Use a different card." : undefined)}</FieldError>
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field data-invalid={!!errors.expiry || undefined}>
                  <FieldLabel htmlFor="card-expiry" required>
                    Expiry
                  </FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      id="card-expiry"
                      inputMode="numeric"
                      autoComplete="cc-exp"
                      placeholder="MM / YY"
                      value={expiry}
                      onChange={(e) => {
                        const v = e.target.value
                        // Let backspace remove the " / " separator naturally.
                        setExpiry(v.endsWith(" /") ? v.slice(0, 2) : formatExpiry(v))
                      }}
                      aria-invalid={!!errors.expiry || undefined}
                      disabled={paying}
                      required
                    />
                  </InputGroup>
                  <FieldError>{errors.expiry}</FieldError>
                </Field>
                <Field data-invalid={!!errors.cvc || undefined}>
                  <FieldLabel htmlFor="card-cvc" required>
                    CVC
                  </FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      id="card-cvc"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      placeholder="123"
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                      aria-invalid={!!errors.cvc || undefined}
                      disabled={paying}
                      required
                    />
                  </InputGroup>
                  <FieldError>{errors.cvc}</FieldError>
                </Field>
              </div>
            </FieldGroup>

            <div className="flex flex-col items-center gap-3">
              <Button type="submit" className="w-full" disabled={paying}>
                {paying ? (
                  <>
                    <Spinner data-icon="inline-start" />
                    Processing payment…
                  </>
                ) : posting ? (
                  `Pay ${price} and post job`
                ) : (
                  `Pay ${price}`
                )}
              </Button>
              <p className="flex items-center gap-1.5 type-caption text-muted-foreground">
                <LockIcon aria-hidden="true" className="size-3.5" />
                Secure payment · cancel anytime
              </p>
            </div>
          </form>
        </CardContent>

        <CardFooter className="flex-col justify-center gap-1 border-t">
          <Button
            variant="ghost"
            size="xs"
            disabled={paying}
            onClick={() => {
              setNumber("4242 4242 4242 4242")
              if (declined) p.setPageState("form")
              setExpiry("12 / 29")
              setCvc("123")
            }}
          >
            <SparklesIcon data-icon="inline-start" />
            Fill a test card (prototype)
          </Button>
          <p className="type-caption text-muted-foreground">Use {DECLINED_CARD} to see a decline.</p>
        </CardFooter>
      </Card>
    </FocusShell>
  )
}

export function JobLivePage() {
  const p = useProto()
  useJobStatusOnMount("live")
  return (
    <JobLiveOutcome
      badge={p.plan !== "free" && <Badge variant={planBadgeVariant[p.plan]}>{plans[p.plan].name}</Badge>}
      note="Posted instantly — no approval wait"
    >
      <Button variant="link" onClick={() => postNewJob(p)}>
        Post another job
      </Button>
    </JobLiveOutcome>
  )
}
