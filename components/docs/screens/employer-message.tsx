"use client"

import * as React from "react"
import {
  ArchiveIcon,
  ArrowLeftIcon,
  BriefcaseIcon,
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleDollarSignIcon,
  EyeIcon,
  GraduationCapIcon,
  LockIcon,
  MoreHorizontalIcon,
  PinIcon,
  ShieldCheckIcon,
  TagIcon,
  UserCheckIcon,
  UserIcon,
  XIcon,
} from "lucide-react"
import { toast } from "sonner"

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
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { FieldInfo } from "@/components/ui/field"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message"
import { MessageComposer } from "@/components/ui/message-composer"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
} from "@/components/ui/message-scroller"
import { Rating } from "@/components/ui/rating"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { IdProofBadge } from "@/components/ui/worker-profile-card"
import { InboxSidebar, type Folder } from "@/components/docs/screens/employer-inbox"
import { SiteHeader } from "@/components/ui/site-header"

/* -------------------------------------------------------------------------- */
/* Sample data                                                                */
/* -------------------------------------------------------------------------- */

const worker = {
  name: "Jaimie Ruth Rosario",
  initials: "JR",
  title: "Data Entry and Customer Service with Amazon",
  idProof: 98,
  applyPoints: 3,
  contact:
    "Henry Cruz\nGitHub: github.com/ihenvyr\nTwitter: twitter.com/ihenvyr\n\nOther info:\nFacebook: facebook.com/ihenvyr",
  details: [
    { icon: CircleDollarSignIcon, label: "Looking for", value: "Full-time work (8 hours/day) at $6.25/hr ($1,100/mo)" },
    { icon: CalendarIcon, label: "Last active", value: "Yesterday" },
    { icon: GraduationCapIcon, label: "Education", value: "High school diploma" },
    {
      icon: BriefcaseIcon,
      label: "Experience",
      value:
        "4 years in graphic design, data entry, ClickFunnels, email support and virtual assistance. I’ve worked with many companies, from startups to large corporations, and I have a lot of project experience across e-commerce and SaaS teams.",
    },
  ],
}

export type ThreadMessage = {
  id: string
  from: "worker" | "you"
  body: string
  time: string
  /** `event` renders a centered system line; `offer` needs `renderMessage` to draw its card. */
  kind?: "text" | "offer" | "event"
}

/** Who the conversation is with. The docs show Jaimie; apps can pass their own. */
export type Applicant = {
  name: string
  initials: string
  title: string
  idProof: number
  /** Apply points spent on the application; omit when the worker didn't apply. */
  applyPoints?: number
  contact: string
  details: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }[]
  /** Conversation subject, e.g. the application's first line. */
  subject: string
  /** Job post the conversation is about. */
  job?: string
  labels?: string[]
  thread: ThreadMessage[]
}

const initialThread: ThreadMessage[] = [
  {
    id: "t1",
    from: "worker",
    time: "1 week ago",
    body: `Hi John,

I saw your post for a Frontend Developer and I’d love to be considered. For the past four years I’ve handled data entry and customer service for an Amazon seller, and over the last two I’ve been building internal tools in React — order dashboards, a returns tracker, and a small inventory app the team still uses every day.

I’m comfortable working US hours, I reply fast, and I write clear handover notes so nothing gets lost between shifts. I’ve attached links to two projects in my profile, and I’m happy to do a short paid test task so you can see how I work.

Thank you for your time — I really want to work with you!

Regards,
Jaimie`,
  },
]

const allLabels = ["Follow up", "Waiting for response"]

const defaultApplicant: Applicant = {
  ...worker,
  subject: "I want to work with you!",
  labels: ["Follow up"],
  thread: initialThread,
}

type HeadingLevel = 2 | 3
const headingTag = (level: number) => `h${level}` as "h2" | "h3" | "h4"

