"use client"

import * as React from "react"
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BriefcaseIcon,
  CalendarIcon,
  CircleCheckIcon,
  CircleDollarSignIcon,
  CircleXIcon,
  ClockIcon,
  EyeIcon,
  GraduationCapIcon,
  LockIcon,
  MapPinIcon,
  MessageSquareIcon,
  SearchIcon,
  SendIcon,
  StarIcon,
  WalletIcon,
} from "lucide-react"
import { toast } from "sonner"
import { cn } from "cn"

import {
  EmployerInboxScreen,
  type InboxMessage,
} from "@/components/docs/screens/employer-inbox"
import {
  EmployerMessageScreen,
  type Applicant,
  type ThreadMessage,
} from "@/components/docs/screens/employer-message"
import {
  WorkerProfileMatch,
  WorkerProfileSidebar,
  WorkerProfileTabs,
} from "@/components/docs/screens/worker-profile"
import { WorkerSearchSidebar } from "@/components/docs/screens/worker-search"
import { defaultOffer, maria, onlyMariaNote } from "@/components/prototype/data"
import {
  ClosedOffer,
  closedOfferStatus,
  compactComposer,
  eventText,
  firstUnreadId,
  HiringBadge,
  hiringStatus,
  isLiveOffer,
  notInPrototype,
  OfferCard,
  offerGutter,
  scrollThreadTo,
  shortDate,
  ThreadEvent,
  useLatest,
  workerLabel,
} from "@/components/prototype/offer"
import { EmployerShell } from "@/components/prototype/shells"
import {
  useProto,
  type InboxLabel,
  type Offer,
  type Proto,
} from "@/components/prototype/store"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DetailItem, DetailList } from "@/components/ui/detail-list"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { inboxRows } from "@/components/prototype/inbox"
import { Illustration } from "@/components/ui/illustration"
import { Input } from "@/components/ui/input"
import { MessageComposer } from "@/components/ui/message-composer"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"

/* -------------------------------------------------------------------------- */
/* Shared                                                                     */
/* -------------------------------------------------------------------------- */

/** Maria's cover letter, greeting the signed-in employer by first name. Free accounts don't see her sign-off name. */
export function mariaLetter(job: string, employer: string, hideName = false) {
  const letter = maria.coverLetter(job).replace(/^Hi John,/, `Hi ${employer.split(" ")[0]},`)
  return hideName ? hideSignOff(letter) : letter
}

/** Drop Maria's name from the end of a message (free accounts never see it). */
function hideSignOff(body: string) {
  return body.replace(new RegExp(`\\n${maria.first}$`), "")
}

/* -------------------------------------------------------------------------- */
/* Hiring status (shared with Applications and the inbox)                     */
/* -------------------------------------------------------------------------- */

/** Open Maria's side of the conversation (the jobseeker app). */
function seeMariasSide(p: Proto) {
  p.navigate("worker-thread", { state: "brightlane" })
}

const reportReviewed = "Our safety team reviews every report within 24 hours."

/**
 * Toasts for controls that exist in the reused screens but lead nowhere here.
 * `latest` is read when the control is used, so upgrade toasts act on the current page.
 */
function usePlaceholderAction() {
  const latest = useLatest(useProto())
  return React.useCallback(
    (label: string) => {
      const p = latest.current
      const known: Record<string, () => void> = {
        "Refine search results": () =>
          toast.success("Filters applied", {
            description: "1,284 workers match your search.",
          }),
        // Free accounts never see who applied, not even in a file name.
        "Download resume": () =>
          p.plan === "free"
            ? toast("Upgrade to download resumes", {
                description: "Pro and Premium show workers’ names, resumes and contact details.",
                action: { label: "See plans", onClick: () => latest.current.startUpgrade("contact") },
              })
            : toast.success(`Downloading ${maria.name.replace(" ", "_")}_Resume.pdf`),
        "Copy profile link": () => toast.success("Profile link copied"),
        "Background data check": () =>
          toast.success("Background data check requested"),
        "Report profile": () =>
          toast("Thanks for the report", { description: reportReviewed }),
        "Report applicant": () =>
          toast("Thanks for the report", { description: reportReviewed }),
      }
      if (known[label]) known[label]()
      else toast("Not part of this prototype", { description: label })
    },
    [latest]
  )
}

/* -------------------------------------------------------------------------- */
/* Find talent                                                                */
/* -------------------------------------------------------------------------- */

