"use client"

import * as React from "react"
import {
  ArrowDownIcon,
  ArrowLeftIcon,
  BriefcaseIcon,
  CheckCircle2Icon,
  ChevronRightIcon,
  CircleDollarSignIcon,
  CircleIcon,
  ClockIcon,
  IdCardIcon,
  InboxIcon,
  LockIcon,
  MailIcon,
  MoreHorizontalIcon,
  PinIcon,
  SearchIcon,
  SearchXIcon,
  Share2Icon,
  SparklesIcon,
  ThumbsDownIcon,
  UndoIcon,
  UserRoundIcon,
  XIcon,
} from "lucide-react"
import { toast } from "sonner"
import { cn } from "cn"

import { jobStats, maria, onlyMariaNote } from "@/components/prototype/data"
import { mariaLetter } from "@/components/prototype/pages/employer-hiring"
import { EmployerShell } from "@/components/prototype/shells"
import { minutesAgo } from "@/components/prototype/inbox"
import { HiringBadge, hiringStatus } from "@/components/prototype/offer"
import { useProto } from "@/components/prototype/store"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { ApplyPointsBadge } from "@/components/ui/apply-points-badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { DetailItem, DetailList } from "@/components/ui/detail-list"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { FieldInfo } from "@/components/ui/field"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Illustration } from "@/components/ui/illustration"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { JobTypeBadge } from "@/components/ui/job-type-badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

/* -------------------------------------------------------------------------- */
/* Data                                                                       */
/* -------------------------------------------------------------------------- */

type Status = "New" | "Viewed" | "Pinned" | "Not a fit"
type TabKey = "all" | "new" | "pinned" | "not-fit"
type SortKey = "points" | "match" | "newest"

type Applicant = {
  id: string
  name: string
  initials: string
  headline: string
  location: string
  points: number
  /** AI match against the job post, 0–100. */
  match: number
  status: Status
  pay: number
  years: number
  idProof: number
  applied: string
  /** For "Newest" sorting. */
  minutesAgo: number
  excerpt: string
  /** Full cover letter; ROLE is replaced with the job title. */
  letter: string[]
  skills: string[]
}

/** Only Maria's profile and conversation are built; everyone else toasts `onlyMariaNote`. */
const MARIA_ID = "maria-santos"

/** A list time in a sentence: "8:12 AM" → "today at 8:12 AM", "Yesterday" → "yesterday", "Sep 27" → "on Sep 27". */
function appliedPhrase(time: string) {
  if (/AM|PM/.test(time)) return `today at ${time}`
  if (time === "Yesterday") return "yesterday"
  return `on ${time}`
}

