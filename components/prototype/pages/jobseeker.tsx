"use client"

import * as React from "react"
import {
  ArrowRightIcon,
  BellIcon,
  CircleSlashIcon,
  CheckIcon,
  CoinsIcon,
  EyeIcon,
  FileTextIcon,
  MailIcon,
  MessageSquareIcon,
  SendIcon,
  ShieldAlertIcon,
  Trash2Icon,
  UserRoundPenIcon,
  UserSearchIcon,
} from "lucide-react"
import { toast } from "sonner"

import { JobPostScreen, jobs, type Job } from "@/components/docs/screens/job-search"
import { JobseekerShell, PROTO_HREF } from "@/components/prototype/shells"
import { maria, TODAY } from "@/components/prototype/data"
import { longDate } from "@/components/prototype/format"
import { useProto } from "@/components/prototype/store"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { ApplyPointsBadge } from "@/components/ui/apply-points-badge"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Illustration } from "@/components/ui/illustration"
import { JobListingCard } from "@/components/ui/job-listing-card"
import { JobTypeBadge } from "@/components/ui/job-type-badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

/* -------------------------------------------------------------------------- */
/* Shared bits                                                                */
/* -------------------------------------------------------------------------- */

function jobById(id: string): Job {
  return jobs.find((j) => j.id === id) ?? jobs[0]
}

function pointsLabel(n: number) {
  return `${n} apply point${n === 1 ? "" : "s"}`
}

/** `iso` shifted by whole days (UTC, so no time zone can move it). */
function addDays(iso: string, days: number) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number)
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10)
}

/** List style for a day (see `format.ts`): "Just now" for today's (this session's), "Yesterday", "Sep 27". */
function listDay(iso: string) {
  if (iso === TODAY.iso) return "Just now"
  if (iso === addDays(TODAY.iso, -1)) return "Yesterday"
  return longDate(iso).replace(/, \d{4}$/, "")
}

/** "Just now" / "Yesterday" mid-sentence ("Applied just now"); dates stay as they are. */
function inSentence(label: string) {
  return label === "Just now" || label === "Yesterday" ? label.toLowerCase() : label
}

/** The job seeds' employer "Last active" ("2 days ago") as a list-style day ("Sep 27"). */
function lastActiveDay(value: string) {
  const ago = value.match(/^(\d+) days ago$/)
  return ago ? listDay(addDays(TODAY.iso, -Number(ago[1]))) : value
}