export function WorkerSearchPage() {
  const p = useProto()
  const placeholderAction = usePlaceholderAction()
  return (
    <EmployerShell active="Find talent">
      <h1 className="sr-only">Find talent</h1>
      <WorkerSearchSidebar
        // Maria (w1, the first card) is the only profile built.
        onOpenProfile={(id) =>
          id === "w1" ? p.proceed("worker-profile") : toast(onlyMariaNote)
        }
        onPlaceholderAction={placeholderAction}
      />
    </EmployerShell>
  )
}

/* -------------------------------------------------------------------------- */
/* Worker profile                                                             */
/* -------------------------------------------------------------------------- */

export function WorkerProfilePage() {
  const p = useProto()
  const fromSearch = p.flow.id === "find-talent"
  const upgraded = p.plan !== "free"
  const placeholderAction = usePlaceholderAction()

  const actions = {
    upgraded,
    // In find-talent the plan picker is the flow's next step; elsewhere upgrade and come back.
    onUpgrade: () =>
      fromSearch ? p.proceed() : p.startUpgrade("contact"),
    // In find-talent the next step is the plan picker, so jump straight to the thread.
    onMessage: () =>
      fromSearch ? p.navigate("message-thread") : p.proceed("message-thread"),
    onPlaceholderAction: placeholderAction,
    // Maria's pin is one state with her Applications row, inbox row and thread.
    pinned: !!p.inboxMeta.maria?.pinned,
    onPinnedChange: (pinned: boolean) => p.chat.setInboxMeta("maria", { pinned }),
  }
  const variation = p.variation()
  const Layout = variation === "b" ? WorkerProfileTabs : WorkerProfileSidebar
  const currentJob = React.useMemo(
    () => ({ title: p.job.title, skill: p.job.skill, salary: p.job.salary }),
    [p.job.title, p.job.skill, p.job.salary]
  )

  return (
    <EmployerShell
      active={fromSearch ? "Find talent" : "Job posts"}
      className="gap-6"
    >
      <h1 className="sr-only">Worker profile</h1>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <Button
          variant="ghost"
          size="sm"
          className="-ml-3"
          onClick={() =>
            p.navigate(fromSearch ? "worker-search" : "applications")
          }
        >
          <ArrowLeftIcon data-icon="inline-start" />
          {fromSearch ? "Back to search" : "Back to applications"}
        </Button>
        <p className="type-body-sm text-muted-foreground">
          {fromSearch ? (
            "1 of 1,284 matches"
          ) : (
            <>
              Applied to{" "}
              <span className="font-medium text-foreground">{p.job.title}</span>
            </>
          )}
        </p>
      </div>
      {variation === "c" ? (
        <WorkerProfileMatch
          {...actions}
          currentJob={fromSearch ? undefined : currentJob}
        />
      ) : (
        <Layout {...actions} />
      )}
    </EmployerShell>
  )
}

/* -------------------------------------------------------------------------- */
/* Inbox                                                                      */
/* -------------------------------------------------------------------------- */

/** John's other job posts (as on his dashboard). Maria and the Applications list are on `p.job`. */
const otherJobs = {
  support: "Customer Support Representative",
  books: "Bookkeeper (Xero)",
} as const

const byAgo = (rows: { id: string; ago: number }[]) => {
  const ago = new Map(rows.map((r) => [r.id, r.ago]))
  return (a: InboxMessage, b: InboxMessage) => (ago.get(a.id) ?? 0) - (ago.get(b.id) ?? 0)
}

/** A new employer's inbox: nothing has come in yet. */
function InboxEmpty() {
  const p = useProto()
  return (
    <Card>
      <Empty className="py-10">
        <EmptyHeader>
          <EmptyMedia>
            <Illustration src="/assets/illustrations/empty-mailbox.svg" size="md" />
          </EmptyMedia>
          <EmptyTitle>
            <h2>No messages yet</h2>
          </EmptyTitle>
          <EmptyDescription>
            {p.plan === "free"
              ? "When workers apply to your job post, their applications land here. On the Free plan you can read them; upgrade to reply."
              : "When workers apply to your job post, their applications land here, along with your conversations with workers you contact."}
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline" onClick={() => p.navigate("employer-dashboard")}>
            Back to dashboard
          </Button>
        </EmptyContent>
      </Empty>
    </Card>
  )
}