const seed: Applicant[] = [
  // Maria's numbers come from data.ts; her letter is filled in per job and employer (see `letterFor`).
  {
    id: MARIA_ID,
    name: maria.name,
    initials: maria.initials,
    headline: maria.title,
    location: maria.location,
    points: maria.applyPoints,
    match: maria.match,
    status: "New",
    pay: Number(maria.expectedPay.replace(/[^\d]/g, "")),
    years: parseInt(maria.experience),
    idProof: maria.idProof,
    applied: maria.applied,
    minutesAgo: minutesAgo(maria.appliedAt),
    excerpt: "",
    letter: [],
    skills: ["Social Media Marketing", "Canva", "Adobe Photoshop", "Content Calendars", "Copywriting"],
  },
  {
    id: "joshua-reyes",
    name: "Joshua Reyes",
    initials: "JR",
    headline: "Social Media Manager",
    location: "Quezon City, Philippines",
    points: 5,
    match: 91,
    status: "New",
    pay: 900,
    years: 4,
    idProof: 88,
    applied: "8:12 AM",
    minutesAgo: 60,
    excerpt:
      "I manage organic and paid social for a Sydney café group and a US fitness coach. I report on reach and leads every Friday so you always know what's working.",
    letter: [
      "Good day! I'm applying for the ROLE role. I currently manage organic and paid social for a Sydney café group and a US fitness coach, about 30 posts a week across both.",
      "I set up and run Meta ads with small budgets ($300–$1,000 a month) and send a short report every Friday with reach, clicks and leads.",
      "I'm looking for one long-term full-time client so I can go deeper on one brand.",
    ],
    skills: ["Facebook Ads", "Meta Business Suite", "Instagram", "Reporting"],
  },
  {
    id: "kristine-bautista",
    name: "Kristine Bautista",
    initials: "KB",
    headline: "Content Creator & Copywriter",
    location: "Davao City, Philippines",
    points: 4,
    match: 88,
    status: "New",
    pay: 800,
    years: 3,
    idProof: 85,
    applied: "6:12 AM",
    minutesAgo: 180,
    excerpt:
      "Writing is my strongest skill: captions, carousels, blog posts and newsletters in a friendly, on-brand voice. I also shoot and edit short Reels on my phone.",
    letter: [
      "Hello! I'm a content creator and copywriter applying for your ROLE post. Writing is my strongest skill: captions, carousels, blog posts and email newsletters in a friendly, on-brand voice.",
      "I also shoot and edit short Reels and TikToks on my phone with CapCut. I'm comfortable learning your brand guide and taking feedback quickly.",
    ],
    skills: ["Copywriting", "Instagram", "CapCut", "Email Newsletters"],
  },
  {
    id: "angela-cruz",
    name: "Angela Cruz",
    initials: "AC",
    headline: "Community Manager",
    location: "Makati City, Philippines",
    points: 3,
    match: 84,
    status: "Pinned",
    pay: 1250,
    years: 5,
    idProof: 95,
    applied: "Yesterday",
    minutesAgo: 1440,
    excerpt:
      "I moderate a 40,000-member Facebook group for a UK skincare brand and run their Instagram. Keeping a community warm and on-topic is what I enjoy most.",
    letter: [
      "Hi there! I'm a community manager with five years of experience. Right now I moderate a 40,000-member Facebook group for a UK skincare brand and run their Instagram.",
      "Keeping a community warm, on-topic and safe is what I enjoy most. I'd bring the same care to your ROLE role, plus weekly insights on what your followers are asking for.",
    ],
    skills: ["Community Management", "Facebook Groups", "Instagram", "Customer Support"],
  },
  {
    id: "grace-villanueva",
    name: "Grace Villanueva",
    initials: "GV",
    headline: "TikTok & Reels Video Editor",
    location: "Pasig City, Philippines",
    points: 2,
    match: 82,
    status: "Pinned",
    pay: 950,
    years: 3,
    idProof: 83,
    applied: "Sep 27",
    minutesAgo: 2880,
    excerpt:
      "Short-form video is my focus. I edit 15–20 Reels and TikToks a week for two coaches, with captions, hooks and trending audio.",
    letter: [
      "Hi! Short-form video is my focus. I edit 15–20 Reels and TikToks a week for two online coaches, with captions, strong hooks and trending audio.",
      "I'd love to help as your ROLE and bring video into your content mix.",
    ],
    skills: ["Video Editing", "TikTok", "Premiere Pro", "CapCut"],
  },
  {
    id: "liza-ramos",
    name: "Liza Ramos",
    initials: "LR",
    headline: "Social Media & Email Marketer",
    location: "Baguio City, Philippines",
    points: 2,
    match: 79,
    status: "Viewed",
    pay: 750,
    years: 4,
    idProof: 81,
    applied: "Sep 27",
    minutesAgo: 3000,
    excerpt:
      "I schedule posts in Later and Buffer and write the weekly newsletter for a US pet supplies shop. I'm organized, quick to reply and happy to follow your process.",
    letter: [
      "Good day! I schedule posts in Later and Buffer and write the weekly newsletter in Klaviyo for a US pet supplies shop.",
      "I'm organized, quick to reply and happy to follow your process for the ROLE role.",
    ],
    skills: ["Email Marketing", "Klaviyo", "Buffer", "Social Media Marketing"],
  },
  {
    id: "bea-navarro",
    name: "Bea Navarro",
    initials: "BN",
    headline: "Social Media Coordinator",
    location: "Cagayan de Oro, Philippines",
    points: 1,
    match: 77,
    status: "Viewed",
    pay: 700,
    years: 2,
    idProof: 79,
    applied: "Sep 26",
    minutesAgo: 4320,
    excerpt:
      "I coordinate posting for a real estate team in Texas: listings, open houses and client stories. I'm detail-oriented and never miss a schedule.",
    letter: [
      "Hello! I coordinate posting for a real estate team in Texas: new listings, open houses and client stories, five days a week.",
      "I'm detail-oriented and never miss a schedule. I'd be glad to grow into a full ROLE role with you.",
    ],
    skills: ["Content Scheduling", "Canva", "Facebook", "Real Estate"],
  },
  {
    id: "carlo-mendoza",
    name: "Carlo Mendoza",
    initials: "CM",
    headline: "Digital Marketing Assistant",
    location: "Iloilo City, Philippines",
    points: 3,
    match: 67,
    status: "Viewed",
    pay: 650,
    years: 2,
    idProof: 78,
    applied: "Yesterday",
    minutesAgo: 1500,
    excerpt:
      "Most of my work is SEO and Google Ads, and I've posted on social for clients as part of that. I learn fast and can send a sample week of posts.",
    letter: [
      "Hi! Most of my experience is in SEO and Google Ads, and I've handled social posting for clients as part of that work.",
      "I learn fast and can send a sample week of posts for your brand so you can see if I'm a fit for the ROLE role.",
    ],
    skills: ["SEO", "Google Ads", "Facebook", "Canva"],
  },
  {
    id: "ramon-aquino",
    name: "Ramon Aquino",
    initials: "RA",
    headline: "Graphic Designer",
    location: "Bacolod City, Philippines",
    points: 1,
    match: 63,
    status: "Viewed",
    pay: 700,
    years: 5,
    idProof: 74,
    applied: "Sep 25",
    minutesAgo: 5760,
    excerpt:
      "I design logos, ads and social graphics for small businesses. I haven't managed accounts end to end, but I can keep your feed looking sharp and consistent.",
    letter: [
      "Good day! I design logos, ads and social graphics for small businesses in the US and Canada.",
      "I haven't managed accounts end to end, but I can keep your feed sharp and consistent while I learn the rest of the ROLE work.",
    ],
    skills: ["Graphic Design", "Adobe Illustrator", "Branding"],
  },
  {
    id: "miguel-bautista",
    name: "Miguel Bautista",
    initials: "MB",
    headline: "General Virtual Assistant",
    location: "Cavite, Philippines",
    points: 1,
    match: 52,
    status: "Not a fit",
    pay: 500,
    years: 1,
    idProof: 70,
    applied: "Sep 25",
    minutesAgo: 5900,
    excerpt:
      "I'm a general VA handling email, calendars and data entry. I'm eager to learn social media and can work flexible hours.",
    letter: [
      "Hello! I'm a general virtual assistant handling email, calendars and data entry for a US insurance agent.",
      "I'm eager to learn social media and can work flexible hours.",
    ],
    skills: ["Data Entry", "Email Management", "Google Workspace"],
  },
]

const tabs: { key: TabKey; label: string; status?: Status }[] = [
  { key: "all", label: "All" },
  { key: "new", label: "New", status: "New" },
  { key: "pinned", label: "Pinned", status: "Pinned" },
  { key: "not-fit", label: "Not a fit", status: "Not a fit" },
]

const sortLabels: Record<SortKey, string> = {
  points: "Highest apply points",
  match: "Best AI match",
  newest: "Newest",
}

const money = (n: number) => `$${n.toLocaleString("en-US")}/mo`
const years = (n: number) => `${n} ${n === 1 ? "yr" : "yrs"}`

/* -------------------------------------------------------------------------- */
/* State                                                                      */
/* -------------------------------------------------------------------------- */

