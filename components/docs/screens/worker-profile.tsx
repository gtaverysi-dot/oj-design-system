"use client"

import * as React from "react"
import {
  BriefcaseIcon,
  CalendarIcon,
  CheckIcon,
  CircleDollarSignIcon,
  ClockIcon,
  DownloadIcon,
  ExternalLinkIcon,
  FileTextIcon,
  FlagIcon,
  GraduationCapIcon,
  LinkIcon,
  LockIcon,
  MapPinIcon,
  MessageSquareIcon,
  MoreHorizontalIcon,
  PinIcon,
  ShieldCheckIcon,
  XIcon,
  UserRoundIcon,
} from "lucide-react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { FieldInfo } from "@/components/ui/field"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Progress } from "@/components/ui/progress"
import { Rating } from "@/components/ui/rating"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { IdProofBadge } from "@/components/ui/worker-profile-card"

/* -------------------------------------------------------------------------- */
/* Sample worker                                                              */
/* -------------------------------------------------------------------------- */

const worker = {
  name: "Maria Santos",
  first: "Maria",
  initials: "MS",
  title: "Graphics Designer / Virtual Assistant",
  location: "Cebu City, Philippines",
  idProof: 93,
  lastActive: "Yesterday",
  memberSince: "2019",
  rate: "$6.25/hr",
  monthly: "$1,100/mo",
  availability: "Full-time · 8 hrs/day",
  education: "Bachelor’s degree, BS Information Technology",
  iq: 118,
  english: 92,
  disc: "High I",
  discSummary: "Outgoing, persuasive, energized by collaboration.",
  description: [
    "I’m a full-time freelance designer and virtual assistant with 6 years of experience helping small businesses look professional and stay organized.",
    "On the design side I create brand identities, social media graphics, and website mockups in Figma and Canva. On the admin side I manage inboxes, calendars, and customer support tickets for US-based clients.",
    "I work US hours, reply within the hour, and document everything so you always know where a project stands.",
  ],
  skills: [
    { name: "Graphic Design", level: 5, years: "5+ years" },
    { name: "Figma", level: 4, years: "3–5 years" },
    { name: "Canva", level: 5, years: "5+ years" },
    { name: "Office & Admin VA", level: 5, years: "5+ years" },
    { name: "Social Media Marketing", level: 3, years: "1–2 years" },
    { name: "Customer Support", level: 4, years: "3–5 years" },
    { name: "Email Management", level: 4, years: "3–5 years" },
    { name: "WordPress", level: 2, years: "< 1 year" },
  ],
  portfolio: [
    { label: "Behance portfolio", detail: "behance.net/mariasantos", icon: ExternalLinkIcon },
    { label: "Personal website", detail: "mariasantos.design", icon: ExternalLinkIcon },
  ],
  resume: "Maria_Santos_Resume.pdf",
  contact: [
    ["Email", "maria.santos@example.com"],
    ["Skype", "maria.santos.design"],
    ["WhatsApp", "+63 917 000 0000"],
  ] as const,
}

type ProfileProps = { upgraded: boolean }

/** Optional handlers so an app (e.g. the prototype) can route the profile's actions. */
type ProfileActions = {
  /** "Message Maria" (upgraded accounts). */
  onMessage?: () => void
  /** "Upgrade to contact" / "Upgrade to see" (free accounts). */
  onUpgrade?: () => void
  /** Controls with no behaviour in the docs (report, download resume). */
  onPlaceholderAction?: (label: string) => void
  /** Controlled Pin (e.g. shared with an app's inbox); the screen keeps its own state when omitted. */
  pinned?: boolean
  onPinnedChange?: (pinned: boolean) => void
}

const ActionsContext = React.createContext<ProfileActions>({})

/* -------------------------------------------------------------------------- */
/* Shared pieces                                                              */
/* -------------------------------------------------------------------------- */

function WorkerName({ upgraded, className }: ProfileProps & { className?: string }) {
  if (upgraded) return <span className={className}>{worker.name}</span>
  return (
    <span className="inline-flex items-center gap-1.5">
      {/* Placeholder text — never ship the real name to a free account. */}
      <span aria-hidden="true" className={cn(className, "blur-[6px] select-none")}>
        Hidden Name
      </span>
      <span className="sr-only">Name hidden</span>
      <FieldInfo label="Why is the name hidden?">
        Upgrade to see worker names and contact details.
      </FieldInfo>
    </span>
  )
}