/** Free accounts: blur the worker's name (same pattern as the worker profile). */
function WorkerName({ name, hidden }: { name: string; hidden: boolean }) {
  if (!hidden) return <>{name}</>
  return (
    <span className="inline-flex items-center gap-1.5">
      {/* Placeholder text — never ship the real name to a free account. */}
      <span aria-hidden="true" className="blur-[6px] select-none">
        Hidden Name
      </span>
      <span className="sr-only">Name hidden</span>
      <FieldInfo label="Why is the name hidden?">
        Upgrade to see worker names and contact details.
      </FieldInfo>
    </span>
  )
}

/** Panel layout per breakpoint: beside the thread from @3xl (docs) or only from @5xl. */
const panelLayout = {
  "3xl": {
    frame: "@3xl/msg:h-[880px]",
    row: "@3xl/msg:flex-row",
    aside: "@3xl/msg:w-88 @3xl/msg:shrink-0 @3xl/msg:border-t-0 @3xl/msg:border-l",
    wide: "@3xl/msg:flex",
    narrow: "@3xl/msg:hidden",
  },
  "5xl": {
    frame: "@5xl/msg:h-[880px]",
    row: "@5xl/msg:flex-row",
    aside: "@5xl/msg:w-88 @5xl/msg:shrink-0 @5xl/msg:border-t-0 @5xl/msg:border-l",
    wide: "@5xl/msg:flex",
    narrow: "@5xl/msg:hidden",
  },
} as const
type PanelBreakpoint = keyof typeof panelLayout

/* -------------------------------------------------------------------------- */
/* Pieces                                                                     */
/* -------------------------------------------------------------------------- */

/** Divider above the first unread message when a thread opens there. */
function NewDivider() {
  return (
    <p className="flex items-center gap-3 type-caption font-semibold text-primary before:h-px before:flex-1 before:bg-primary/40 after:h-px after:flex-1 after:bg-primary/40">
      New
    </p>
  )
}

/** After the thread grows (you sent something), bring the newest item to the end of the view. */
function FollowNewMessages({ count, lastId }: { count: number; lastId?: string }) {
  const { scrollToMessage } = useMessageScroller()
  const prev = React.useRef(count)
  React.useEffect(() => {
    const grew = count > prev.current
    prev.current = count
    if (!grew || !lastId) return
    const frame = requestAnimationFrame(() => {
      const el = document.querySelector<HTMLElement>(`[data-message-id="${CSS.escape(lastId)}"]`)
      const viewport = el?.closest<HTMLElement>("[data-slot=message-scroller-viewport]")
      // Taller than the view (a long offer card): show its top instead.
      const tall = !!el && !!viewport && el.offsetHeight > viewport.clientHeight - 32
      scrollToMessage(lastId, { align: tall ? "start" : "end", behavior: "smooth", scrollMargin: tall ? 16 : 0 })
    })
    return () => cancelAnimationFrame(frame)
  }, [count, lastId, scrollToMessage])
  return null
}

function ActionButton({
  icon: Icon,
  label,
  ...props
}: React.ComponentProps<typeof Button> & {
  icon: React.ComponentType<{ className?: string }>
  label: string
}) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className="h-auto min-w-0 flex-1 flex-col gap-1 px-1 py-2 text-center text-xs font-medium whitespace-normal aria-pressed:bg-accent"
      {...props}
    >
      <Icon />
      {label}
    </Button>
  )
}