function useApplications() {
  const p = useProto()
  // Everyone's status is local to this page, except Maria's pin: that's one state with her
  // profile, inbox row and thread (`p.inboxMeta.maria.pinned`).
  const [local, setList] = React.useState(seed)
  const mariaPinned = !!p.inboxMeta.maria?.pinned
  const list = local.map((a) =>
    a.id !== MARIA_ID ? a : { ...a, status: mariaPinned ? "Pinned" : a.status === "Pinned" ? "Viewed" : a.status } as Applicant
  )
  const [tab, setTab] = React.useState<TabKey>("all")
  const [query, setQuery] = React.useState("")
  const [sort, setSort] = React.useState<SortKey>("points")

  const setStatus = (id: string, status: Status) =>
    setList((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)))

  const find = (id: string) => list.find((a) => a.id === id)!
  const free = p.plan === "free"
  /** How toasts and labels name someone: free accounts never see names. */
  const who = (a: Applicant) => (free ? `the ${a.headline.split(" / ")[0]} applicant` : a.name)

  const togglePin = (id: string) => {
    const a = find(id)
    if (id === MARIA_ID) p.chat.setInboxMeta("maria", { pinned: a.status !== "Pinned" })
    if (a.status === "Pinned") {
      setStatus(id, "Viewed")
      toast(`Unpinned ${who(a)}`)
    } else {
      setStatus(id, "Pinned")
      toast.success(`Pinned ${who(a)}`, { description: "Find pinned applicants in the Pinned tab." })
    }
  }

  const markNotFit = (ids: string[]) => {
    const before = new Map(ids.map((id) => [id, find(id).status]))
    if (before.get(MARIA_ID) === "Pinned") p.chat.setInboxMeta("maria", { pinned: false })
    setList((prev) => prev.map((a) => (before.has(a.id) ? { ...a, status: "Not a fit" } : a)))
    const label = ids.length === 1 ? who(find(ids[0])) : `${ids.length} applicants`
    toast(`Moved ${label} to Not a fit`, {
      action: {
        label: "Undo",
        onClick: () => {
          setList((prev) => prev.map((a) => (before.has(a.id) ? { ...a, status: before.get(a.id)! } : a)))
          if (before.get(MARIA_ID) === "Pinned") p.chat.setInboxMeta("maria", { pinned: true })
        },
      },
    })
  }

  const restore = (id: string) => {
    setStatus(id, "Viewed")
    toast(`Moved ${who(find(id))} back to applicants`)
  }

  const open = (id: string) => {
    if (id !== MARIA_ID) {
      toast(onlyMariaNote)
      return
    }
    setStatus(id, find(id).status === "New" ? "Viewed" : find(id).status)
    p.proceed("worker-profile")
  }

  /** Message one applicant (or a selection). Free accounts upgrade first and come back here. */
  const message = (ids: string[]) => {
    if (free) p.startUpgrade("contact")
    else if (ids.length === 1 && ids[0] === MARIA_ID) p.navigate("message-thread")
    else toast(onlyMariaNote)
  }

  const counts = Object.fromEntries(
    tabs.map((t) => [t.key, t.status ? list.filter((a) => a.status === t.status).length : list.length])
  ) as Record<TabKey, number>

  const q = query.trim().toLowerCase()
  const status = tabs.find((t) => t.key === tab)?.status
  const visible = list
    .filter((a) => !status || a.status === status)
    .filter(
      (a) =>
        !q ||
        (!free && a.name.toLowerCase().includes(q)) ||
        a.headline.toLowerCase().includes(q) ||
        a.skills.some((s) => s.toLowerCase().includes(q))
    )
    .sort((x, y) =>
      sort === "points"
        ? y.points - x.points || y.match - x.match
        : sort === "match"
          ? y.match - x.match
          : x.minutesAgo - y.minutesAgo
    )

  return {
    p,
    free,
    who,
    list,
    visible,
    counts,
    tab,
    setTab,
    query,
    setQuery,
    sort,
    setSort,
    togglePin,
    markNotFit,
    restore,
    open,
    message,
  }
}

type Apps = ReturnType<typeof useApplications>

function letterFor(a: Applicant, role: string, employer: string, hideName: boolean) {
  if (a.id === MARIA_ID) return mariaLetter(role, employer, hideName).split("\n\n")
  return a.letter.map((para) => para.replaceAll("ROLE", role))
}

/** Maria's row excerpt is the first paragraph of her letter (after the greeting). */
function excerptFor(a: Applicant, role: string) {
  return a.id === MARIA_ID ? maria.coverLetter(role).split("\n\n")[1] : a.excerpt
}

/** Free accounts: a blurred placeholder instead of the name (same as the worker profile), and no initials. */
function ApplicantName({ a, apps, info = false }: { a: Applicant; apps: Apps; info?: boolean }) {
  if (!apps.free) return <>{a.name}</>
  return (
    <span className="inline-flex items-center gap-1.5">
      <span aria-hidden="true" className="blur-[6px] select-none">
        Hidden Name
      </span>
      <span className="sr-only">{a.headline.split(" / ")[0]} applicant, name hidden</span>
      {info && (
        <FieldInfo label="Why is the name hidden?">Upgrade to see worker names and contact details.</FieldInfo>
      )}
    </span>
  )
}

/* -------------------------------------------------------------------------- */
/* Small pieces                                                               */
/* -------------------------------------------------------------------------- */

/** AI match chip: strong matches (80%+) as info, the rest quiet. */
function MatchChip({ match, short = false }: { match: number; short?: boolean }) {
  return (
    <Badge variant={match >= 80 ? "info" : "neutral"}>
      <SparklesIcon data-icon="inline-start" />
      {short && <span className="sr-only">AI match </span>}
      {match}%{!short && " match"}
    </Badge>
  )
}

const statusVariant: Record<Status, React.ComponentProps<typeof Badge>["variant"]> = {
  New: "info",
  Viewed: "neutral",
  Pinned: "secondary",
  "Not a fit": "outline",
}

function StatusBadge({ status }: { status: Status }) {
  return <Badge variant={statusVariant[status]}>{status}</Badge>
}

function HiringStatusBadge({ a, apps }: { a: Applicant; apps: Apps }) {
  if (a.id !== MARIA_ID) return null
  const status = hiringStatus(apps.p.conversation)
  return status ? <HiringBadge status={status} /> : null
}