/** Free accounts (`hidden`) see a generic person, never the worker's initials. */
function ProfileAvatar({ size = "size-24", hidden = false }: { size?: string; hidden?: boolean }) {
  return (
    <Avatar className={size}>
      <AvatarFallback className="bg-blue-100 type-h2 text-primary">
        {hidden ? <UserRoundIcon aria-hidden="true" className="size-1/2" /> : worker.initials}
      </AvatarFallback>
    </Avatar>
  )
}

function MetaLine({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-1 type-body-sm text-muted-foreground", className)}>
      <span className="inline-flex items-center gap-1.5">
        <MapPinIcon className="size-4" /> {worker.location}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <ClockIcon className="size-4" /> Active {worker.lastActive.toLowerCase()}
      </span>
    </div>
  )
}

function usePin() {
  const actions = React.useContext(ActionsContext)
  const [own, setOwn] = React.useState(false)
  const controlled = actions.pinned !== undefined
  const pinned = controlled ? !!actions.pinned : own
  const toggle = () => {
    if (controlled) actions.onPinnedChange?.(!pinned)
    else setOwn(!pinned)
    toast.success(pinned ? "Removed from pinned workers" : "Added to pinned workers")
  }
  return { pinned, toggle }
}

function PrimaryAction({ upgraded, className }: ProfileProps & { className?: string }) {
  const { onMessage, onUpgrade } = React.useContext(ActionsContext)
  return upgraded ? (
    <Button className={className} onClick={onMessage}>
      <MessageSquareIcon data-icon="inline-start" />
      Message {worker.first}
    </Button>
  ) : (
    <Button variant="highlight" className={className} onClick={onUpgrade}>
      <LockIcon data-icon="inline-start" />
      Upgrade to contact
    </Button>
  )
}

function PinButton({ pinned, onToggle }: { pinned: boolean; onToggle: () => void }) {
  return (
    <Button variant="outline" aria-pressed={pinned} onClick={onToggle}>
      <PinIcon data-icon="inline-start" className={pinned ? "fill-current" : undefined} />
      {pinned ? "Pinned" : "Pin"}
    </Button>
  )
}

function BackgroundCheckButton({ className }: { className?: string }) {
  return (
    <Button
      variant="secondary"
      className={className}
      onClick={() => toast.success("Background data check requested")}
    >
      <ShieldCheckIcon data-icon="inline-start" />
      Background data check
    </Button>
  )
}

function MoreMenu() {
  const { onPlaceholderAction } = React.useContext(ActionsContext)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" aria-label="More actions">
          <MoreHorizontalIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuItem onSelect={() => toast.success("Profile link copied")}>
            <LinkIcon /> Copy profile link
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => onPlaceholderAction?.("Report profile")}>
            <FlagIcon /> Report profile
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const facts = [
  { icon: CircleDollarSignIcon, label: "Rate", value: `${worker.rate} · ${worker.monthly}` },
  { icon: BriefcaseIcon, label: "Availability", value: worker.availability },
  { icon: GraduationCapIcon, label: "Education", value: worker.education },
  { icon: CalendarIcon, label: "Member since", value: worker.memberSince },
]

function FactList() {
  return (
    <dl className="flex flex-col gap-4">
      {facts.map((f) => (
        <div key={f.label} className="flex gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
            <f.icon className="size-4" />
          </span>
          <div className="flex min-w-0 flex-col">
            <dt className="type-caption text-muted-foreground">{f.label}</dt>
            <dd className="type-body-sm font-medium">{f.value}</dd>
          </div>
        </div>
      ))}
    </dl>
  )
}