export function EmployerInboxPage() {
  const p = useProto()
  const rows = inboxRows(p)
  // Read state, previews, times, pins, labels and archive all come from the store (shared with the
  // thread and the dashboards); the screen keeps only folders, filters and selection.
  const liveRows = Object.fromEntries(rows.map(({ ago: _ago, ...r }) => [r.id, r]))

  const open = (id: string) => {
    if (id === "maria") {
      if (p.flow.steps[p.stepIndex + 1]?.page === "message-thread") p.proceed()
      else p.navigate("message-thread")
      return
    }
    p.chat.setOtherUnread("employer", id, false)
    toast(onlyMariaNote)
  }

  return (
    <EmployerShell active="Inbox" className="gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="type-h2">Inbox</h1>
        <p className="type-body text-muted-foreground">
          {p.employerFresh ? "Applications and messages from workers." : "Applications and messages from workers, newest first."}
        </p>
      </div>
      {p.employerFresh ? (
        <InboxEmpty />
      ) : (
        <EmployerInboxScreen
          // Rows are read once; remount when Maria's row or the plan's rows change.
          key={`${p.threadVisible}-${p.plan}`}
          showSiteHeader={false}
          headingLevel={2}
          initialMessages={rows.map(({ ago: _ago, ...r }) => r)}
          liveRows={liveRows}
          sort={byAgo(rows)}
          jobOptions={{ smm: p.job.title, ...otherJobs }}
          namesHidden={p.plan === "free"}
          readOnlyIds={["maria"]}
          onMetaChange={(id, patch) => p.chat.setInboxMeta(id, patch)}
          // Free accounts never see names, except a worker they already hired.
          namesShownIds={p.hired ? ["maria"] : []}
          onReadChange={(ids, unread) =>
            ids.forEach((id) => {
              if (id === "maria") {
                if (!unread) p.chat.markRead("employer")
              } else p.chat.setOtherUnread("employer", id, unread)
            })
          }
          onOpenConversation={open}
        />
      )}
    </EmployerShell>
  )
}

/* -------------------------------------------------------------------------- */
/* Conversation                                                               */
/* -------------------------------------------------------------------------- */

function mariaApplicant(job: string, upgraded: boolean): Applicant {
  return {
    name: maria.name,
    initials: maria.initials,
    title: maria.title,
    idProof: maria.idProof,
    applyPoints: maria.applyPoints,
    contact: upgraded
      ? "Email: maria.santos@example.com\nSkype: maria.santos.design\nWhatsApp: +63 917 000 0000"
      : "Upgrade to see this worker’s email, Skype and WhatsApp.",
    details: [
      {
        icon: CircleDollarSignIcon,
        label: "Looking for",
        value: `Full-time work (8 hours/day) at $6.25/hr (${maria.expectedPay})`,
      },
      { icon: CalendarIcon, label: "Last active", value: "Yesterday" },
      {
        icon: GraduationCapIcon,
        label: "Education",
        value: "Bachelor’s degree, BS Information Technology",
      },
      {
        icon: BriefcaseIcon,
        label: "Experience",
        value:
          "6 years as a freelance designer and virtual assistant for US small businesses: brand identities, social media graphics and website mockups in Figma and Canva, plus inbox, calendar and customer support work. Works US hours and documents everything.",
      },
    ],
    subject: "Ready to start this week",
    job,
    // Unlabelled and unpinned, like her inbox row.
    labels: [],
    // The thread itself comes from the shared conversation (`messages`).
    thread: [],
  }
}

/**
 * Free accounts can read but not reply: disabled composer + upgrade prompt.
 * After a hire (`hiredName`) it says so; her contact details still need an upgrade.
 * The green upgrade button is the header's (or the panel's), so this one is a link.
 */
function LockedComposer({ onUpgrade, hiredName }: { onUpgrade: () => void; hiredName?: string }) {
  return (
    <div className="flex flex-col gap-3">
      <Alert variant="info">
        <LockIcon />
        <AlertTitle>{hiredName ? `You hired ${hiredName}` : "Upgrade to message this worker"}</AlertTitle>
        {/* On phones the title and the link say enough; the room goes to the messages. */}
        <AlertDescription className="max-sm:sr-only">
          {hiredName
            ? `Upgrade to message ${hiredName} here and to see her contact details.`
            : "Free accounts can read applications. Pro and Premium unlock replies and contact details."}
        </AlertDescription>
        <AlertAction>
          <Button size="xs" variant="link" className="px-0" onClick={onUpgrade}>
            See plans
          </Button>
        </AlertAction>
      </Alert>
      {/* A disabled fieldset disables every control inside the composer. */}
      <fieldset disabled aria-label="Reply (locked)" className="min-w-0 max-md:hidden">
        <MessageComposer
          className={compactComposer}
          onSend={() => {}}
          placeholder="Upgrade to reply…"
        />
      </fieldset>
    </div>
  )
}

const LIVE_OFFER_ID = "live-offer"

/** Bring the live offer card into view (after "Offer sent · View"), scrolling only the thread. */
function scrollToOffer() {
  scrollThreadTo(document.getElementById(LIVE_OFFER_ID))
}

/* Offer form ---------------------------------------------------------------- */