function ApplicantAvatar({ a, className }: { a: Applicant; className?: string }) {
  const { plan } = useProto()
  // Custom sizes go through className, so only use the lg preset without one.
  return (
    <Avatar size={className ? "default" : "lg"} className={className}>
      <AvatarFallback className="bg-secondary font-semibold text-primary">
        {/* Free accounts never see who applied: a generic person instead of initials. */}
        {plan === "free" ? <UserRoundIcon aria-hidden="true" className="size-1/2" /> : a.initials}
      </AvatarFallback>
    </Avatar>
  )
}

function PinButton({ a, apps }: { a: Applicant; apps: Apps }) {
  const pinned = a.status === "Pinned"
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={pinned ? `Unpin ${apps.who(a)}` : `Pin ${apps.who(a)}`}
      aria-pressed={pinned}
      className={cn(!pinned && "text-muted-foreground")}
      onClick={(e) => {
        e.stopPropagation()
        apps.togglePin(a.id)
      }}
    >
      <PinIcon className={cn(pinned && "fill-current")} />
    </Button>
  )
}

function RowMenu({ a, apps }: { a: Applicant; apps: Apps }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={`More actions for ${apps.who(a)}`}
          className="text-muted-foreground"
          onClick={(e) => e.stopPropagation()}
        >
          <MoreHorizontalIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
        <DropdownMenuItem onSelect={() => apps.open(a.id)}>View full profile</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => apps.message([a.id])}>
          {apps.free && <LockIcon />}
          {apps.free ? "Upgrade to message" : "Message"}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {a.status === "Not a fit" ? (
          <DropdownMenuItem onSelect={() => apps.restore(a.id)}>
            <UndoIcon />
            Move back to applicants
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem variant="destructive" onSelect={() => apps.markNotFit([a.id])}>
            <ThumbsDownIcon />
            Not a fit
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Name that opens the applicant — the keyboard path into a clickable row. */
function NameButton({ a, apps, className }: { a: Applicant; apps: Apps; className?: string }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation()
        apps.open(a.id)
      }}
      className={cn(
        "rounded-sm text-left font-semibold text-foreground underline-offset-4 outline-none hover:text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring/20",
        className
      )}
    >
      <ApplicantName a={a} apps={apps} />
    </button>
  )
}

function copyJobLink(title: string) {
  navigator.clipboard?.writeText(`https://www.onlinejobs.ph/jobseekers/job/${title.toLowerCase().replace(/\W+/g, "-")}`).catch(() => {})
  toast.success("Job post link copied", { description: "Share it on Facebook groups, LinkedIn or with friends." })
}

/* -------------------------------------------------------------------------- */
/* Page header + toolbar                                                      */
/* -------------------------------------------------------------------------- */

/** The job record this page shows: the seeded applications, or a fresh post with none yet. */
function statsKey(p: Apps["p"], empty: boolean) {
  return empty ? (p.jobStatus === "in-review" ? "in-review" : "live") : "active"
}