function About() {
  return (
    <div className="flex max-w-prose flex-col gap-3 type-body">
      {worker.description.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  )
}

function SkillList({ limit }: { limit?: number }) {
  const skills = limit ? worker.skills.slice(0, limit) : worker.skills
  return (
    <ul className="flex flex-col divide-y">
      {skills.map((s) => (
        <li key={s.name} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
          <div className="flex min-w-0 flex-col">
            <span className="type-body-sm font-medium">{s.name}</span>
            <span className="type-caption text-muted-foreground">{s.years}</span>
          </div>
          <Rating readOnly size="sm" value={s.level} label={`${s.name} skill level`} />
        </li>
      ))}
    </ul>
  )
}

/** Stat tiles: sentence-case label, semibold sans value, optional meter/hint. */
function Assessments({ columns = "sm:grid-cols-3" }: { columns?: string }) {
  return (
    <div className={`grid gap-3 ${columns}`}>
      <div className="flex flex-col gap-1 rounded-xl border p-4">
        <span className="type-body-sm text-muted-foreground">IQ score</span>
        <span className="text-3xl font-semibold">{worker.iq}</span>
        <span className="type-caption text-muted-foreground">Above average</span>
      </div>
      <div className="flex flex-col gap-1 rounded-xl border p-4">
        <span className="type-body-sm text-muted-foreground">English score</span>
        <span className="text-3xl font-semibold">{worker.english}%</span>
        <Progress value={worker.english} aria-label={`English score ${worker.english}%`} className="mt-1" />
      </div>
      <div className="flex flex-col gap-1 rounded-xl border p-4">
        <span className="flex items-center gap-1 type-body-sm text-muted-foreground">
          Personality (DISC)
          <FieldInfo label="What is DISC?">
            DISC describes work style: Dominance, Influence, Steadiness and
            Conscientiousness. “High I” people lead with enthusiasm and
            relationships.
          </FieldInfo>
        </span>
        <span className="text-3xl font-semibold">{worker.disc}</span>
        <span className="type-caption text-muted-foreground">{worker.discSummary}</span>
      </div>
    </div>
  )
}

function Portfolio({ upgraded }: ProfileProps) {
  const { onPlaceholderAction } = React.useContext(ActionsContext)
  // Links and file names can reveal identity, so free accounts see them locked.
  if (!upgraded) {
    return (
      <ItemGroup className="gap-2">
        {[
          { label: "Portfolio links", detail: `${worker.portfolio.length} links`, icon: ExternalLinkIcon },
          { label: "Resume", detail: "PDF", icon: FileTextIcon },
        ].map((p) => (
          <Item key={p.label} variant="outline">
            <ItemMedia variant="icon" className="size-10 rounded-lg bg-secondary text-primary">
              <p.icon />
            </ItemMedia>
            <ItemContent className="gap-0">
              <ItemTitle className="type-label">{p.label}</ItemTitle>
              <ItemDescription>{p.detail} · visible after upgrading</ItemDescription>
            </ItemContent>
            <ItemActions>
              <LockIcon aria-label="Locked" className="size-4 text-muted-foreground" />
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    )
  }
  return (
    <ItemGroup className="gap-2">
      {worker.portfolio.map((p) => (
        <Item key={p.label} variant="outline" asChild>
          <a href="#worker-profile" onClick={(e) => e.preventDefault()}>
            <ItemMedia variant="icon" className="size-10 rounded-lg bg-secondary text-primary">
              <p.icon />
            </ItemMedia>
            <ItemContent className="gap-0">
              <ItemTitle className="type-label">{p.label}</ItemTitle>
              <ItemDescription>{p.detail}</ItemDescription>
            </ItemContent>
          </a>
        </Item>
      ))}
      <Item variant="outline">
        <ItemMedia variant="icon" className="size-10 rounded-lg bg-secondary text-primary">
          <FileTextIcon />
        </ItemMedia>
        <ItemContent className="gap-0">
          <ItemTitle className="type-label">Resume</ItemTitle>
          <ItemDescription>{worker.resume}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Download resume"
            onClick={() => onPlaceholderAction?.("Download resume")}
          >
            <DownloadIcon />
          </Button>
        </ItemActions>
      </Item>
    </ItemGroup>
  )
}

function Contact({ upgraded }: ProfileProps) {
  const { onUpgrade } = React.useContext(ActionsContext)
  if (upgraded) {
    return (
      <dl className="flex flex-col gap-3">
        {worker.contact.map(([k, v]) => (
          <div key={k} className="flex flex-wrap justify-between gap-x-4 gap-y-0.5">
            <dt className="type-body-sm text-muted-foreground">{k}</dt>
            <dd className="type-body-sm font-medium break-all">{v}</dd>
          </div>
        ))}
      </dl>
    )
  }
  return (
    <div className="relative overflow-hidden rounded-xl bg-muted p-4">
      {/* Blurred placeholder lines — no real contact data on free accounts. */}
      <div aria-hidden="true" className="flex flex-col gap-3 blur-[5px] select-none">
        {["Email", "Skype", "WhatsApp"].map((k) => (
          <div key={k} className="flex justify-between type-body-sm">
            <span>{k}</span>
            <span>xxxxxxxx@xxxxx.com</span>
          </div>
        ))}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background/60 p-4 text-center">
        <LockIcon aria-hidden="true" className="size-5 text-primary" />
        <p className="type-label">Contact details are for upgraded accounts</p>
        <Button variant="highlight" size="sm" onClick={onUpgrade}>
          Upgrade to see
        </Button>
      </div>
    </div>
  )
}

function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}

/* -------------------------------------------------------------------------- */
/* A — Summary sidebar                                                        */
/* -------------------------------------------------------------------------- */

export function WorkerProfileSidebar({
  upgraded,
  ...actions
}: ProfileProps & ProfileActions) {
  return (
    <ActionsContext.Provider value={actions}>
      <WorkerProfileSidebarLayout upgraded={upgraded} />
    </ActionsContext.Provider>
  )
}

function WorkerProfileSidebarLayout({ upgraded }: ProfileProps) {
  const { pinned, toggle } = usePin()
  const [rating, setRating] = React.useState(0)

  return (
    <div className="@container/profile">
      <div className="grid items-start gap-6 @3xl/profile:grid-cols-[300px_1fr]">
        <Card className="@3xl/profile:sticky @3xl/profile:top-20">
          <CardContent className="flex flex-col gap-6">
            <div className="flex flex-col items-center gap-3 text-center">
              <ProfileAvatar hidden={!upgraded} />
              <div className="flex flex-col items-center gap-1">
                <h2 className="type-h4">
                  <WorkerName upgraded={upgraded} />
                </h2>
                <p className="type-body-sm text-muted-foreground">{worker.title}</p>
              </div>
              <IdProofBadge score={worker.idProof} />
              <MetaLine className="justify-center" />
            </div>
            <div className="flex flex-col gap-3">
              <PrimaryAction upgraded={upgraded} className="w-full" />
              <BackgroundCheckButton className="w-full" />
              <div className="flex gap-3">
                <div className="flex-1 *:w-full">
                  <PinButton pinned={pinned} onToggle={toggle} />
                </div>
                <MoreMenu />
              </div>
            </div>
            <Separator />
            <FactList />
            <Separator />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="type-label">Your rating</span>
              <Rating value={rating} onValueChange={setRating} size="sm" label="Your rating" />
            </div>
          </CardContent>
        </Card>

        <div className="flex min-w-0 flex-col gap-6">
          <Section title="About">
            <About />
          </Section>
          <Section title="Skills" description="Self-rated level and years of experience.">
            <SkillList />
          </Section>
          <Section title="Assessments" description="Taken on OnlineJobs.ph.">
            <Assessments />
          </Section>
          <Section title="Portfolio & resume">
            <Portfolio upgraded={upgraded} />
          </Section>
          <Section title="Contact details">
            <Contact upgraded={upgraded} />
          </Section>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* B — Header + tabs                                                          */
/* -------------------------------------------------------------------------- */

export function WorkerProfileTabs({
  upgraded,
  ...actions
}: ProfileProps & ProfileActions) {
  return (
    <ActionsContext.Provider value={actions}>
      <WorkerProfileTabsLayout upgraded={upgraded} />
    </ActionsContext.Provider>
  )
}

function WorkerProfileTabsLayout({ upgraded }: ProfileProps) {
  const { pinned, toggle } = usePin()
  const tiles = [
    { label: "Rate", value: worker.rate, hint: worker.monthly },
    { label: "Availability", value: "Full-time", hint: "8 hrs/day" },
    { label: "English score", value: `${worker.english}%`, hint: "Assessment" },
    { label: "Last active", value: worker.lastActive, hint: `Member since ${worker.memberSince}` },
  ]

  return (
    <div className="@container/profile flex flex-col gap-6">
      <Card className="gap-0 py-0">
        <div aria-hidden="true" className="h-20 bg-primary @3xl/profile:h-24" />
        <div className="flex flex-col gap-4 px-6 pb-6">
          <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
            <div className="rounded-full ring-4 ring-card">
              <ProfileAvatar hidden={!upgraded} />
            </div>
            <div className="flex flex-wrap gap-3">
              <PinButton pinned={pinned} onToggle={toggle} />
              <MoreMenu />
              <BackgroundCheckButton />
              <PrimaryAction upgraded={upgraded} />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="type-h3">
                <WorkerName upgraded={upgraded} />
              </h2>
              <IdProofBadge score={worker.idProof} />
            </div>
            <p className="type-body-lg text-muted-foreground">{worker.title}</p>
            <MetaLine />
          </div>
          <dl className="grid grid-cols-2 gap-3 pt-2 @3xl/profile:grid-cols-4">
            {tiles.map((t) => (
              <div key={t.label} className="flex flex-col gap-0.5 rounded-xl bg-secondary p-4">
                <dt className="type-body-sm text-muted-foreground">{t.label}</dt>
                <dd className="text-xl font-semibold">{t.value}</dd>
                <dd className="type-caption text-muted-foreground">{t.hint}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Card>

      <Tabs defaultValue="overview" className="gap-6">
        <TabsList variant="line" className="overflow-x-auto">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="assessments">Assessments</TabsTrigger>
          <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          <TabsTrigger value="contact">
            Contact
            {!upgraded && <LockIcon aria-label="Locked" className="size-3.5" />}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="grid items-start gap-6 @4xl/profile:grid-cols-[1fr_320px]">
          <Section title="About">
            <About />
          </Section>
          <Section title="Top skills">
            <SkillList limit={4} />
          </Section>
        </TabsContent>
        <TabsContent value="skills">
          <Section title={`All skills (${worker.skills.length})`} description="Self-rated level and years of experience.">
            <SkillList />
          </Section>
        </TabsContent>
        <TabsContent value="assessments">
          <Section title="Assessments" description="Taken on OnlineJobs.ph.">
            <Assessments />
          </Section>
        </TabsContent>
        <TabsContent value="portfolio">
          <Section title="Portfolio & resume">
            <Portfolio upgraded={upgraded} />
          </Section>
        </TabsContent>
        <TabsContent value="contact">
          <Section title="Contact details">
            <Contact upgraded={upgraded} />
          </Section>
        </TabsContent>
      </Tabs>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* C — Job match                                                              */
/* -------------------------------------------------------------------------- */

const jobPosts = {
  design: {
    title: "Graphic Designer for Product Packaging",
    required: ["Graphic Design", "Figma", "Canva", "Adobe Illustrator"],
    budget: "$800–$1,200/mo",
    withinBudget: true,
    type: "Full-time",
    fullTime: true,
  },
  va: {
    title: "Full-time Virtual Assistant (US hours)",
    required: ["Office & Admin VA", "Email Management", "Customer Support"],
    budget: "$700–$900/mo",
    withinBudget: false,
    type: "Full-time",
    fullTime: true,
  },
  social: {
    title: "Part-time Social Media Manager",
    required: ["Social Media Marketing", "Canva", "Copywriting"],
    budget: "$400–$600/mo",
    withinBudget: false,
    type: "Part-time",
    fullTime: false,
  },
}
type JobKey = keyof typeof jobPosts

function MatchRow({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span
        className={
          ok
            ? "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success-subtle text-success"
            : "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground"
        }
      >
        {ok ? <CheckIcon className="size-3.5" /> : <XIcon className="size-3.5" />}
      </span>
      <span className="type-body-sm">
        <span className="sr-only">{ok ? "Matches: " : "Missing: "}</span>
        {children}
      </span>
    </li>
  )
}

/** The host app's own job post, preselected in the comparison (e.g. the job the worker applied to). */
type CurrentJob = { title: string; skill?: string; salary?: string }

export function WorkerProfileMatch({
  upgraded,
  currentJob,
  ...actions
}: ProfileProps & ProfileActions & { currentJob?: CurrentJob }) {
  return (
    <ActionsContext.Provider value={actions}>
      <WorkerProfileMatchLayout upgraded={upgraded} currentJob={currentJob} />
    </ActionsContext.Provider>
  )
}

type JobPost = (typeof jobPosts)[JobKey] | {
  title: string
  required: string[]
  budget: string
  withinBudget: boolean
  type: string
  fullTime: boolean
}

/** Job posts to compare with: the docs samples, plus the host's job first when it isn't one of them. */
function jobOptions(current?: CurrentJob): { posts: Record<string, JobPost>; initial: string } {
  if (!current) return { posts: jobPosts, initial: "design" }
  const existing = (Object.keys(jobPosts) as JobKey[]).find((k) => jobPosts[k].title === current.title)
  if (existing) return { posts: jobPosts, initial: existing }
  const pay = Number(current.salary?.replace(/[^\d.]/g, "") || 0)
  const own: JobPost = {
    title: current.title,
    required: [...new Set([current.skill ?? "Social Media Marketing", "Canva", "Copywriting"])],
    budget: current.salary ?? "not set",
    withinBudget: pay >= 1100,
    type: "Full-time",
    fullTime: true,
  }
  return { posts: { current: own, ...jobPosts }, initial: "current" }
}

function WorkerProfileMatchLayout({ upgraded, currentJob }: ProfileProps & { currentJob?: CurrentJob }) {
  const { pinned, toggle } = usePin()
  const { posts, initial } = React.useMemo(() => jobOptions(currentJob), [currentJob])
  const [job, setJob] = React.useState(initial)
  const post = posts[job] ?? posts[initial]
  const matched = post.required.filter((r) => worker.skills.some((s) => s.name === r))

  return (
    <div className="@container/profile flex flex-col gap-6">
      <Card>
        <CardContent className="flex flex-wrap items-center gap-4">
          <ProfileAvatar size="size-16" hidden={!upgraded} />
          <div className="flex min-w-56 flex-1 flex-col gap-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="type-h4">
                <WorkerName upgraded={upgraded} />
              </h2>
              <IdProofBadge score={worker.idProof} />
            </div>
            <p className="type-body-sm text-muted-foreground">{worker.title}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PinButton pinned={pinned} onToggle={toggle} />
            <MoreMenu />
            <BackgroundCheckButton />
            <PrimaryAction upgraded={upgraded} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>How {upgraded ? worker.first : "this worker"} fits your job</CardTitle>
          <CardDescription>Compared against one of your job posts.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div data-density="compact" className="max-w-md">
            <Select value={job} onValueChange={setJob}>
              <SelectTrigger aria-label="Compare with job post">
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper">
                <SelectGroup>
                  {Object.keys(posts).map((k) => (
                    <SelectItem key={k} value={k}>
                      {posts[k].title}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-6 @3xl/profile:grid-cols-2">
            <div className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="type-h6">Required skills</h3>
                <span className="type-body-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {matched.length} of {post.required.length}
                  </span>{" "}
                  matched
                </span>
              </div>
              <Progress
                value={(matched.length / post.required.length) * 100}
                aria-label={`${matched.length} of ${post.required.length} required skills matched`}
              />
              <ul className="flex flex-col gap-2.5 pt-1">
                {post.required.map((r) => {
                  const skill = worker.skills.find((s) => s.name === r)
                  return (
                    <MatchRow key={r} ok={!!skill}>
                      <span className="font-medium">{r}</span>
                      <span className="text-muted-foreground">
                        {skill ? ` · ${skill.years}` : " · not listed"}
                      </span>
                    </MatchRow>
                  )
                })}
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="type-h6">Terms</h3>
              <ul className="flex flex-col gap-2.5">
                <MatchRow ok={post.withinBudget}>
                  Asks <span className="font-medium">{worker.monthly}</span> · your budget is{" "}
                  {post.budget}
                </MatchRow>
                <MatchRow ok={post.fullTime}>
                  Wants <span className="font-medium">full-time</span> · your post is{" "}
                  {post.type.toLowerCase()}
                </MatchRow>
                <MatchRow ok>
                  Works <span className="font-medium">US hours</span>
                </MatchRow>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Section title="At a glance">
        <Assessments columns="@2xl/profile:grid-cols-3" />
      </Section>

      <div className="grid items-start gap-6 @4xl/profile:grid-cols-[1fr_340px]">
        <Section title="About">
          <About />
        </Section>
        <div className="flex flex-col gap-6">
          <Section title="All skills">
            <SkillList />
          </Section>
          <Section title="Contact details">
            <Contact upgraded={upgraded} />
          </Section>
        </div>
      </div>
    </div>
  )
}