/** Page title + one-line description, with an optional control on the right. */
function PageHeader({
  title,
  description,
  children,
}: {
  title: string
  description: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-2">
        <h1 className="type-h1">{title}</h1>
        <p className="type-body text-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  )
}

/** The page's own column: same max width on every jobseeker page here. */
function PageColumn({ children }: { children: React.ReactNode }) {
  return <div className="@container/page mx-auto flex w-full max-w-5xl flex-col gap-8">{children}</div>
}

/* -------------------------------------------------------------------------- */
/* Job post                                                                   */
/* -------------------------------------------------------------------------- */

/** The day an employer filled a closed job: two days after posting, never after today. */
function closedOn(job: Job) {
  const iso = addDays(job.posted, 2)
  return longDate(iso < TODAY.iso ? iso : TODAY.iso)
}

/** Profile completion in the "incomplete" state (photo and skills missing). */
const PROFILE_DONE = 70

/** Why Apply is blocked in the edge-case states (`job-post`: closed, no-points, incomplete). */
function ApplyBlock({ state, job }: { state: string; job: Job }) {
  const p = useProto()
  if (state === "closed")
    return (
      <Alert>
        <CircleSlashIcon />
        <AlertTitle>This job is closed</AlertTitle>
        <AlertDescription>
          {job.employer} filled the role on {closedOn(job)}. Similar jobs are still taking applications.
        </AlertDescription>
        <AlertAction>
          <Button size="xs" onClick={() => p.navigate("job-search")}>
            See similar jobs
          </Button>
        </AlertAction>
      </Alert>
    )
  if (state === "no-points")
    return (
      <Alert variant="warning">
        <CoinsIcon />
        <AlertTitle>You’re out of apply points</AlertTitle>
        <AlertDescription className="flex flex-col items-start gap-1">
          <span>
            You’ve used all 12 apply points for September. They refresh on Oct 1 — save this job so you can apply
            then.
          </span>
          <Button
            variant="link"
            className="h-auto p-0 text-left type-body-sm whitespace-normal"
            onClick={() =>
              toast("Premium jobseeker plans aren’t part of this prototype", {
                description: "Premium gives you more apply points every month.",
              })
            }
          >
            Need more points? See premium plans
          </Button>
        </AlertDescription>
      </Alert>
    )
  if (state === "incomplete")
    return (
      <Alert variant="info">
        <UserRoundPenIcon />
        <AlertTitle>Finish your profile to apply</AlertTitle>
        <AlertDescription className="flex flex-col gap-3">
          <span>Employers skip profiles without a photo and skills. Add both and you can apply right away.</span>
          <span className="flex items-center gap-3">
            <Progress
              value={PROFILE_DONE}
              aria-valuetext={`${PROFILE_DONE}% complete`}
              aria-label="Profile completion"
              className="max-w-56"
            />
            <span className="type-caption font-semibold whitespace-nowrap">{PROFILE_DONE}% done</span>
          </span>
        </AlertDescription>
        <AlertAction>
          <Button size="xs" onClick={() => p.navigate("onboarding-profile")}>
            Finish profile
          </Button>
        </AlertAction>
      </Alert>
    )
  return null
}

export function JobPostPage() {
  const p = useProto()
  const state = p.pageState()
  const job = jobById(p.jobId)
  // Out of points is shown, not stored: the balance stays as it is for every other page.
  const jobseeker: [typeof p.jobseeker, typeof p.jobseekerActions] =
    state === "no-points" ? [{ ...p.jobseeker, balance: 0 }, p.jobseekerActions] : [p.jobseeker, p.jobseekerActions]
  const blocked = state === "closed" || state === "no-points" || state === "incomplete"
  return (
    <JobseekerShell active="Job board">
      {/* JobPostView titles the job with an h2; this keeps the outline in order. */}
      <h1 className="sr-only">Job post: {job.title}</h1>
      <div className="mx-auto w-full max-w-6xl">
        <JobPostScreen
          framed={false}
          jobId={p.jobId}
          jobseeker={jobseeker}
          applyBlock={blocked ? <ApplyBlock state={state} job={job} /> : undefined}
          applyDisabled={state === "no-points"}
          // A closed job can't be applied to later, so there's nothing to save it for.
          canSave={state !== "closed"}
          closed={state === "closed"}
          formatPosted={longDate}
          formatLastActive={lastActiveDay}
          onOpenJob={p.setJobId}
          onBack={() => p.navigate("job-search")}
          onApplied={(id) => {
            p.setJobId(id)
            p.proceed("application-sent")
          }}
        />
      </div>
    </JobseekerShell>
  )
}

/* -------------------------------------------------------------------------- */
/* Application sent                                                           */
/* -------------------------------------------------------------------------- */

const nextSteps = [
  {
    icon: EyeIcon,
    title: "The employer reviews your application",
    text: "They see your profile, your cover letter and the apply points you spent.",
  },
  {
    icon: MailIcon,
    title: "If they’re interested, they’ll reach out",
    text: "You’ll get a message and an email from us as soon as they reply.",
  },
  {
    icon: BellIcon,
    title: "Most employers reply within a week",
    text: "No reply after two weeks usually means they’ve hired someone else. Keep applying.",
  },
]

function SafetyTipsDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="link" className="h-auto p-0 type-body-sm">
          Read our safety tips
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Stay safe while you job hunt</DialogTitle>
          <DialogDescription>
            Real employers on OnlineJobs.ph pay you — never the other way around.
          </DialogDescription>
        </DialogHeader>
        <ul className="flex list-disc flex-col gap-2 pl-5 type-body">
          <li>Never pay for training, equipment, “processing” or a job slot.</li>
          <li>Don’t share bank logins, OTP codes or photos of your IDs before you’re hired.</li>
          <li>Be careful with anyone who rushes you to move the chat off OnlineJobs.ph.</li>
          <li>If something feels off, report the job and we’ll look into it.</li>
        </ul>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" onClick={() => toast("Thanks — we’ll review the report", { description: "Reporting isn’t part of this prototype." })}>
              Report a job
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Got it</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function ApplicationSentPage() {
  const p = useProto()
  const job = jobById(p.jobId)
  const spent = p.jobseeker.applied[job.id]
  const similar = jobs
    .filter((j) => j.id !== job.id && !p.jobseeker.applied[j.id])
    .sort((a, b) => Number(b.category === job.category) - Number(a.category === job.category))
    .slice(0, 2)

  const openJob = (id: string) => {
    p.setJobId(id)
    p.navigate("job-post")
  }

  return (
    <JobseekerShell>
      <PageColumn>
        {/* Confirmation: what happened, what it cost, where to go next. */}
        <section className="flex flex-col items-center gap-6 py-4 text-center">
          <Illustration src="/assets/illustrations/message-sent.svg" size="md" />
          <div className="flex max-w-xl flex-col items-center gap-3">
            <h1 className="type-h1 text-balance">Application sent to {job.employer}</h1>
            <p className="type-body-lg text-muted-foreground">
              Your application for <span className="font-semibold text-foreground">{job.title}</span> is on its
              way. We’ll let you know as soon as they reply.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 type-body-sm text-muted-foreground">
            {spent ? (
              <span className="flex items-center gap-2">
                You spent <ApplyPointsBadge points={spent} />
              </span>
            ) : null}
            {spent ? <span aria-hidden="true">·</span> : null}
            <span className="flex items-center gap-1.5">
              <CoinsIcon aria-hidden="true" className="size-4" />
              {pointsLabel(p.jobseeker.balance)} left this month
            </span>
          </div>
          <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <Button size="lg" onClick={() => p.proceed("my-applications")}>
              View my applications
            </Button>
            <Button size="lg" variant="outline" onClick={() => p.navigate("job-search")}>
              Keep browsing
            </Button>
          </div>
        </section>

        <div className="grid items-start gap-6 @3xl/page:grid-cols-[1fr_360px]">
          <Card>
            <CardHeader>
              <CardTitle>
                <h2>What happens next</h2>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <ol className="flex flex-col gap-5">
                {nextSteps.map((s) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                      <s.icon aria-hidden="true" className="size-5" />
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="type-h6">{s.title}</h3>
                      <p className="type-body-sm text-muted-foreground">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Alert variant="warning">
                <ShieldAlertIcon />
                <AlertTitle>Never pay to get a job</AlertTitle>
                <AlertDescription className="flex flex-col items-start gap-1">
                  <span>Real employers won’t ask you for money, IDs or bank details before hiring.</span>
                  <SafetyTipsDialog />
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardDescription>You applied to</CardDescription>
              <CardTitle className="type-h5">
                <h2>{job.title}</h2>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <p className="type-body-sm text-muted-foreground">
                {job.employer} · {job.location}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="type-body font-semibold">{job.salary}</span>
                <JobTypeBadge type={job.type} />
              </div>
              <Separator />
              <Button variant="secondary" onClick={() => openJob(job.id)}>
                View job post
              </Button>
            </CardContent>
          </Card>
        </div>

        {similar.length > 0 && (
          <section className="flex flex-col gap-4">
            <h2 className="type-h4">Similar jobs you can apply to</h2>
            <div className="grid gap-4 @3xl/page:grid-cols-2">
              {similar.map((j) => (
                <JobListingCard
                  key={j.id}
                  title={j.title}
                  href={PROTO_HREF}
                  employer={j.employer}
                  type={j.type}
                  salary={j.salary}
                  posted={longDate(j.posted)}
                  excerpt={j.excerpt}
                  skills={j.skills}
                  isNew={j.postedDays === 0}
                  saved={p.jobseeker.saved.has(j.id)}
                  onSavedChange={() => p.jobseekerActions.toggleSave(j.id, j.title)}
                  onOpen={(e) => {
                    e.preventDefault()
                    openJob(j.id)
                  }}
                />
              ))}
            </div>
          </section>
        )}
      </PageColumn>
    </JobseekerShell>
  )
}

/* -------------------------------------------------------------------------- */
/* My applications                                                            */
/* -------------------------------------------------------------------------- */

type Status = "Sent" | "Viewed" | "Replied" | "Offer received" | "Hired" | "Offer declined" | "Not selected"

const statusVariant: Record<Status, React.ComponentProps<typeof Badge>["variant"]> = {
  Sent: "outline",
  Viewed: "info",
  "Replied": "success",
  "Offer received": "highlight",
  Hired: "success",
  "Offer declined": "neutral",
  "Not selected": "neutral",
}

/** Statuses where the employer has written back. */
const replied: Status[] = ["Replied", "Offer received", "Hired", "Offer declined"]

/** Only what a row shows, so history jobs that left the job board fit too. */
type AppJob = Pick<Job, "id" | "title" | "employer" | "salary" | "type">

type Application = {
  job: AppJob
  points: number
  /** ISO day, for sorting. */
  appliedOn: string
  /** List-style label when the day alone isn't the source (e.g. `maria.applied`). */
  appliedLabel?: string
  status: Status
  /** Live = the job is on the job board (seed in docs/screens/job-search.tsx) and can be opened or withdrawn. */
  kind: "live" | "history"
  archived: boolean
  /** The conversation about it (a worker-thread state), when there is one. */
  thread?: string
}

/** What the seeded application (j7, posted Sep 20) has been through. Anything applied this session is "Sent" today. */
const seededActive: Record<string, { appliedOn: string; status: Status }> = {
  j7: { appliedOn: "2026-09-21", status: "Viewed" },
}

/**
 * Applications from last month, to jobs that are no longer on the job board —
 * so they never contradict the live jobs or this month's apply-point balance.
 * The replied one is still an open conversation, so it stays Active.
 */
const history: Omit<Application, "kind">[] = [
  {
    job: { id: "h1", title: "Customer Support VA", employer: "Harbor & Pine Co.", salary: "$550/mo", type: "Part-time" },
    points: 3,
    appliedOn: "2026-08-26",
    status: "Replied",
    archived: false,
    thread: "harbor",
  },
  {
    job: { id: "h4", title: "Office Assistant", employer: "Coastline Dental", salary: "$500/mo", type: "Part-time" },
    points: 2,
    appliedOn: "2026-08-30",
    status: "Not selected",
    archived: true,
    thread: "closed",
  },
  {
    job: { id: "h2", title: "Shopify Store Assistant", employer: "Little Fern Kids", salary: "$600/mo", type: "Full-time" },
    points: 1,
    appliedOn: "2026-08-12",
    status: "Not selected",
    archived: true,
  },
  {
    job: { id: "h3", title: "Pinterest Pin Designer", employer: "Cozy Nest Interiors", salary: "$15 per pin set", type: "Gig" },
    points: 2,
    appliedOn: "2026-08-04",
    status: "Not selected",
    archived: true,
  },
]

function ApplicationRow({
  app,
  onView,
  onWithdraw,
  onOpenThread,
}: {
  app: Application
  onView: () => void
  onWithdraw: () => void
  onOpenThread: (state: string) => void
}) {
  const { job } = app
  return (
    <li>
      <Card size="sm" className="@container/row">
        <CardContent className="flex flex-col gap-4 @2xl/row:flex-row @2xl/row:items-center">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="type-h6">{job.title}</h3>
              <Badge variant={statusVariant[app.status]}>{app.status}</Badge>
            </div>
            <p className="type-body-sm text-muted-foreground">
              {job.employer} · Applied {inSentence(app.appliedLabel ?? listDay(app.appliedOn))}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="type-body-sm font-semibold">{job.salary}</span>
              <JobTypeBadge type={job.type} />
              <ApplyPointsBadge points={app.points} />
            </div>
          </div>
          <div className="flex shrink-0 gap-2">
            {app.thread && replied.includes(app.status) ? (
              <Button variant="outline" size="sm" onClick={() => onOpenThread(app.thread!)}>
                <MessageSquareIcon data-icon="inline-start" />
                {app.status === "Offer received" ? "View offer" : "Read message"}
              </Button>
            ) : app.kind === "live" ? (
              <Button variant="outline" size="sm" onClick={onView}>
                View job
              </Button>
            ) : app.thread ? (
              <Button variant="outline" size="sm" onClick={() => onOpenThread(app.thread!)}>
                Read conversation
              </Button>
            ) : (
              <Button variant="outline" size="sm" disabled>
                Job closed
              </Button>
            )}
            {app.kind === "live" && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="ghost" size="sm">
                    Withdraw
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogMedia className="bg-destructive-subtle text-destructive">
                      <Trash2Icon />
                    </AlertDialogMedia>
                    <AlertDialogTitle>Withdraw this application?</AlertDialogTitle>
                    <AlertDialogDescription>
                      {job.employer} won’t see your application for {job.title} anymore. The{" "}
                      {pointsLabel(app.points)} you spent won’t be returned.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Keep application</AlertDialogCancel>
                    <AlertDialogAction variant="destructive" onClick={onWithdraw}>
                      Withdraw
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>
        </CardContent>
      </Card>
    </li>
  )
}

/**
 * Maria's application to John's job (Brightlane Studio), applied on Sep 27
 * with 5 points before this month's balance was counted — so it's a fixture,
 * not part of `p.jobseeker.applied`. Its status follows the shared conversation.
 */
function brightlaneApplication(p: ReturnType<typeof useProto>): Application {
  const c = p.conversation
  const employerWrote = c.messages.some((m) => m.from === "employer" && m.kind !== "event")
  const status: Status = p.hired
    ? "Hired"
    : c.offer?.status === "pending"
      ? "Offer received"
      : c.offer?.status === "declined"
        ? "Offer declined"
        : employerWrote
          ? "Replied"
          : c.unread.employer === 0
            ? "Viewed"
            : "Sent"
  return {
    job: { id: "brightlane", title: p.job.title, employer: p.people.employer.company, salary: p.job.salary, type: "Full-time" },
    points: maria.applyPoints,
    appliedOn: "2026-09-27",
    appliedLabel: maria.applied,
    status,
    kind: "history",
    archived: false,
    thread: "brightlane",
  }
}

function StatCard({ icon: Icon, label, value, hint }: { icon: React.ElementType; label: string; value: number; hint?: string }) {
  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-2">
        <span className="flex items-center gap-2 type-body-sm text-muted-foreground">
          <Icon aria-hidden="true" className="size-4" />
          {label}
        </span>
        <span className="type-h3 tabular-nums">{value}</span>
        {hint && <span className="type-caption text-muted-foreground">{hint}</span>}
      </CardContent>
    </Card>
  )
}

export function MyApplicationsPage() {
  const p = useProto()
  const [tab, setTab] = React.useState("all")

  const live: Application[] = Object.entries(p.jobseeker.applied).map(([id, points]) => ({
    job: jobById(id),
    points,
    appliedOn: seededActive[id]?.appliedOn ?? TODAY.iso,
    status: seededActive[id]?.status ?? "Sent",
    kind: "live",
    archived: false,
  }))
  // A brand-new account has only what it applied to in this session — none of Maria's history.
  const past: Application[] = p.freshJobseeker ? [] : history.map((h) => ({ ...h, kind: "history" }))
  const fixtures = p.freshJobseeker ? [] : [brightlaneApplication(p)]
  const all = [...fixtures, ...live, ...past].sort((a, b) => b.appliedOn.localeCompare(a.appliedOn))
  const active = all.filter((a) => !a.archived)
  const archived = all.filter((a) => a.archived)

  const empty = p.pageState() === "empty" || all.length === 0

  const openJob = (id: string) => {
    p.setJobId(id)
    p.navigate("job-post")
  }
  const withdraw = (app: Application) => {
    p.jobseekerActions.withdraw(app.job.id)
    toast(`Withdrew your application to ${app.job.employer}`, { description: app.job.title })
  }

  const list = (apps: Application[], emptyText: string) =>
    apps.length === 0 ? (
      <Card>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FileTextIcon />
            </EmptyMedia>
            <EmptyTitle>Nothing here</EmptyTitle>
            <EmptyDescription>{emptyText}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </Card>
    ) : (
      <>
        {/* Keeps headings in order (h1 → h2 → each row's h3). */}
        <h2 className="sr-only">Applications</h2>
      <ul className="flex flex-col gap-3">
        {apps.map((a) => (
          <ApplicationRow
            key={a.job.id}
            app={a}
            onView={() => openJob(a.job.id)}
            onWithdraw={() => withdraw(a)}
            onOpenThread={(state) => p.navigate("worker-thread", { state })}
          />
        ))}
      </ul>
      </>
    )

  return (
    <JobseekerShell>
      <PageColumn>
        <PageHeader
          title="My applications"
          description="Every job you’ve applied to, and what the employer has done with it."
        />

        {empty ? (
          <Card>
            <Empty className="py-10">
              <EmptyHeader>
                <EmptyMedia>
                  <Illustration src="/assets/illustrations/job-hunt.svg" size="md" />
                </EmptyMedia>
                <EmptyTitle>
                  <h2>You haven’t applied to any jobs yet</h2>
                </EmptyTitle>
                <EmptyDescription>Find a job you like and spend a few apply points to show you’re keen.</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button onClick={() => p.navigate("job-search")}>Find jobs</Button>
              </EmptyContent>
            </Empty>
          </Card>
        ) : (
          <>
            <section aria-label="Summary" className="grid grid-cols-2 gap-4 @3xl/page:grid-cols-4">
              <StatCard icon={SendIcon} label="Applications sent" value={all.length} />
              <StatCard icon={EyeIcon} label="Viewed by employer" value={all.filter((a) => a.status !== "Sent").length} />
              <StatCard icon={MessageSquareIcon} label="Replies" value={all.filter((a) => replied.includes(a.status)).length} />
              <StatCard
                icon={CoinsIcon}
                label="Apply points left"
                value={p.jobseeker.balance}
                hint={`${12 - p.jobseeker.balance} of 12 used in September`}
              />
            </section>

            <Tabs value={tab} onValueChange={setTab} className="gap-4">
              <TabsList variant="outline" className="w-full sm:w-fit">
                {[
                  { value: "all", label: "All", count: all.length },
                  { value: "active", label: "Active", count: active.length },
                  { value: "archived", label: "Archived", count: archived.length },
                ].map((t) => (
                  <TabsTrigger key={t.value} value={t.value}>
                    {t.label} <span className="font-normal text-muted-foreground">{t.count}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
              <TabsContent value="all">{list(all, "Applications you send will show up here.")}</TabsContent>
              <TabsContent value="active">
                {list(active, "No open applications. Jobs you apply to stay here until the employer decides.")}
              </TabsContent>
              <TabsContent value="archived">
                {list(archived, "Closed jobs and applications that weren’t selected move here.")}
              </TabsContent>
            </Tabs>

            <p className="flex items-center gap-2 type-body-sm text-muted-foreground">
              <UserSearchIcon aria-hidden="true" className="size-4 shrink-0" />
              Tip: employers see your profile first — keep your title and skills up to date.
            </p>
          </>
        )}
      </PageColumn>
    </JobseekerShell>
  )
}

/* -------------------------------------------------------------------------- */
/* Saved jobs                                                                 */
/* -------------------------------------------------------------------------- */

export function SavedJobsPage() {
  const p = useProto()
  const [sort, setSort] = React.useState("recent")

  // Set keeps insertion order, so reversing it puts the latest save first.
  const saved = [...p.jobseeker.saved].reverse().map(jobById)
  const sorted = sort === "pay" ? [...saved].sort((a, b) => b.salaryMonthly - a.salaryMonthly) : saved
  const empty = p.pageState() === "empty" || saved.length === 0

  const openJob = (id: string) => {
    p.setJobId(id)
    p.navigate("job-post")
  }
  const unsave = (j: Job) => p.jobseekerActions.toggleSave(j.id, j.title)

  return (
    <JobseekerShell>
      <PageColumn>
        <PageHeader
          title="Saved jobs"
          description={
            empty
              ? "Jobs you bookmark wait here until you’re ready to apply."
              : saved.length === 1 ? "1 job saved — apply before it closes." : `${saved.length} jobs saved — apply before they close.`
          }
        >
          {!empty && (
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger size="sm" aria-label="Sort saved jobs" className="w-auto">
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper" align="end">
                <SelectGroup>
                  <SelectItem value="recent">Recently saved</SelectItem>
                  <SelectItem value="pay">Highest pay</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          )}
        </PageHeader>

        {empty ? (
          <Card>
            <Empty className="py-10">
              <EmptyHeader>
                <EmptyMedia>
                  <Illustration src="/assets/illustrations/saved-jobs.svg" size="md" />
                </EmptyMedia>
                <EmptyTitle>
                  <h2>No saved jobs yet</h2>
                </EmptyTitle>
                <EmptyDescription>Save any job with its bookmark button to keep it here.</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button onClick={() => p.proceed("job-search")}>Browse jobs</Button>
              </EmptyContent>
            </Empty>
          </Card>
        ) : (
          <ul className="flex flex-col gap-4">
            {sorted.map((j) => {
              const applied = p.jobseeker.applied[j.id]
              return (
                <li key={j.id} className="flex flex-col gap-3">
                  <JobListingCard
                    title={j.title}
                    href={PROTO_HREF}
                    employer={j.employer}
                    type={j.type}
                    salary={j.salary}
                    posted={longDate(j.posted)}
                    excerpt={j.excerpt}
                    skills={j.skills}
                    isNew={j.postedDays === 0}
                    saved
                    onSavedChange={() => unsave(j)}
                    onOpen={(e) => {
                      e.preventDefault()
                      openJob(j.id)
                    }}
                  />
                  {/* Below the card, not over it, so the card's own link stays clickable. */}
                  <div className="flex items-center justify-end gap-3 px-2">
                    {applied ? (
                      <>
                        <Badge variant="success">
                          <CheckIcon data-icon="inline-start" />
                          Applied
                        </Badge>
                        <ApplyPointsBadge points={applied} />
                      </>
                    ) : (
                      <Button variant="secondary" size="sm" onClick={() => openJob(j.id)}>
                        Apply
                        <ArrowRightIcon data-icon="inline-end" />
                      </Button>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </PageColumn>
    </JobseekerShell>
  )
}