function PageHeader({ apps, empty }: { apps: Apps; empty: boolean }) {
  const { p } = apps
  const key = statsKey(p, empty)
  const stats = jobStats[key]
  // Closed after the hire (dashboard's "Close job post"): off the job board, nothing to share.
  const closed = p.postClosed && p.hired
  return (
    <header className="flex flex-col gap-4">
      <a
        href="#employer-dashboard"
        onClick={(e) => {
          e.preventDefault()
          p.navigate("employer-dashboard")
        }}
        className="inline-flex w-fit items-center gap-1.5 rounded-sm type-label text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/20"
      >
        <ArrowLeftIcon className="size-4" />
        Job posts
      </a>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex items-center gap-3">
            <h1 className="type-h3 text-foreground">Applications</h1>
            <Badge variant="outline">
              {stats.applicants}
              <span className="sr-only"> applications</span>
            </Badge>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <p className="type-body-lg font-medium text-foreground">{p.job.title}</p>
            <div className="flex items-center gap-2">
              {closed ? (
                <Badge variant="neutral">Closed</Badge>
              ) : key === "in-review" ? (
                <Badge variant="info">In review</Badge>
              ) : (
                <Badge variant="success">Active</Badge>
              )}
              <JobTypeBadge type="Full-time" />
            </div>
            <p className="type-body-sm text-muted-foreground">
              {closed ? "Closed today" : stats.posted}
              {stats.hits > 0 && ` · ${stats.hits} hits`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast("Not part of this prototype", { description: "View job post" })}
          >
            View job post
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon-sm" aria-label="More job post actions">
                <MoreHorizontalIcon />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {closed ? (
                <DropdownMenuItem onSelect={() => toast("Not part of this prototype", { description: "Reopen job post" })}>
                  Reopen job post
                </DropdownMenuItem>
              ) : (
                <>
                  <DropdownMenuItem onSelect={() => p.navigate("post-job")}>Edit job post</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => copyJobLink(p.job.title)}>Share job post</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => toast.success("Job post paused", { description: "It's hidden from search until you resume it." })}>
                    Pause job post
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    variant="destructive"
                    onSelect={() => {
                      // Only the post-hire close is built (it's what the dashboard offers).
                      if (!p.hired) return void toast("Not part of this prototype", { description: "Close job post" })
                      p.setPostClosed(true)
                      toast.success(`Closed “${p.job.title}”`, { description: "It’s off the job board. Your applicants and messages stay where they are." })
                    }}
                  >
                    Close job post
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}

function FreePlanNotice() {
  const { startUpgrade } = useProto()
  return (
    <Alert variant="info">
      <LockIcon />
      <AlertTitle>Contact details and messaging need an upgraded account</AlertTitle>
      <AlertDescription>
        You can read every application on the Free plan. Upgrade to see applicants&rsquo; email and phone and to message them.
      </AlertDescription>
      <AlertAction>
        <Button size="xs" variant="highlight" onClick={() => startUpgrade("contact")}>
          See plans
        </Button>
      </AlertAction>
    </Alert>
  )
}

function Toolbar({ apps }: { apps: Apps }) {
  const searchId = React.useId()
  const sortId = React.useId()
  return (
    <div className="flex flex-col gap-3 @4xl/apps:flex-row @4xl/apps:items-center @4xl/apps:justify-between">
      <Tabs value={apps.tab} onValueChange={(v) => apps.setTab(v as TabKey)} className="min-w-0">
        <div className="relative -m-1 max-w-full overflow-x-auto p-1">
          <TabsList variant="outline" aria-label="Filter applications">
            {tabs.map((t) => (
              <TabsTrigger key={t.key} value={t.key}>
                {t.label}
                <span className="font-normal text-muted-foreground">{apps.counts[t.key]}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
      </Tabs>
      <div data-density="compact" className="flex flex-col gap-3 @lg/apps:flex-row">
        <label htmlFor={searchId} className="sr-only">
          Search applicants
        </label>
        <InputGroup className="@lg/apps:w-64">
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput
            id={searchId}
            type="text"
            enterKeyHint="search"
            placeholder="Search applicants"
            value={apps.query}
            onChange={(e) => apps.setQuery(e.target.value)}
          />
          {apps.query && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="icon-xs" aria-label="Clear search" onClick={() => apps.setQuery("")}>
                <XIcon />
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>
        <label htmlFor={sortId} className="sr-only">
          Sort applicants
        </label>
        <Select value={apps.sort} onValueChange={(v) => apps.setSort(v as SortKey)}>
          <SelectTrigger id={sortId} className="@lg/apps:w-56">
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper" align="end">
            {(Object.keys(sortLabels) as SortKey[]).map((k) => (
              <SelectItem key={k} value={k}>
                {sortLabels[k]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

/** Nothing in the current tab / search. */
function NoMatches({ apps }: { apps: Apps }) {
  if (apps.query.trim()) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <SearchXIcon />
          </EmptyMedia>
          <EmptyTitle>No applicants match &ldquo;{apps.query.trim()}&rdquo;</EmptyTitle>
          <EmptyDescription>
            Try a different name or skill, or clear the search to see all {apps.counts[apps.tab]} applicants
            {apps.tab === "all" ? "" : ` in ${tabs.find((t) => t.key === apps.tab)?.label}`}.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline" size="sm" onClick={() => apps.setQuery("")}>
            Clear search
          </Button>
        </EmptyContent>
      </Empty>
    )
  }
  const copy: Record<TabKey, [string, string]> = {
    all: ["No applicants yet", "New applicants will be listed here."],
    new: ["You're all caught up", "You've opened every application. New ones will show up here."],
    pinned: ["No pinned applicants", "Pin the applicants you like to build a shortlist."],
    "not-fit": ["Nobody marked as not a fit", "Applicants you move here stay out of your way."],
  }
  const [title, description] = copy[apps.tab]
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          {apps.tab === "pinned" ? <PinIcon /> : <InboxIcon />}
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      {apps.tab !== "all" && (
        <EmptyContent>
          <Button variant="outline" size="sm" onClick={() => apps.setTab("all")}>
            Show all applicants
          </Button>
        </EmptyContent>
      )}
    </Empty>
  )
}

/* -------------------------------------------------------------------------- */
/* A · Rich list                                                              */
/* -------------------------------------------------------------------------- */

function RichRow({ a, apps }: { a: Applicant; apps: Apps }) {
  return (
    <li
      onClick={() => apps.open(a.id)}
      className="flex cursor-pointer flex-col gap-4 p-4 transition-colors hover:bg-secondary/60 @3xl/apps:flex-row @3xl/apps:gap-6 @3xl/apps:p-6"
    >
      <div className="flex min-w-0 flex-1 gap-4">
        <ApplicantAvatar a={a} className="size-12" />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <NameButton a={a} apps={apps} className="type-h6" />
              <span onClick={(e) => e.stopPropagation()}>
                <ApplyPointsBadge points={a.points} />
              </span>
              {a.status !== "Viewed" && <StatusBadge status={a.status} />}
              <HiringStatusBadge a={a} apps={apps} />
              <MatchChip match={a.match} />
            </div>
            <p className="type-body-sm text-muted-foreground">
              {a.headline} · {years(a.years)} experience
            </p>
          </div>
          <p className="line-clamp-2 max-w-prose type-body-sm text-foreground">{excerptFor(a, apps.p.job.title)}</p>
          <ul className="flex flex-wrap gap-2" aria-label="Top skills">
            {a.skills.slice(0, 3).map((s) => (
              <li key={s}>
                <Badge variant="neutral">{s}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex items-end justify-between gap-4 @md/apps:pl-16 @3xl/apps:items-start @3xl/apps:gap-6 @3xl/apps:pl-0">
        <dl className="flex flex-col gap-0.5 whitespace-nowrap @3xl/apps:w-32">
          <dt className="sr-only">Expected pay</dt>
          <dd className="type-body font-semibold text-foreground">{money(a.pay)}</dd>
          <dt className="sr-only">Availability</dt>
          <dd className="type-body-sm text-muted-foreground">Full-time</dd>
          <dt className="sr-only">ID Proof</dt>
          <dd className="type-body-sm text-muted-foreground">ID Proof {a.idProof}</dd>
        </dl>
        <div className="flex flex-col items-end gap-2">
          <span className="type-caption text-muted-foreground">{a.applied}</span>
          <div className="flex items-center gap-1">
            <PinButton a={a} apps={apps} />
            <RowMenu a={a} apps={apps} />
            <Button
              variant="outline"
              size="sm"
              aria-label={`View ${apps.who(a)}`}
              onClick={(e) => {
                e.stopPropagation()
                apps.open(a.id)
              }}
            >
              View
            </Button>
          </div>
        </div>
      </div>
    </li>
  )
}

function RichList({ apps }: { apps: Apps }) {
  return (
    <div className="flex flex-col gap-4">
      <Card className="gap-0 py-0">
        {apps.visible.length === 0 ? (
          <NoMatches apps={apps} />
        ) : (
          <ul className="flex flex-col divide-y">
            {apps.visible.map((a) => (
              <RichRow key={a.id} a={a} apps={apps} />
            ))}
          </ul>
        )}
      </Card>
      <p className="type-body-sm text-muted-foreground">
        Showing {apps.visible.length} of {apps.list.length} applicants
      </p>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* B · Split view                                                             */
/* -------------------------------------------------------------------------- */

function SplitRow({ a, apps, selected, onSelect }: { a: Applicant; apps: Apps; selected: boolean; onSelect: () => void }) {
  return (
    <li
      className={cn(
        "relative flex items-start gap-3 py-4 pr-4 pl-6 transition-colors has-[[data-row-button]:hover]:bg-secondary/60",
        selected && "bg-secondary before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-primary"
      )}
    >
      {a.status === "New" && (
        <span className="absolute top-1/2 left-2 size-2 -translate-y-1/2 rounded-full bg-primary" aria-hidden />
      )}
      <ApplicantAvatar a={a} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            {/* Stretched over the whole row; the AP badge sits above it. */}
            <button
              type="button"
              data-row-button
              onClick={onSelect}
              aria-current={selected ? "true" : undefined}
              className="type-label font-semibold text-foreground outline-none after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-ring/20 focus-visible:after:ring-inset"
            >
              <ApplicantName a={a} apps={apps} />
              {a.status === "New" && <span className="sr-only"> (new)</span>}
            </button>
            <ApplyPointsBadge points={a.points} className="relative z-10" />
            <HiringStatusBadge a={a} apps={apps} />
            <MatchChip match={a.match} short />
          </div>
          <span className="shrink-0 type-caption text-muted-foreground">{a.applied}</span>
        </div>
        <span className="truncate type-body-sm text-muted-foreground">{a.headline}</span>
      </div>
    </li>
  )
}

function ApplicantDetail({ a, apps, inSheet = false }: { a: Applicant; apps: Apps; inSheet?: boolean }) {
  const pinned = a.status === "Pinned"
  const free = apps.free
  const Title = inSheet ? SheetTitle : "h2"
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-6">
        <div className="flex items-start gap-4">
          <ApplicantAvatar a={a} className="size-16" />
          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <Title className="type-h4 text-foreground">
                <ApplicantName a={a} apps={apps} info />
              </Title>
              <ApplyPointsBadge points={a.points} />
              {a.status !== "Viewed" && <StatusBadge status={a.status} />}
              <HiringStatusBadge a={a} apps={apps} />
              <MatchChip match={a.match} />
            </div>
            <p className="type-body-sm text-muted-foreground">
              {a.headline} · {a.location}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {/* On Free the plan notice's "See plans" is the page's primary, so this stays outline. */}
          <Button variant={free ? "outline" : "default"} onClick={() => apps.message([a.id])}>
            {free ? <LockIcon data-icon="inline-start" /> : <MailIcon data-icon="inline-start" />}
            {free ? "Upgrade to message" : "Message"}
          </Button>
          <Button variant="outline" aria-pressed={pinned} onClick={() => apps.togglePin(a.id)}>
            <PinIcon data-icon="inline-start" className={cn(pinned && "fill-current")} />
            {pinned ? "Pinned" : "Pin"}
          </Button>
          {a.status === "Not a fit" ? (
            <Button variant="ghost" onClick={() => apps.restore(a.id)}>
              Move back
            </Button>
          ) : (
            <Button variant="ghost" onClick={() => apps.markNotFit([a.id])}>
              Not a fit
            </Button>
          )}
        </div>
      </div>
      <Separator />
      <DetailList className="grid grid-cols-2 gap-x-6 @xl/detail:grid-cols-4">
        <DetailItem icon={CircleDollarSignIcon} label="Expected pay">
          {money(a.pay)}
        </DetailItem>
        <DetailItem icon={BriefcaseIcon} label="Availability">
          Full-time
        </DetailItem>
        <DetailItem icon={ClockIcon} label="Experience">
          {a.years} {a.years === 1 ? "year" : "years"}
        </DetailItem>
        <DetailItem icon={IdCardIcon} label="ID Proof">
          {a.idProof} of 100
        </DetailItem>
      </DetailList>
      <Separator />
      <section className="flex flex-col gap-3">
        <h3 className="type-h6 text-foreground">Cover letter</h3>
        <div className="flex max-w-prose flex-col gap-3 type-body text-foreground">
          {letterFor(a, apps.p.job.title, apps.p.people.employer.name, apps.free).map((para) => (
            <p key={para} className="whitespace-pre-line">
              {para}
            </p>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-3">
        <h3 className="type-h6 text-foreground">Top skills</h3>
        <ul className="flex flex-wrap gap-2">
          {a.skills.map((s) => (
            <li key={s}>
              <Badge variant="neutral">{s}</Badge>
            </li>
          ))}
        </ul>
      </section>
      <Separator />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="type-body-sm text-muted-foreground">Applied {appliedPhrase(a.applied)}</p>
        <Button variant="link" size="sm" className="px-0" onClick={() => apps.open(a.id)}>
          View full profile
          <ChevronRightIcon data-icon="inline-end" />
        </Button>
      </div>
    </div>
  )
}

function SplitView({ apps }: { apps: Apps }) {
  const wrap = React.useRef<HTMLDivElement>(null)
  const [selectedId, setSelectedId] = React.useState(seed[0].id)
  const [sheetOpen, setSheetOpen] = React.useState(false)
  // Keep a visible applicant selected when the tab, search or sort changes.
  const selected = apps.visible.find((a) => a.id === selectedId) ?? apps.visible[0]

  const select = (id: string) => {
    setSelectedId(id)
    // Narrow container: the list is all there is, so the detail opens in a sheet.
    if ((wrap.current?.offsetWidth ?? 0) < 768) setSheetOpen(true)
  }

  return (
    <div ref={wrap} className="grid items-start gap-6 @3xl/apps:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <Card className="gap-0 py-0">
        {apps.visible.length === 0 ? (
          <NoMatches apps={apps} />
        ) : (
          <ul className="flex flex-col divide-y" aria-label="Applicants">
            {apps.visible.map((a) => (
              <SplitRow key={a.id} a={a} apps={apps} selected={a.id === selected?.id} onSelect={() => select(a.id)} />
            ))}
          </ul>
        )}
        <div className="border-t px-4 py-3 type-body-sm text-muted-foreground">
          {apps.visible.length} of {apps.list.length} applicants
        </div>
      </Card>
      {selected && (
        <Card className="@container/detail sticky top-8 hidden @3xl/apps:flex">
          <div className="px-6">
            <ApplicantDetail a={selected} apps={apps} />
          </div>
        </Card>
      )}
      <Sheet open={sheetOpen && !!selected} onOpenChange={setSheetOpen}>
        <SheetContent
          side="right"
          onOpenAutoFocus={(e) => e.preventDefault()}
          className="@container/detail data-[side=right]:w-full overflow-y-auto p-6 pt-14 data-[side=right]:sm:max-w-lg">
          <SheetDescription className="sr-only">Application details</SheetDescription>
          {selected && <ApplicantDetail a={selected} apps={apps} inSheet />}
        </SheetContent>
      </Sheet>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* C · Comparison table                                                       */
/* -------------------------------------------------------------------------- */

function SortHeader({ apps, sortKey, children }: { apps: Apps; sortKey: SortKey; children: React.ReactNode }) {
  const active = apps.sort === sortKey
  return (
    <th scope="col" aria-sort={active ? "descending" : undefined} className="px-3 py-3 text-left">
      <button
        type="button"
        onClick={() => apps.setSort(sortKey)}
        className={cn(
          "inline-flex items-center gap-1 rounded-sm type-caption font-medium whitespace-nowrap outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/20",
          active ? "text-primary" : "text-muted-foreground"
        )}
      >
        {children}
        {active && <ArrowDownIcon className="size-3.5" />}
      </button>
    </th>
  )
}

function PlainHeader({ children, className }: { children?: React.ReactNode; className?: string }) {
  return (
    <th scope="col" className={cn("px-3 py-3 text-left type-caption font-medium whitespace-nowrap text-muted-foreground", className)}>
      {children}
    </th>
  )
}

function ComparisonTable({ apps, empty }: { apps: Apps; empty: boolean }) {
  const [checked, setChecked] = React.useState<Set<string>>(new Set())
  const rows = empty ? [] : apps.visible
  const picked = rows.filter((a) => checked.has(a.id))
  const all = rows.length > 0 && picked.length === rows.length

  const toggle = (id: string, on: boolean) =>
    setChecked((prev) => {
      const next = new Set(prev)
      if (on) next.add(id)
      else next.delete(id)
      return next
    })

  return (
    <Card className="gap-0 py-0">
      {picked.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 border-b bg-secondary px-4 py-2" role="toolbar" aria-label="Bulk actions">
          <span className="mr-2 type-label font-semibold text-foreground">{picked.length} selected</span>
          <Button variant="ghost" size="xs" onClick={() => apps.message(picked.map((a) => a.id))}>
            {apps.free ? <LockIcon data-icon="inline-start" /> : <MailIcon data-icon="inline-start" />}
            {apps.free ? "Upgrade to message" : "Message"}
          </Button>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => {
              apps.markNotFit(picked.map((a) => a.id))
              setChecked(new Set())
            }}
          >
            <ThumbsDownIcon data-icon="inline-start" />
            Not a fit
          </Button>
          <Button variant="ghost" size="xs" className="ml-auto" onClick={() => setChecked(new Set())}>
            Clear selection
          </Button>
        </div>
      )}
      {/* Only the table scrolls sideways on narrow screens, never the page (`relative` keeps sr-only text inside it). */}
      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[60rem] border-collapse">
          <thead className="border-b bg-muted">
            <tr>
              <th scope="col" className="w-12 py-3 pr-1 pl-4 text-left">
                <Checkbox
                  aria-label="Select all applicants"
                  disabled={rows.length === 0}
                  checked={all ? true : picked.length > 0 ? "indeterminate" : false}
                  onCheckedChange={(v) => setChecked(v === true ? new Set(rows.map((a) => a.id)) : new Set())}
                />
              </th>
              <PlainHeader>Applicant</PlainHeader>
              <SortHeader apps={apps} sortKey="points">
                Apply points
              </SortHeader>
              <SortHeader apps={apps} sortKey="match">
                <SparklesIcon className="size-3.5" />
                AI match
              </SortHeader>
              <PlainHeader>Expected pay</PlainHeader>
              <PlainHeader>Experience</PlainHeader>
              <PlainHeader>ID Proof</PlainHeader>
              <SortHeader apps={apps} sortKey="newest">
                Applied
              </SortHeader>
              <PlainHeader>Status</PlainHeader>
              <PlainHeader>
                <span className="sr-only">Actions</span>
              </PlainHeader>
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-10">
                  {/* Sticky so the message stays centred in the card while the table scrolls. */}
                  <div className="sticky left-0 mx-auto w-full max-w-md">
                    {empty ? <TableNoApplications /> : <NoMatches apps={apps} />}
                  </div>
                </td>
              </tr>
            ) : (
              rows.map((a) => (
                <tr
                  key={a.id}
                  onClick={() => apps.open(a.id)}
                  data-state={checked.has(a.id) ? "selected" : undefined}
                  className="cursor-pointer type-body-sm text-foreground transition-colors hover:bg-secondary/60 data-[state=selected]:bg-secondary"
                >
                  <td className="py-3 pr-1 pl-4" onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      aria-label={`Select ${apps.who(a)}`}
                      checked={checked.has(a.id)}
                      onCheckedChange={(v) => toggle(a.id, v === true)}
                    />
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <ApplicantAvatar a={a} />
                      <div className="flex min-w-0 flex-col">
                        <NameButton a={a} apps={apps} className="type-label" />
                        <span className="type-caption whitespace-nowrap text-muted-foreground">{a.headline}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
                    <ApplyPointsBadge points={a.points} />
                  </td>
                  <td className="px-3 py-3">
                    <MatchChip match={a.match} short />
                  </td>
                  <td className="px-3 py-3 font-medium whitespace-nowrap">{money(a.pay)}</td>
                  <td className="px-3 py-3 whitespace-nowrap">{years(a.years)}</td>
                  <td className="px-3 py-3 tabular-nums">{a.idProof}</td>
                  <td className="px-3 py-3 whitespace-nowrap text-muted-foreground">{a.applied}</td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-1.5">
                      <StatusBadge status={a.status} />
                      <HiringStatusBadge a={a} apps={apps} />
                    </div>
                  </td>
                  <td className="py-3 pr-4 pl-3">
                    <div className="flex items-center justify-end gap-1">
                      <PinButton a={a} apps={apps} />
                      <RowMenu a={a} apps={apps} />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {rows.length > 0 && (
        <div className="border-t px-4 py-3 type-body-sm text-muted-foreground">
          Showing {rows.length} of {apps.list.length} applicants
        </div>
      )}
    </Card>
  )
}

/** Copy for a post with no applications: still in review (invisible to workers) or just live. */
function emptyCopy(inReview: boolean, paid = false) {
  return inReview
    ? {
        title: "Your job post is in review",
        body: `Workers can’t see your post until our team approves it, ${paid ? "usually within a few hours" : "usually within 2 working days"}. Applications will be listed here once it’s live.`,
      }
    : {
        title: "No applications yet",
        body: "Your job post went live today. Applicants show up here as soon as workers apply, and most posts get their first application within a day.",
      }
}

function TableNoApplications() {
  const p = useProto()
  const inReview = p.jobStatus === "in-review"
  const copy = emptyCopy(inReview, p.plan !== "free")
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          {inReview ? <ClockIcon /> : <InboxIcon />}
        </EmptyMedia>
        <EmptyTitle>{copy.title}</EmptyTitle>
        <EmptyDescription>{copy.body}</EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="flex-row flex-wrap justify-center">
        {!inReview && (
          <Button size="sm" onClick={() => copyJobLink(p.job.title)}>
            <Share2Icon data-icon="inline-start" />
            Share job post
          </Button>
        )}
        <Button variant="outline" size="sm" onClick={() => p.navigate("post-job")}>
          Edit job post
        </Button>
      </EmptyContent>
    </Empty>
  )
}

/* -------------------------------------------------------------------------- */
/* Empty states (A and B)                                                     */
/* -------------------------------------------------------------------------- */

function EmptyA() {
  const p = useProto()
  const inReview = p.jobStatus === "in-review"
  const copy = emptyCopy(inReview, p.plan !== "free")
  return (
    <Card>
      <Empty className="py-10">
        <EmptyHeader>
          <EmptyMedia>
            <Illustration src="/assets/illustrations/resume-folder.svg" />
          </EmptyMedia>
          <EmptyTitle>
            <h2 className="type-h4">{copy.title}</h2>
          </EmptyTitle>
          <EmptyDescription className="type-body">{copy.body}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="flex-row flex-wrap justify-center gap-3">
          {!inReview && (
            <Button onClick={() => copyJobLink(p.job.title)}>
              <Share2Icon data-icon="inline-start" />
              Share job post
            </Button>
          )}
          <Button variant="outline" onClick={() => p.navigate("post-job")}>
            Edit job post
          </Button>
        </EmptyContent>
      </Empty>
    </Card>
  )
}

const checklist = [
  { done: true, title: "Salary range added", body: "Posts with a salary get more applicants." },
  { done: true, title: "Skills added", body: "Workers find your post by skill." },
  { done: false, title: "Describe a typical day", body: "Clear tasks and hours attract better matches." },
]

function EmptyB() {
  const p = useProto()
  const inReview = p.jobStatus === "in-review"
  return (
    <div className="grid items-stretch gap-6 @3xl/apps:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <Card className="order-last @3xl/apps:order-first">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <InboxIcon />
            </EmptyMedia>
            <EmptyTitle>No applicants yet</EmptyTitle>
            <EmptyDescription>
              {inReview
                ? "Workers can’t see your post while it’s in review. Applicants will be listed here once it’s live."
                : "New applicants will be listed here."}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </Card>
      <Card>
        <div className="flex flex-col gap-6 px-6">
          <div className="flex flex-col items-start gap-4">
            <Illustration src="/assets/illustrations/resume-folder.svg" />
            <div className="flex flex-col gap-2">
              <h2 className="type-h4 text-foreground">Don&rsquo;t wait for applications</h2>
              <p className="max-w-md type-body text-muted-foreground">
                {inReview
                  ? `Your job post is in review, so workers can’t see it yet. In the meantime, search for ${p.job.skill.toLowerCase()} workers and message the ones you like.`
                  : `Your job post went live today. While workers find it, search for ${p.job.skill.toLowerCase()} workers and invite them to apply.`}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => p.navigate("worker-search")}>
                <SearchIcon data-icon="inline-start" />
                Find talent
              </Button>
              {!inReview && (
                <Button variant="outline" onClick={() => copyJobLink(p.job.title)}>
                  Share job post
                </Button>
              )}
            </div>
          </div>
          <Card variant="secondary" size="sm">
            <div className="flex flex-col gap-4 px-4">
              <h3 className="type-h6 text-foreground">Get more applications</h3>
              <ul className="flex flex-col gap-4">
                {checklist.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    {item.done ? (
                      <CheckCircle2Icon className="mt-0.5 size-5 shrink-0 text-success" aria-label="Done" />
                    ) : (
                      <CircleIcon className="mt-0.5 size-5 shrink-0 text-muted-foreground" aria-label="To do" />
                    )}
                    <div className="flex flex-col gap-0.5">
                      <span className="type-label font-semibold text-foreground">{item.title}</span>
                      <span className="type-body-sm text-muted-foreground">{item.body}</span>
                      {!item.done && (
                        <Button variant="link" size="xs" className="w-fit px-0" onClick={() => p.navigate("post-job")}>
                          Add it to your job post
                        </Button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>
      </Card>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

export function ApplicationsPage() {
  const apps = useApplications()
  const { p } = apps
  const variation = p.variation()
  const empty = p.pageState() === "empty"

  return (
    <EmployerShell active="Job posts">
      <div className="@container/apps flex flex-col gap-6">
        <PageHeader apps={apps} empty={empty} />
        {!empty && p.plan === "free" && <FreePlanNotice />}
        {empty ? (
          variation === "b" ? (
            <EmptyB />
          ) : variation === "c" ? (
            <ComparisonTable apps={apps} empty />
          ) : (
            <EmptyA />
          )
        ) : (
          <>
            <Toolbar apps={apps} />
            {variation === "b" ? (
              <SplitView apps={apps} />
            ) : variation === "c" ? (
              <ComparisonTable apps={apps} empty={false} />
            ) : (
              <RichList apps={apps} />
            )}
          </>
        )}
      </div>
    </EmployerShell>
  )
}