const hoursOptions = [
  "Full-time · 40 hrs/week",
  "Part-time · 20 hrs/week",
  "Gig / project",
]

type OfferDraft = Omit<Offer, "status" | "no">

/** The form inside the offer dialog; mounts fresh (prefilled) each time the dialog opens. */
function OfferForm({
  initial,
  asked,
  onSubmit,
  onCancel,
}: {
  initial: OfferDraft
  /** What the worker asked for, e.g. "Maria asked for $1,100/mo". */
  asked: string
  onSubmit: (offer: OfferDraft) => void
  onCancel: () => void
}) {
  const [draft, setDraft] = React.useState(initial)
  const [tried, setTried] = React.useState(false)
  const set = (patch: Partial<OfferDraft>) => setDraft((d) => ({ ...d, ...patch }))
  const errors = {
    title: !draft.title.trim() && "Enter the role you’re offering.",
    pay: !draft.pay.trim() && "Enter the pay, e.g. $600/mo or $5/hr.",
    hours: !draft.hours && "Choose the hours.",
    start: !draft.start.trim() && "Enter a start date.",
  }
  const invalid = Object.values(errors).some(Boolean)
  const show = (k: keyof typeof errors) => (tried && errors[k]) || undefined

  return (
    <form
      noValidate
      className="flex flex-col gap-6"
      onSubmit={(e) => {
        e.preventDefault()
        setTried(true)
        if (invalid) return
        onSubmit({
          title: draft.title.trim(),
          pay: draft.pay.trim(),
          hours: draft.hours,
          start: draft.start.trim(),
          note: draft.note.trim(),
        })
      }}
    >
      <FieldGroup>
        <Field data-invalid={!!show("title") || undefined}>
          <FieldLabel htmlFor="offer-title" required>
            Role
          </FieldLabel>
          <Input
            id="offer-title"
            required
            value={draft.title}
            aria-invalid={!!show("title") || undefined}
            onChange={(e) => set({ title: e.target.value })}
          />
          <FieldError>{show("title")}</FieldError>
        </Field>
        <div className="grid items-start gap-6 sm:grid-cols-2">
          <Field data-invalid={!!show("pay") || undefined}>
            <FieldLabel htmlFor="offer-pay" required>
              Pay
            </FieldLabel>
            <Input
              id="offer-pay"
              required
              value={draft.pay}
              placeholder="e.g. $600/mo"
              aria-invalid={!!show("pay") || undefined}
              aria-describedby="offer-pay-asked offer-pay-help"
              onChange={(e) => set({ pay: e.target.value })}
            />
            <FieldDescription id="offer-pay-asked" className="font-medium text-foreground">
              {asked}
            </FieldDescription>
            <FieldDescription id="offer-pay-help">
              You pay {maria.first} directly — OnlineJobs.ph takes no cut.
            </FieldDescription>
            <FieldError>{show("pay")}</FieldError>
          </Field>
          <Field data-invalid={!!show("hours") || undefined}>
            <FieldLabel htmlFor="offer-hours" required>
              Hours
            </FieldLabel>
            <Select value={draft.hours} onValueChange={(hours) => set({ hours })}>
              <SelectTrigger id="offer-hours" aria-invalid={!!show("hours") || undefined}>
                <SelectValue placeholder="Choose hours" />
              </SelectTrigger>
              <SelectContent position="popper">
                <SelectGroup>
                  {hoursOptions.map((h) => (
                    <SelectItem key={h} value={h}>
                      {h}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <FieldError>{show("hours")}</FieldError>
          </Field>
        </div>
        <Field data-invalid={!!show("start") || undefined}>
          <FieldLabel htmlFor="offer-start" required>
            Start date
          </FieldLabel>
          <Input
            id="offer-start"
            required
            value={draft.start}
            placeholder="e.g. Oct 5, 2026"
            aria-invalid={!!show("start") || undefined}
            onChange={(e) => set({ start: e.target.value })}
          />
          <FieldError>{show("start")}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="offer-note" optional>
            Note to {maria.first}
          </FieldLabel>
          <Textarea
            id="offer-note"
            rows={3}
            value={draft.note}
            onChange={(e) => set({ note: e.target.value })}
          />
        </Field>
      </FieldGroup>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          <SendIcon data-icon="inline-start" />
          Send offer
        </Button>
      </DialogFooter>
    </form>
  )
}

function OfferDialog({
  open,
  onOpenChange,
  initial,
  asked,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  initial: OfferDraft
  asked: string
  onSubmit: (offer: OfferDraft) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-xl"
        // Start on the title: focusing Role would select its text and open the keyboard on a phone.
        onOpenAutoFocus={(e) => {
          e.preventDefault()
          ;(e.currentTarget as HTMLElement).querySelector<HTMLElement>("[data-slot=dialog-title]")?.focus()
        }}
      >
        <DialogHeader>
          <DialogTitle tabIndex={-1} className="outline-none">
            Make {maria.first} an offer
          </DialogTitle>
          <DialogDescription>
            She’ll see it in her messages and can accept or decline. Nothing is
            final until she accepts.
          </DialogDescription>
        </DialogHeader>
        <OfferForm
          initial={initial}
          asked={asked}
          onSubmit={onSubmit}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  )
}

/** What John can do with the live offer, by status. */
function EmployerOfferCard({
  offer,
  company,
  from,
  declineHasNote,
  plan,
  onWithdraw,
  onNextSteps,
  onNewOffer,
  onFindSimilar,
}: {
  offer: Offer
  company: string
  from: string
  /** Maria's decline note follows as her own message, so the card points to it instead of repeating it. */
  declineHasNote: boolean
  plan: Proto["plan"]
  onWithdraw: () => void
  onNextSteps: () => void
  onNewOffer: () => void
  onFindSimilar: () => void
}) {
  const who = workerLabel(plan)
  const Who = workerLabel(plan, true)
  const status: Record<Offer["status"], React.ReactNode> = {
    pending: `Waiting for ${who} to accept or decline.`,
    // The event line above says who did what; this line says what it means next.
    accepted: (
      <span className="flex items-center gap-2 font-medium text-success">
        <CircleCheckIcon aria-hidden="true" className="size-4 shrink-0" />
        {plan === "free" ? "They start" : "She starts"} {offer.start}.
      </span>
    ),
    declined: (
      <span className="flex items-center gap-2">
        <CircleXIcon aria-hidden="true" className="size-4 shrink-0 text-destructive" />
        This offer is closed.{declineHasNote ? " Her note is below." : ""}
      </span>
    ),
    withdrawn: `${Who} can no longer accept it.`,
  }
  const actions: Record<Offer["status"], React.ReactNode> = {
    pending: (
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="ghost" size="sm" className="-ml-2">
            Withdraw offer
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Withdraw this offer?</AlertDialogTitle>
            <AlertDialogDescription>
              {Who} won’t be able to accept it any more, and will see that you
              withdrew it. You can send a new offer afterwards.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep offer</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={onWithdraw}>
              Withdraw offer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    ),
    accepted: (
      <Button variant="outline" size="sm" onClick={onNextSteps}>
        Next steps
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
    ),
    declined: (
      <Button variant="ghost" size="sm" className="-ml-2" onClick={onFindSimilar}>
        <SearchIcon data-icon="inline-start" />
        Find similar talent
      </Button>
    ),
    withdrawn: (
      <Button variant="ghost" size="sm" className="-ml-2" onClick={onNewOffer}>
        Make a new offer
      </Button>
    ),
  }
  return (
    <OfferCard
      id={LIVE_OFFER_ID}
      side="employer"
      offer={offer}
      company={company}
      from={from}
      status={status[offer.status]}
      actions={actions[offer.status]}
    />
  )
}

export function MessageThreadPage() {
  const p = useProto()
  const latest = useLatest(p)
  const placeholderAction = usePlaceholderAction()
  const { conversation: c, chat } = p
  const upgraded = p.plan !== "free"
  // Free accounts never see a worker's name, except someone they hired.
  const nameShown = upgraded || p.hired
  // Plan for wording names (events, offer status): a hired worker is named on Free too.
  const namePlan = nameShown ? "pro" : "free"
  const employer = p.people.employer
  const first = maria.first
  const offer = c.offer
  const meta = p.inboxMeta.maria ?? {}
  const [offerOpen, setOfferOpen] = React.useState(false)
  // Open at the first message John hasn't read (captured before it's marked read).
  const [openAt] = React.useState(() => firstUnreadId(c.messages, "employer", c.unread.employer))

  const applicant = React.useMemo(
    () => mariaApplicant(p.job.title, upgraded),
    [p.job.title, upgraded]
  )

  // John has read everything once the thread is open, including what arrives while it is.
  const count = c.messages.length
  React.useEffect(() => {
    chat.markRead("employer")
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count])

  // John's point of view: his messages are "you". Maria applied to his job, so her application opens
  // the conversation however he got here (Applications, the inbox or Find talent), as on her side.
  const messages = React.useMemo<ThreadMessage[]>(
    () =>
      c.messages.map((m) => ({
          id: m.id,
          from: m.from === "employer" ? "you" : "worker",
          time: m.time,
          kind: m.kind,
          body:
            m.id === "application"
              ? mariaLetter(p.job.title, employer.name, !nameShown)
              : m.from === "worker" && !nameShown
                ? hideSignOff(m.body)
                : m.body,
        })),
    [c.messages, nameShown, p.job.title, employer.name]
  )
  const byId = React.useMemo(() => new Map(c.messages.map((m) => [m.id, m])), [c.messages])

  // A decline note is Maria's next message after the latest decline.
  const declineHasNote = React.useMemo(() => {
    const i = c.messages.findLastIndex((m) => m.event === "declined")
    const next = i >= 0 ? c.messages[i + 1] : undefined
    return next?.from === "worker" && (next.kind ?? "text") === "text"
  }, [c.messages])

  // Toast actions run later: read where we are when they're clicked.
  const toMaria = () => {
    const q = latest.current
    // In "Make an offer & hire" Maria's side is the next step; elsewhere jump to it.
    if (q.flow.steps[q.stepIndex + 1]?.page === "worker-thread") q.proceed()
    else seeMariasSide(q)
  }

  const renderMessage = (t: ThreadMessage) => {
    const m = byId.get(t.id)
    if (!m) return undefined
    if (m.kind === "event" && m.event) {
      return <ThreadEvent event={m.event} text={eventText(m.event, "employer", p.people, namePlan)} time={m.time} />
    }
    if (m.kind !== "offer") return undefined
    if (!offer || !isLiveOffer(m, offer)) {
      return <ClosedOffer title={m.body.replace(/^Job offer: /, "")} status={closedOfferStatus(c.messages, m)} />
    }
    return (
      <EmployerOfferCard
        offer={offer}
        company={employer.company}
        from={employer.name.split(" ")[0]}
        declineHasNote={declineHasNote}
        plan={namePlan}
        onWithdraw={() => {
          chat.withdrawOffer()
          toast("Offer withdrawn", { action: { label: "See Maria’s side", onClick: () => seeMariasSide(latest.current) } })
        }}
        onNextSteps={() => p.navigate("hire-confirmation")}
        onNewOffer={() => setOfferOpen(true)}
        onFindSimilar={() => p.navigate("worker-search")}
      />
    )
  }

  const pending = offer?.status === "pending"
  const status = hiringStatus(c)
  const hireLabel = pending ? "Offer sent · View" : p.hired ? "Hired · View offer" : "Make an offer"
  const onHire = pending || p.hired ? scrollToOffer : () => setOfferOpen(true)

  // The pager agrees with the inbox: Maria's place in the newest-first list.
  const rows = inboxRows(p).filter((r) => !r.archived)
  const position = rows.findIndex((r) => r.id === "maria") + 1
  const inboxCount = p.inboxUnread.employer

  // Free: upgrade to hire, or to message someone already hired.
  const lockedLabel = p.hired ? "Upgrade to message" : "Upgrade to hire"

  // On narrow screens the hire action moves from the panel to the top bar. "Make an offer" is
  // the hire action, solid like the panel's button; viewing a sent offer is a quiet link back to it.
  const headerAction = upgraded ? (
    <Button size="sm" variant={pending || p.hired ? "ghost" : "default"} className="@5xl/msg:hidden" onClick={onHire}>
      {p.hired ? (
        // Short on phones so the top bar fits.
        <>
          <span className="@md/msg:hidden">View offer</span>
          <span className="hidden @md/msg:inline">{hireLabel}</span>
        </>
      ) : (
        hireLabel
      )}
    </Button>
  ) : (
    <Button size="sm" variant="highlight" className="@5xl/msg:hidden" aria-label={lockedLabel} onClick={() => p.startUpgrade("contact")}>
      <LockIcon data-icon="inline-start" />
      <span className="@md/msg:hidden">Upgrade</span>
      <span className="hidden @md/msg:inline">{lockedLabel}</span>
    </Button>
  )

  return (
    <EmployerShell active="Inbox">
      <h1 className="sr-only">
        Conversation with {nameShown ? maria.name : "applicant"}
      </h1>
      <EmployerMessageScreen
        // Remount when the conversation's data changes so labels and pins reset.
        key={`${upgraded}-${nameShown}-${p.job.title}-${employer.name}`}
        applicant={applicant}
        messages={messages}
        renderMessage={renderMessage}
        firstUnreadId={openAt}
        youInitials={employer.name
          .split(" ")
          .map((w) => w[0])
          .slice(0, 2)
          .join("")}
        showSiteHeader={false}
        headingLevel={2}
        composer={
          upgraded ? (
            <MessageComposer
              className={compactComposer}
              placeholder={`${messages.length ? "Reply to" : "Write to"} ${first}…`}
              label={`Reply to ${first}`}
              onSend={(body) => {
                chat.send("employer", body)
                toast.success(`Sent to ${first}`, {
                  action: { label: "See Maria’s side", onClick: () => seeMariasSide(latest.current) },
                })
              }}
            />
          ) : (
            <LockedComposer
              onUpgrade={() => p.startUpgrade("contact")}
              hiredName={p.hired ? first : undefined}
            />
          )
        }
        nameHidden={!nameShown}
        hireLocked={!upgraded}
        onHireLocked={() => p.startUpgrade("contact")}
        hireLockedLabel={lockedLabel}
        hireLabel={hireLabel}
        onHireClick={onHire}
        primaryHire
        headerAction={headerAction}
        panelInSheet
        // Fill the viewport (minus the shell's padding and, on phones, its top bar) so the composer stays in
        // view, less the room kept for the prototype's step pill whenever it shows (`--proto-pill`, app.tsx).
        frameClassName={cn(
          "h-[calc(100svh-5.5rem-2px-var(--proto-pill,0px))] min-h-[28rem] md:h-[calc(100svh-4rem-2px-var(--proto-pill,0px))]",
          offerGutter
        )}
        inboxCounts={{ inbox: inboxCount, "job-posts": inboxCount }}
        pager={position > 0 ? { position, total: rows.length } : undefined}
        subjectBadges={
          (nameShown && (status === "hired" || status === "offer-sent")) || meta.archived ? (
            <>
              {meta.archived && <Badge variant="neutral">Archived</Badge>}
              {nameShown && (status === "hired" || status === "offer-sent") && <HiringBadge status={status} />}
            </>
          ) : undefined
        }
        // Nothing to hire on until there's a message (here, always her application).
        hireNeedsMessage
        // Hidden while archived: she isn't in the inbox list then.
        showPager={position > 0}
        // Pin, labels and archive are her inbox row's (shared through the store).
        pinned={!!meta.pinned}
        onPinnedChange={(pinned) => {
          chat.setInboxMeta("maria", { pinned })
          toast.success(pinned ? "Pinned to the top of your inbox" : "Unpinned")
        }}
        labels={meta.labels ?? []}
        onLabelsChange={(labels) => chat.setInboxMeta("maria", { labels: labels as InboxLabel[] })}
        archived={!!meta.archived}
        onArchivedChange={(archived) => {
          chat.setInboxMeta("maria", { archived })
          toast(archived ? "Conversation archived" : "Moved back to your inbox", {
            action: archived ? { label: "Undo", onClick: () => latest.current.chat.setInboxMeta("maria", { archived: false }) } : undefined,
          })
        }}
        followNewMessages
        compactSubject
        panelBreakpoint="5xl"
        onViewProfile={() => p.navigate("worker-profile")}
        onPlaceholderAction={(label) =>
          label === "Previous conversation" || label === "Next conversation"
            ? toast(onlyMariaNote)
            : placeholderAction(label)
        }
      />
      <OfferDialog
        open={offerOpen}
        onOpenChange={setOfferOpen}
        initial={defaultOffer(p.job.title, p.job.salary)}
        asked={`${workerLabel(namePlan, true)} asked for ${maria.expectedPay}`}
        onSubmit={(o) => {
          chat.sendOffer(o)
          setOfferOpen(false)
          toast.success(`Offer sent to ${first}`, {
            description: "She can accept or decline it from her messages.",
            action: { label: "See Maria’s side", onClick: toMaria },
          })
        }}
      />
    </EmployerShell>
  )
}

/* -------------------------------------------------------------------------- */
/* Hired                                                                      */
/* -------------------------------------------------------------------------- */

/** NextSteps — a numbered checklist of what to do after hiring, each with an optional action. */
function NextSteps({
  steps,
}: {
  steps: {
    icon: React.ComponentType<{ className?: string }>
    title: string
    body: React.ReactNode
    action?: React.ReactNode
  }[]
}) {
  return (
    <ol className="flex flex-col gap-6">
      {steps.map((s, i) => (
        <li key={s.title} className="flex gap-4">
          <span
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"
          >
            <s.icon className="size-5" />
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
            <div className="flex min-w-0 flex-col gap-1">
              <h3 className="type-h6">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="type-body-sm text-muted-foreground">{s.body}</p>
            </div>
            {s.action && <div className="shrink-0">{s.action}</div>}
          </div>
        </li>
      ))}
    </ol>
  )
}

function MariaSummary({ action }: { action?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar className="size-14">
        <AvatarFallback className="bg-blue-100 type-h5 text-primary">
          {maria.initials}
        </AvatarFallback>
      </Avatar>
      <div className="flex min-w-48 flex-1 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="type-h6">{maria.name}</span>
          <HiringBadge status="hired" />
        </div>
        <span className="type-body-sm text-muted-foreground">{maria.title}</span>
        <span className="inline-flex items-center gap-1.5 type-caption text-muted-foreground">
          <MapPinIcon aria-hidden="true" className="size-3.5" />
          {maria.location}
        </span>
      </div>
      {action}
    </div>
  )
}

/** After an accepted offer: what was agreed and what to do before she starts. */
function OfferAcceptedConfirmation({ offer }: { offer: Offer }) {
  const p = useProto()
  // Free can see who they hired but can't message her.
  const locked = p.plan === "free"
  return (
    <EmployerShell active="Hired workers" className="items-center md:py-12">
      <div className="flex w-full max-w-2xl flex-col gap-8">
        <section className="flex flex-col items-center gap-6 text-center">
          <Illustration src="/assets/illustrations/agreement.svg" size="md" />
          <div className="flex flex-col gap-2">
            <h1 className="type-h1 text-balance">{maria.first} accepted your offer</h1>
            <p className="type-body-lg text-balance text-muted-foreground">
              She’s joining {p.people.employer.company} as your{" "}
              <span className="font-medium text-foreground">{offer.title}</span>.
              Here’s what you agreed and what to sort out before {shortDate(offer.start)}.
            </p>
          </div>
        </section>

        <Card>
          <CardContent className="flex flex-col gap-6">
            <MariaSummary
              action={
                <Button variant="ghost" size="sm" onClick={() => p.navigate("worker-profile")}>
                  <EyeIcon data-icon="inline-start" />
                  Profile
                </Button>
              }
            />
            <Separator />
            <DetailList layout="grid">
              <DetailItem icon={BriefcaseIcon} label="Role">
                {offer.title}
              </DetailItem>
              <DetailItem icon={CircleDollarSignIcon} label="Pay">
                {offer.pay}
              </DetailItem>
              <DetailItem icon={ClockIcon} label="Hours">
                {offer.hours}
              </DetailItem>
              <DetailItem icon={CalendarIcon} label="Start date">
                {offer.start}
              </DetailItem>
            </DetailList>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              <h2>Next steps</h2>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <NextSteps
              steps={[
                {
                  icon: MessageSquareIcon,
                  title: "Agree on schedule and tools",
                  body: locked
                    ? "Settle her working hours, how much overlap you need with your time zone, and the apps she’ll use. Messaging her in your Inbox needs a paid plan."
                    : `Settle her working hours, how much overlap you need with your time zone, and the apps she’ll use — all in your Inbox, so it’s in writing.`,
                },
                {
                  icon: WalletIcon,
                  title: "Pay her on time",
                  body: "Use EasyPay or your own method. You pay Maria directly — OnlineJobs.ph takes no cut.",
                  action: (
                    <Button variant="outline" size="sm" onClick={notInPrototype("EasyPay")}>
                      Set up EasyPay
                    </Button>
                  ),
                },
                {
                  icon: ClockIcon,
                  title: "Track hours with Timeproof",
                  body: "Maria logs her hours, so you can see what got done each day.",
                  action: (
                    <Button variant="outline" size="sm" onClick={notInPrototype("Timeproof")}>
                      Try Timeproof
                    </Button>
                  ),
                },
                {
                  icon: StarIcon,
                  title: `Leave ${maria.first} a review`,
                  body: "Tell other employers what she’s like to work with. Reviews open 30 days after she starts.",
                  action: (
                    <Button variant="outline" size="sm" disabled>
                      After 30 days
                    </Button>
                  ),
                },
              ]}
            />
          </CardContent>
        </Card>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
          <Button size="lg" onClick={() => p.proceed("hired-workers")}>
            Go to Hired workers
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
          {locked ? (
            <Button size="lg" variant="highlight" onClick={() => p.startUpgrade("contact")}>
              <LockIcon data-icon="inline-start" />
              Upgrade to message
            </Button>
          ) : (
            <Button size="lg" variant="outline" onClick={() => p.navigate("message-thread")}>
              <MessageSquareIcon data-icon="inline-start" />
              Message {maria.first}
            </Button>
          )}
        </div>
      </div>
    </EmployerShell>
  )
}

export function HireConfirmationPage() {
  const p = useProto()
  const offer = p.hired ? p.conversation.offer : null
  // Every way here (the flow step, "Next steps", Maria's "See John's side") comes with an
  // accepted offer. If one ever doesn't, go back to the conversation instead of a dead end.
  const { navigate, ready } = p
  React.useEffect(() => {
    if (ready && !offer) navigate("message-thread")
  }, [ready, offer, navigate])
  return offer ? <OfferAcceptedConfirmation offer={offer} /> : null
}