function ApplicantPanel({
  worker,
  headingLevel,
  labels,
  onToggleLabel,
  pinned,
  onPinnedChange,
  archived = false,
  onArchivedChange,
  onHire,
  onViewProfile,
  onPlaceholderAction,
  nameHidden,
  hireLocked,
  onHireLocked,
  showHire,
  hireLabel = "Hire",
  hireLockedLabel = "Upgrade to hire",
  onHireClick,
  hireDisabledReason,
  layout,
  primaryHire = false,
  className,
}: {
  worker: Applicant
  /** Hire is the panel's full-width solid button (and Background data check goes outline). */
  primaryHire?: boolean
  className?: string
  headingLevel: HeadingLevel
  nameHidden: boolean
  hireLocked: boolean
  onHireLocked?: () => void
  showHire: boolean
  hireLabel?: string
  hireLockedLabel?: string
  onHireClick?: () => void
  hireDisabledReason?: string
  layout: PanelBreakpoint
  labels: string[]
  onToggleLabel: (l: string) => void
  pinned: boolean
  onPinnedChange: (p: boolean) => void
  /** Controlled archive (omit for the docs' toast-only Archive). */
  archived?: boolean
  onArchivedChange?: (archived: boolean) => void
  onHire?: () => void
  onViewProfile?: () => void
  onPlaceholderAction?: (label: string) => void
}) {
  const first = worker.name.split(" ")[0]
  const NameHeading = headingTag(headingLevel)
  const SubHeading = headingTag(headingLevel + 1)
  const [rating, setRating] = React.useState(0)
  const [expanded, setExpanded] = React.useState(false)

  return (
    <aside
      aria-label="Applicant"
      data-surface="tinted"
      className={className ?? `flex min-h-0 flex-col border-t bg-secondary ${panelLayout[layout].aside}`}
    >
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 *:shrink-0">
        <div className="flex flex-col items-center gap-2 pt-2 text-center">
          <Avatar className="size-16">
            <AvatarFallback className="bg-blue-100 type-h5 text-primary">
              {nameHidden ? <UserIcon aria-hidden="true" className="size-7" /> : worker.initials}
            </AvatarFallback>
          </Avatar>
          <NameHeading className="type-h4">
            <WorkerName name={worker.name} hidden={nameHidden} />
          </NameHeading>
          <p className="type-body-sm text-muted-foreground">{worker.title}</p>
        </div>

        <Card size="sm">
          <CardContent className="flex flex-wrap items-center justify-between gap-2">
            <span className="type-label" id="applicant-rating-label">
              Your rating
            </span>
            <Rating
              value={rating}
              onValueChange={(v) => {
                setRating(v)
                toast.success(`Rated ${v} of 5`)
              }}
              label="Your rating for this applicant"
            />
          </CardContent>
        </Card>

        <Card size="sm" className="py-2">
          <CardContent className="flex gap-1 px-2">
            <ActionButton
              icon={PinIcon}
              label={pinned ? "Pinned" : "Pin"}
              aria-pressed={pinned}
              onClick={() => onPinnedChange(!pinned)}
            />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <ActionButton icon={TagIcon} label="Label" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuGroup>
                  {allLabels.map((l) => (
                    <DropdownMenuCheckboxItem
                      key={l}
                      checked={labels.includes(l)}
                      onCheckedChange={() => onToggleLabel(l)}
                    >
                      {l}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            {!showHire || primaryHire ? null : hireLocked ? (
              <ActionButton icon={LockIcon} label={hireLockedLabel} onClick={onHireLocked} />
            ) : hireDisabledReason ? (
              // Disabled buttons don't get pointer or focus events, so the wrapper carries the tooltip.
              <Tooltip>
                <TooltipTrigger asChild>
                  <span tabIndex={0} className="flex min-w-0 flex-1 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring/20">
                    <ActionButton icon={UserCheckIcon} label={hireLabel} disabled />
                  </span>
                </TooltipTrigger>
                <TooltipContent>{hireDisabledReason}</TooltipContent>
              </Tooltip>
            ) : onHireClick ? (
              <ActionButton icon={UserCheckIcon} label={hireLabel} onClick={onHireClick} />
            ) : (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <ActionButton icon={UserCheckIcon} label={hireLabel} />
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogMedia>
                    <UserCheckIcon />
                  </AlertDialogMedia>
                  <AlertDialogTitle>Mark {first} as hired?</AlertDialogTitle>
                  <AlertDialogDescription>
                    {first} will move to Hired workers. You can then pay with
                    EasyPay and track hours with Timeproof.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => {
                      toast.success(`${first} marked as hired`)
                      onHire?.()
                    }}
                  >
                    Mark as hired
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            )}
            {onArchivedChange ? (
              <ActionButton
                icon={ArchiveIcon}
                label={archived ? "Unarchive" : "Archive"}
                aria-pressed={archived}
                onClick={() => onArchivedChange(!archived)}
              />
            ) : (
              <ActionButton
                icon={ArchiveIcon}
                label="Archive"
                onClick={() =>
                  toast("Conversation archived", {
                    action: { label: "Undo", onClick: () => toast("Moved back to inbox") },
                  })
                }
              />
            )}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <ActionButton icon={MoreHorizontalIcon} label="More" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  {["Download resume", "Copy profile link"].map((l) => (
                    <DropdownMenuItem key={l} onSelect={() => onPlaceholderAction?.(l)}>
                      {l}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem onSelect={() => onPlaceholderAction?.("Report applicant")}>
                    Report applicant
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    variant="destructive"
                    onSelect={() => onPlaceholderAction?.("Block applicant")}
                  >
                    Block applicant
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardContent>
        </Card>

        <Card size="sm">
          <CardContent className="flex flex-col gap-2">
            <SubHeading className="type-label">Contact details</SubHeading>
            <p className="rounded-lg bg-muted p-3 type-body-sm break-words whitespace-pre-line">
              {worker.contact}
            </p>
          </CardContent>
        </Card>

        <Card size="sm">
          <CardContent>
            <dl className="flex flex-col gap-4">
              {worker.details.map((d) => (
                <div key={d.label} className="flex gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <d.icon className="size-4" />
                  </span>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <dt className="type-caption font-semibold tracking-wider text-muted-foreground uppercase">
                      {d.label}
                    </dt>
                    <dd
                      className={
                        d.label === "Experience" && !expanded
                          ? "line-clamp-3 type-body-sm"
                          : "type-body-sm"
                      }
                    >
                      {d.value}
                    </dd>
                    {d.label === "Experience" && (
                      <Button
                        variant="link"
                        size="xs"
                        className="w-fit"
                        aria-expanded={expanded}
                        onClick={() => setExpanded((e) => !e)}
                      >
                        {expanded ? "Show less" : "Read more"}
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-3 border-t bg-secondary p-4">
        {primaryHire && showHire && (
          hireLocked ? (
            <Button variant="highlight" className="w-full" onClick={onHireLocked}>
              <LockIcon data-icon="inline-start" />
              {hireLockedLabel}
            </Button>
          ) : hireDisabledReason ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <span tabIndex={0} className="flex rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring/20">
                  <Button className="w-full" disabled>
                    <UserCheckIcon data-icon="inline-start" />
                    {hireLabel}
                  </Button>
                </span>
              </TooltipTrigger>
              <TooltipContent>{hireDisabledReason}</TooltipContent>
            </Tooltip>
          ) : (
            <Button className="w-full" onClick={onHireClick ?? onHire}>
              <UserCheckIcon data-icon="inline-start" />
              {hireLabel}
            </Button>
          )
        )}
        <Button variant="outline" className="w-full" onClick={onViewProfile}>
          <EyeIcon data-icon="inline-start" />
          View full profile
        </Button>
        <Button
          variant={primaryHire ? "outline" : "highlight"}
          className="w-full"
          onClick={() => onPlaceholderAction?.("Background data check")}
        >
          <ShieldCheckIcon data-icon="inline-start" />
          Background data check
        </Button>
      </div>
    </aside>
  )
}

/* -------------------------------------------------------------------------- */
/* Screen                                                                     */
/* -------------------------------------------------------------------------- */

export function EmployerMessageScreen({
  applicant: worker = defaultApplicant,
  showSiteHeader = true,
  headingLevel = 3,
  composer,
  onHire,
  onViewProfile,
  onPlaceholderAction,
  nameHidden = false,
  hireLocked = false,
  onHireLocked,
  hireNeedsMessage = false,
  showPager = true,
  initialPinned = true,
  panelBreakpoint = "3xl",
  messages,
  onSend,
  renderMessage,
  youInitials = "JD",
  hireLabel,
  hireLockedLabel,
  onHireClick,
  hireDisabledReason,
  subjectBadges,
  inboxCounts = { inbox: 4, "job-posts": 3 },
  pager,
  firstUnreadId,
  frameClassName,
  panelInSheet = false,
  primaryHire = false,
  headerAction,
  pinned: pinnedProp,
  onPinnedChange,
  labels: labelsProp,
  onLabelsChange,
  archived,
  onArchivedChange,
  followNewMessages = false,
  compactSubject = false,
}: {
  applicant?: Applicant
  /** Drop the top navigation when the host app already shows one. */
  showSiteHeader?: boolean
  /** Level of the subject and applicant headings (3 inside the docs, 2 under a page title). */
  headingLevel?: HeadingLevel
  /** Replaces the reply box, e.g. with a locked state for free accounts. */
  composer?: React.ReactNode
  /** Called after the hire is confirmed in the dialog. */
  onHire?: () => void
  /** "View full profile" in the applicant panel. */
  onViewProfile?: () => void
  /** Controls with no behaviour in the docs (paging, report, background check). */
  onPlaceholderAction?: (label: string) => void
  /** Blur the worker's name (free accounts). */
  nameHidden?: boolean
  /** Hire needs an upgrade: the Hire action calls `onHireLocked` instead of opening the dialog. */
  hireLocked?: boolean
  onHireLocked?: () => void
  /** Hide Hire until the conversation has at least one message (a brand-new conversation). */
  hireNeedsMessage?: boolean
  /** The "3 of 7" conversation pager. */
  showPager?: boolean
  initialPinned?: boolean
  /** Container width from which the applicant panel sits beside the thread (stacked below it before). */
  panelBreakpoint?: PanelBreakpoint
  /** Controlled thread: show these instead of the applicant's own thread. Pair with `onSend`. */
  messages?: ThreadMessage[]
  /** Called with the text instead of appending it locally (no built-in toast). */
  onSend?: (body: string) => void
  /** Custom body for a message (e.g. an offer card); return undefined to use the default. */
  renderMessage?: (m: ThreadMessage) => React.ReactNode | undefined
  /** Initials on your own messages. */
  youInitials?: string
  /** Label of the Hire action, e.g. "Make an offer". */
  hireLabel?: string
  /** Label of the locked Hire action (default "Upgrade to hire"), e.g. "Upgrade to message" after a hire. */
  hireLockedLabel?: string
  /** Replaces the hire confirmation dialog, e.g. to open an offer form. */
  onHireClick?: () => void
  /** Disables the Hire action and explains why in a tooltip. */
  hireDisabledReason?: string
  /** Extra badges in the subject row, e.g. "Hired". */
  subjectBadges?: React.ReactNode
  /** Unread counts in the inbox sidebar (match the app's inbox). */
  inboxCounts?: Partial<Record<Folder, number>>
  /** Where this conversation sits in the inbox list (default "3 of 7"). */
  pager?: { position: number; total: number }
  /** Open the thread at this message (the first unread), with a "New" divider above it. */
  firstUnreadId?: string
  /** Height of the frame, e.g. to fill the viewport (default: 880px once the panel sits beside the thread). */
  frameClassName?: string
  /** Below the panel breakpoint, open the applicant panel in a Sheet instead of stacking it under the thread. */
  panelInSheet?: boolean
  /** Hire is the panel's full-width solid button; Background data check goes outline. */
  primaryHire?: boolean
  /** Extra control in the top bar, e.g. the hire action on narrow screens. */
  headerAction?: React.ReactNode
  /** Controlled pin (e.g. shared with the inbox row); defaults to `initialPinned`, kept locally. */
  pinned?: boolean
  onPinnedChange?: (pinned: boolean) => void
  /** Controlled labels (e.g. shared with the inbox row); defaults to the applicant's, kept locally. */
  labels?: string[]
  onLabelsChange?: (labels: string[]) => void
  /** Controlled archive: Archive toggles it instead of only showing a toast. */
  archived?: boolean
  onArchivedChange?: (archived: boolean) => void
  /**
   * When the thread grows after it opened (you sent something), bring the newest
   * item to the end of the view instead of scrolling it to the top.
   */
  followNewMessages?: boolean
  /** Below sm, tighten the subject row (the subject on its own line, status and labels wrapping under it, ID proof in the panel) and the composer's padding, to leave room for messages. */
  compactSubject?: boolean
} = {}) {
  const [localThread, setThread] = React.useState(worker.thread)
  const thread = messages ?? localThread
  const [localLabels, setLocalLabels] = React.useState<string[]>(worker.labels ?? [])
  const labels = labelsProp ?? localLabels
  const first = worker.name.split(" ")[0]
  const SubjectHeading = headingTag(headingLevel)
  const [localPinned, setLocalPinned] = React.useState(initialPinned)
  const pinned = pinnedProp ?? localPinned
  const setPinned = (p: boolean) => {
    setLocalPinned(p)
    onPinnedChange?.(p)
  }
  const layout = panelLayout[panelBreakpoint]
  const [ratingFilter, setRatingFilter] = React.useState(0)
  const [sheetOpen, setSheetOpen] = React.useState(false)
  // The thread opens where it was given (first unread); later changes don't move it.
  const [openAt] = React.useState(firstUnreadId)

  const toggleLabel = (l: string) => {
    const next = labels.includes(l) ? labels.filter((x) => x !== l) : [...labels, l]
    setLocalLabels(next)
    onLabelsChange?.(next)
  }

  return (
    <div className="@container/msg overflow-hidden rounded-xl border bg-background">
      {showSiteHeader && (
        <SiteHeader audience="employer" active="Messages" messagesCount={4} href="#employer-message" />
      )}

      <SidebarProvider className={`min-h-0 ${frameClassName ?? layout.frame}`}>
        <InboxSidebar
          collapsible="none"
          folder="inbox"
          onFolderChange={() => {}}
          counts={inboxCounts}
          className="hidden border-r @5xl/msg:flex"
          extra={
            <SidebarGroup>
              <SidebarGroupLabel id="rating-filter-label">Filter by rating</SidebarGroupLabel>
              <SidebarGroupContent className="px-2">
                <Rating
                  size="sm"
                  value={ratingFilter}
                  onValueChange={setRatingFilter}
                  label="Show applicants rated at least"
                />
              </SidebarGroupContent>
            </SidebarGroup>
          }
        />

        <div className={`flex min-w-0 flex-1 flex-col ${layout.row}`}>
          {/* Conversation */}
          <section
            aria-label="Conversation"
            className="flex min-h-0 min-w-0 flex-1 flex-col"
          >
            <div className="flex items-center gap-3 border-b px-3 py-2 md:px-6">
              <Button variant="ghost" size="icon-sm" aria-label="Back to inbox" asChild>
                <a href="#employer-inbox">
                  <ArrowLeftIcon />
                </a>
              </Button>
              {panelInSheet && (
                <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="xs" className={layout.narrow} aria-label="Applicant details">
                      <UserIcon data-icon="inline-start" />
                      {/* Short on phones so the top bar fits the hire action too. */}
                      <span className="@md/msg:hidden">Details</span>
                      <span className="hidden @md/msg:inline">Applicant details</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent
                    side="right"
                    className="gap-0 p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-sm"
                    // With the name hidden, the first focusable is its info icon, whose tooltip would
                    // cover the name on open. Start on the title instead.
                    onOpenAutoFocus={
                      nameHidden
                        ? (e) => {
                            e.preventDefault()
                            ;(e.currentTarget as HTMLElement).querySelector<HTMLElement>("[data-slot=sheet-title]")?.focus()
                          }
                        : undefined
                    }
                  >
                    <SheetHeader className="border-b">
                      <SheetTitle tabIndex={-1} className="outline-none">Applicant details</SheetTitle>
                      <SheetDescription className="sr-only">Profile, rating, labels and contact details</SheetDescription>
                    </SheetHeader>
                    <ApplicantPanel
                      worker={worker}
                      headingLevel={headingLevel}
                      onHire={onHire}
                      onViewProfile={onViewProfile}
                      onPlaceholderAction={onPlaceholderAction}
                      nameHidden={nameHidden}
                      hireLocked={hireLocked}
                      onHireLocked={onHireLocked}
                      // The hire action sits in the top bar on narrow screens.
                      showHire={!headerAction && (!hireNeedsMessage || thread.length > 0)}
                      hireLabel={hireLabel}
                      hireLockedLabel={hireLockedLabel}
                      onHireClick={onHireClick}
                      hireDisabledReason={hireDisabledReason}
                      layout={panelBreakpoint}
                      primaryHire={primaryHire}
                      className="flex min-h-0 flex-1 flex-col bg-secondary"
                      labels={labels}
                      onToggleLabel={toggleLabel}
                      pinned={pinned}
                      onPinnedChange={setPinned}
                      archived={archived}
                      onArchivedChange={onArchivedChange}
                    />
                  </SheetContent>
                </Sheet>
              )}
              {headerAction && <div className="ml-auto flex">{headerAction}</div>}
              {showPager && (
              <>
              <span className={`${headerAction ? "" : "ml-auto "}${panelInSheet ? "hidden @lg/msg:inline " : ""}type-body-sm whitespace-nowrap text-muted-foreground`}>
                {pager ? `${pager.position} of ${pager.total}` : "3 of 7"}
              </span>
              <div className={panelInSheet ? "hidden @lg/msg:flex" : "flex"}>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Previous conversation"
                  onClick={() => onPlaceholderAction?.("Previous conversation")}
                >
                  <ChevronLeftIcon />
                </Button>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Next conversation"
                  onClick={() => onPlaceholderAction?.("Next conversation")}
                >
                  <ChevronRightIcon />
                </Button>
              </div>
              </>
              )}
            </div>

            <div
              data-surface="tinted"
              className={`flex flex-wrap items-center gap-x-3 gap-y-2 border-b bg-secondary px-4 py-4 md:px-6 ${compactSubject ? "max-sm:gap-x-2 max-sm:gap-y-1 max-sm:py-2" : ""}`}
            >
              <SubjectHeading className={compactSubject ? "type-h4 max-sm:w-full max-sm:truncate max-sm:type-h6" : "type-h4"}>
                {worker.subject}
              </SubjectHeading>
              {/* Compact phones: the ID Proof score is in the applicant panel; status and labels wrap under the subject. */}
              <span className={compactSubject ? "contents max-sm:hidden" : "contents"}>
                <IdProofBadge score={worker.idProof} />
              </span>
              {subjectBadges}
              {labels.map((l) => (
                <Badge key={l} variant="neutral" className="pr-1">
                  {l}
                  <button
                    type="button"
                    aria-label={`Remove label ${l}`}
                    onClick={() => toggleLabel(l)}
                    className="inline-flex size-4 items-center justify-center rounded-full hover:bg-border"
                  >
                    <XIcon />
                  </button>
                </Badge>
              ))}
              {worker.job && (
                <span className={compactSubject ? "type-body-sm text-muted-foreground max-sm:hidden" : "type-body-sm text-muted-foreground"}>
                  <span className="sr-only">Job post: </span>
                  {worker.job}
                </span>
              )}
              {worker.applyPoints ? (
                <div className={compactSubject ? "ml-auto max-sm:hidden" : "ml-auto"}>
                  <ApplyPointsBadge points={worker.applyPoints} />
                </div>
              ) : null}
            </div>

            <MessageScrollerProvider defaultScrollPosition={openAt ? "last-anchor" : "end"}>
              <MessageScroller className={frameClassName ? "min-h-40 flex-1" : "min-h-80 flex-1"}>
                <MessageScrollerViewport>
                  <MessageScrollerContent className="gap-8 px-4 py-6 md:px-6">
                    {thread.length === 0 && (
                      <p className="py-10 text-center type-body-sm text-muted-foreground">
                        No messages yet. Introduce yourself and the role to start the conversation.
                      </p>
                    )}
                    {thread.map((m) => {
                      const you = m.from === "you"
                      const custom = renderMessage?.(m)
                      const isNew = m.id === openAt
                      const divider = isNew ? <NewDivider /> : null
                      if (m.kind === "event" && custom === undefined) {
                        return (
                          <MessageScrollerItem key={m.id} messageId={m.id} scrollAnchor={(you && !followNewMessages) || isNew} className={isNew ? "flex flex-col gap-8" : undefined}>
                            {divider}
                            <p className="flex items-center gap-3 type-caption text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
                              <span className="text-center">
                                {m.body} · {m.time}
                              </span>
                            </p>
                          </MessageScrollerItem>
                        )
                      }
                      if (m.kind === "event") {
                        return (
                          <MessageScrollerItem key={m.id} messageId={m.id} scrollAnchor={(you && !followNewMessages) || isNew} className={isNew ? "flex flex-col gap-8" : undefined}>
                            {divider}
                            {custom}
                          </MessageScrollerItem>
                        )
                      }
                      return (
                        <MessageScrollerItem key={m.id} messageId={m.id} scrollAnchor={(you && !followNewMessages) || isNew} className={isNew ? "flex flex-col gap-8" : undefined}>
                          {divider}
                          <Message className="gap-3">
                            <MessageAvatar className="self-start">
                              <Avatar className="size-10">
                                <AvatarFallback
                                  className={
                                    you
                                      ? "bg-primary type-label font-semibold text-primary-foreground"
                                      : "bg-blue-100 type-label font-semibold text-primary"
                                  }
                                >
                                  {you ? youInitials : nameHidden ? <UserIcon aria-hidden="true" className="size-5" /> : worker.initials}
                                </AvatarFallback>
                              </Avatar>
                            </MessageAvatar>
                            <MessageContent className="gap-3">
                              <MessageHeader className="justify-between gap-3 px-0">
                                <span className="type-body font-semibold text-foreground">
                                  {you ? "You" : <WorkerName name={worker.name} hidden={nameHidden} />}
                                </span>
                                <span className="type-caption font-normal whitespace-nowrap">
                                  {m.time}
                                </span>
                              </MessageHeader>
                              {custom ?? (
                                <div className="max-w-prose type-body whitespace-pre-line text-foreground">
                                  {m.body}
                                </div>
                              )}
                            </MessageContent>
                          </Message>
                        </MessageScrollerItem>
                      )
                    })}
                  </MessageScrollerContent>
                </MessageScrollerViewport>
                {followNewMessages && <FollowNewMessages count={thread.length} lastId={thread[thread.length - 1]?.id} />}
                {/* Stacked layout: keep the button in the corner, clear of the text column. */}
                <MessageScrollerButton
                  className={panelBreakpoint === "3xl" ? undefined : "inset-s-auto end-4 translate-x-0 rtl:translate-x-0"}
                />
              </MessageScroller>
            </MessageScrollerProvider>

            <div className={`border-t px-4 py-4 md:px-6 ${compactSubject ? "max-sm:py-2" : ""}`}>
              {composer ?? (
                <MessageComposer
                  placeholder={`${thread.length ? "Reply to" : "Write to"} ${first}…`}
                  onSend={(text) => {
                    if (onSend) {
                      onSend(text)
                      return
                    }
                    setThread((t) => [
                      ...t,
                      { id: `t${t.length + 1}`, from: "you", body: text, time: "Just now" },
                    ])
                    toast.success(`Message sent to ${first}`)
                  }}
                />
              )}
            </div>
          </section>

          <ApplicantPanel
            worker={worker}
            headingLevel={headingLevel}
            primaryHire={primaryHire}
            className={panelInSheet ? `hidden min-h-0 flex-col border-t bg-secondary ${layout.wide} ${layout.aside}` : undefined}
            onHire={onHire}
            onViewProfile={onViewProfile}
            onPlaceholderAction={onPlaceholderAction}
            nameHidden={nameHidden}
            hireLocked={hireLocked}
            onHireLocked={onHireLocked}
            showHire={!hireNeedsMessage || thread.length > 0}
            hireLabel={hireLabel}
            hireLockedLabel={hireLockedLabel}
            onHireClick={onHireClick}
            hireDisabledReason={hireDisabledReason}
            layout={panelBreakpoint}
            labels={labels}
            onToggleLabel={toggleLabel}
            pinned={pinned}
            onPinnedChange={setPinned}
            archived={archived}
            onArchivedChange={onArchivedChange}
          />
        </div>
      </SidebarProvider>
    </div>
  )
}
