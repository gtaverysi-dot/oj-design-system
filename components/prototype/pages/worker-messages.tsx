"use client"

import * as React from "react"
import {
  ArrowLeftIcon,
  BanIcon,
  BriefcaseIcon,
  CalendarIcon,
  CheckIcon,
  CircleDollarSignIcon,
  FlagIcon,
  HandshakeIcon,
  LockIcon,
  MessageCircleQuestionIcon,
  PartyPopperIcon,
  SearchIcon,
  ShieldAlertIcon,
  ShieldCheckIcon,
  TriangleAlertIcon,
} from "lucide-react"
import { toast } from "sonner"
import { cn } from "cn"

import { jobStats, maria } from "@/components/prototype/data"
import { listTime } from "@/components/prototype/format"
import { minutesAgo } from "@/components/prototype/inbox"
import {
  ClosedOffer,
  closedOfferStatus,
  compactComposer,
  eventText,
  excerpt,
  firstName,
  firstUnreadId,
  focusComposer,
  FollowNewMessages,
  NewDivider,
  OfferCard,
  previewText,
  ThreadEvent,
  useLatest,
} from "@/components/prototype/offer"
import { JobseekerShell, PROTO_HREF } from "@/components/prototype/shells"
import { useProto, type ChatMessage } from "@/components/prototype/store"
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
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
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldDescription, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { Illustration } from "@/components/ui/illustration"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { JobTypeBadge } from "@/components/ui/job-type-badge"
import { Message, MessageAvatar, MessageContent, MessageHeader } from "@/components/ui/message"
import { MessageComposer } from "@/components/ui/message-composer"
import { MessageRow } from "@/components/ui/message-row"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

/* -------------------------------------------------------------------------- */
/* Fixtures                                                                   */
/* -------------------------------------------------------------------------- */

/**
 * Maria's conversations. Brightlane is the live, shared one (read from
 * `p.conversation`); the others are fixed. Fast Track starts unread
 * (`p.otherUnread.worker`) until it's opened.
 */
type ThreadKey = "brightlane" | "harbor" | "safety" | "closed"

type JobInfo = { title: string; pay: string; type: "Full-time" | "Part-time" | "Gig" }

type Contact = {
  company: string
  person: string
  /** Shown in the avatar. */
  initials: string
  /** No job when the sender reached out on their own (the scam). */
  job: JobInfo | null
}

/** One message as a thread shows it. `risky` parts get highlighted and flagged. */
type LocalMessage = {
  id: string
  from: "me" | "them" | "event"
  body: string | { text: string; risky?: boolean }[]
  time: string
  flag?: string
  kind?: ChatMessage["kind"]
  offerNo?: number
  event?: ChatMessage["event"]
}

const fixtures: Record<Exclude<ThreadKey, "brightlane">, Contact & { messages: LocalMessage[] }> = {
  harbor: {
    company: "Harbor & Pine Co.",
    person: "Kim Alvarez",
    initials: "HP",
    job: { title: "Customer Support VA", pay: "$550/mo", type: "Part-time" },
    messages: [
      {
        id: "h1",
        from: "me",
        time: "Aug 26, 7:48 PM",
        body: "Hi Kim,\n\nI’d love to help Harbor & Pine with customer support. I’ve answered email and live chat for two US online shops for the past three years, mostly in Gorgias and Zendesk, and I keep first replies under an hour during my shift.\n\nThank you for considering me,\nMaria",
      },
      {
        id: "h2",
        from: "them",
        time: "Sep 1, 10:15 PM",
        body: "Hi Maria,\n\nThanks for applying! We liked your Gorgias experience. We’re sending a short test task to our shortlist this week — three sample tickets to answer, about 30 minutes, and we pay $15 for it.\n\nKim",
      },
      {
        id: "h3",
        from: "me",
        time: "Sep 2, 8:30 AM",
        body: "Thanks, Kim! I’m happy to do the test task. I’ll send it back within a day of getting it.",
      },
    ],
  },
  safety: {
    company: "Fast Track Hiring",
    person: "Jenny Lim",
    initials: "FT",
    job: null,
    messages: [
      {
        id: "s1",
        from: "them",
        time: "Yesterday, 6:02 PM",
        body: "Congratulations Maria! 🎉 You’re shortlisted for our Data Encoder position — $1,200/month, 4 hours a day, no experience needed.",
      },
      {
        id: "s2",
        from: "them",
        time: "Yesterday, 6:03 PM",
        flag: "Asks you to pay",
        body: [
          { text: "To secure your slot, " },
          { text: "please pay the $25 training fee via GCash", risky: true },
          { text: " today. Slots are limited and the fee is refunded on your first payday." },
        ],
      },
      {
        id: "s3",
        from: "them",
        time: "Yesterday, 6:04 PM",
        flag: "Moves you off OnlineJobs.ph",
        body: [
          { text: "After paying, " },
          { text: "continue on Telegram @fasttrack_hr", risky: true },
          { text: " for onboarding. Please reply within 1 hour or we give the slot to the next applicant." },
        ],
      },
    ],
  },
  closed: {
    company: "Coastline Dental",
    person: "Dr. Amy Nguyen",
    initials: "CD",
    job: { title: "Office Assistant", pay: "$500/mo", type: "Part-time" },
    messages: [
      {
        id: "c1",
        from: "me",
        time: "Aug 30, 3:22 PM",
        body: "Hi Dr. Nguyen,\n\nI’m applying for the Office Assistant role. I’ve managed appointment calendars and patient reminders for a physiotherapy clinic in Melbourne for two years, so I’m used to Australian hours and Cliniko.\n\nKind regards,\nMaria",
      },
      {
        id: "c2",
        from: "them",
        time: "Sep 12, 6:40 AM",
        body: "Hi Maria,\n\nThank you for your patience. We’ve decided to hire someone who can also cover Saturday mornings, which we couldn’t fit around your schedule. Your clinic experience really stood out — please apply again if we post another role.\n\nAmy",
      },
      { id: "c3", from: "event", time: "Sep 19, 7:05 AM", body: "Coastline Dental closed this job post" },
    ],
  },
}

const scamPreview = "Congratulations! You’re shortlisted. Pay the $25 training fee…"

/* -------------------------------------------------------------------------- */
/* Live conversation (John ↔ Maria)                                           */
/* -------------------------------------------------------------------------- */

function useBrightlane() {
  const p = useProto()
  const employer = p.people.employer
  const contact: Contact = {
    company: employer.company,
    person: employer.name,
    initials: employer.company
      .split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join(""),
    // Once she's hired, the agreed pay (the accepted offer's), not the job post's salary.
    job: { title: p.job.title, pay: p.hired && p.conversation.offer ? p.conversation.offer.pay : p.job.salary, type: "Full-time" },
  }
  const messages: LocalMessage[] = p.conversation.messages.map((m) => ({
    id: m.id,
    from: m.kind === "event" ? "event" : m.from === "worker" ? "me" : "them",
    body: m.kind === "event" && m.event ? eventText(m.event, "worker", p.people, p.plan) : m.body,
    time: m.time,
    kind: m.kind,
    offerNo: m.offerNo,
    event: m.event,
  }))
  return { contact, messages }
}

/** Inbox preview of a fixture thread: the last real message. */
function previewOf(messages: LocalMessage[]) {
  const last = [...messages].reverse().find((m) => m.from !== "event")
  if (!last) return ""
  const text = typeof last.body === "string" ? last.body : last.body.map((b) => b.text).join("")
  return `${last.from === "me" ? "You: " : ""}${excerpt(text)}`
}

type Row = Contact & { key: ThreadKey; preview: string; time: string; unread: boolean; hired?: boolean }

/** Thread time of a conversation's latest item (events included). */
const lastTime = (messages: { time: string }[]) => messages[messages.length - 1]?.time ?? ""

function useRows(): Row[] {
  const p = useProto()
  const live = useBrightlane()
  const c = p.conversation
  const last = c.messages[c.messages.length - 1]
  const rows: Row[] = [
    {
      key: "brightlane",
      ...live.contact,
      // Worded for Maria, from the last message (events included).
      preview: previewText(last, "worker", p.people, p.plan, c.offer),
      time: lastTime(c.messages),
      unread: c.unread.worker > 0,
      hired: p.hired,
    },
    { key: "safety", ...fixtures.safety, preview: scamPreview, time: lastTime(fixtures.safety.messages), unread: p.otherUnread.worker.includes("safety") },
    { key: "closed", ...fixtures.closed, preview: previewOf(fixtures.closed.messages), time: lastTime(fixtures.closed.messages), unread: p.otherUnread.worker.includes("closed") },
    { key: "harbor", ...fixtures.harbor, preview: previewOf(fixtures.harbor.messages), time: lastTime(fixtures.harbor.messages), unread: p.otherUnread.worker.includes("harbor") },
  ]
  // Newest first, like John's inbox. Unread rows don't jump to the top (opening one would move
  // the list); the dot and bold text mark them. Times are in list style ("8:40 AM", "Sep 19").
  return rows
    .map((r) => ({ ...r, ago: minutesAgo(r.time) }))
    .sort((a, b) => a.ago - b.ago)
    .map(({ ago: _ago, ...r }) => ({ ...r, time: listTime(r.time) }))
}

/* -------------------------------------------------------------------------- */
/* Conversation list                                                          */
/* -------------------------------------------------------------------------- */

/** MessageRow has no subtitle slot, so the job title rides in `badges`, next to the name. */
function RowBadges({ row }: { row: Row }) {
  return (
    <>
      <span className="type-caption text-muted-foreground">
        <JobLine job={row.job} />
      </span>
      {row.key === "safety" && (
        <Badge variant="destructive">
          <TriangleAlertIcon data-icon="inline-start" />
          Possible scam
        </Badge>
      )}
      {row.key === "closed" && <Badge variant="neutral">Job closed</Badge>}
      {row.hired && (
        <Badge variant="success">
          <CheckIcon data-icon="inline-start" />
          Hired
        </Badge>
      )}
    </>
  )
}

function ConversationList({
  rows,
  current,
  compact = false,
  onOpen,
}: {
  rows: Row[]
  current?: ThreadKey
  compact?: boolean
  onOpen: (key: ThreadKey) => void
}) {
  return (
    <div role="list" aria-label="Conversations">
      {rows.map((r) => (
        <MessageRow
          key={r.key}
          // The company is enough to tell threads apart (the person is in the thread), and it doesn't truncate on phones.
          name={r.company}
          avatarFallback={r.initials}
          preview={r.preview}
          time={r.time}
          href={PROTO_HREF}
          unread={r.unread}
          selected={current === r.key}
          badges={<RowBadges row={r} />}
          className={cn("cursor-pointer last:border-b-0", compact && "md:px-4")}
          // The name is a stretched link; badges sit above it, so route clicks from anywhere on the row.
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("button")) return
            e.preventDefault()
            onOpen(r.key)
          }}
        />
      ))}
    </div>
  )
}

/** The job a conversation is about. */
function JobLine({ job }: { job: JobInfo | null }) {
  return job ? <>{job.title}</> : <>Not linked to a job post</>
}

/* -------------------------------------------------------------------------- */
/* Inbox                                                                      */
/* -------------------------------------------------------------------------- */

function SafetyCard() {
  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-3">
        <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary">
          <ShieldCheckIcon aria-hidden="true" className="size-5" />
        </span>
        <h2 className="type-h6">Stay safe</h2>
        <p className="type-body-sm text-muted-foreground">
          Real employers never ask you for money — not for a job, training or equipment. Keep chats on
          OnlineJobs.ph until you’re hired, so we can help if something goes wrong.
        </p>
        <SafetyTipsDialog />
      </CardContent>
    </Card>
  )
}

function SafetyTipsDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="link" className="h-auto w-fit p-0 type-body-sm">
          Read our safety tips
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Spotting a fake employer</DialogTitle>
          <DialogDescription>Real employers pay you — never the other way around.</DialogDescription>
        </DialogHeader>
        <ul className="flex list-disc flex-col gap-2 pl-5 type-body">
          <li>They ask for a fee: training, equipment, “processing” or to hold your slot.</li>
          <li>They rush you: “reply within an hour”, “slots are limited”.</li>
          <li>They want to move to Telegram, WhatsApp or Viber before hiring you.</li>
          <li>The pay is far above the role (e.g. $1,200 for 4 hours of data entry).</li>
        </ul>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Got it</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function WorkerInboxPage() {
  const p = useProto()
  const rows = useRows()
  const [tab, setTab] = React.useState("all")
  const [query, setQuery] = React.useState("")
  // A brand-new account has no conversations, whatever the step says.
  const empty = p.pageState() === "empty" || p.freshJobseeker

  const unreadCount = rows.filter((r) => r.unread).length
  const q = query.trim().toLowerCase()
  const shown = rows
    .filter((r) => tab === "all" || r.unread)
    .filter((r) => !q || [r.company, r.person, r.job?.title ?? "", r.preview].join(" ").toLowerCase().includes(q))

  const open = (key: ThreadKey) => p.navigate("worker-thread", { state: key })

  return (
    <JobseekerShell active="Messages">
      <div className="@container/page mx-auto flex w-full max-w-5xl flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="type-h1">Messages</h1>
          <p className="type-body text-muted-foreground">
            {empty
              ? "Employers who reply to your applications will write to you here."
              : "Conversations with employers about your applications."}
          </p>
        </div>

        {empty ? (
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
                  When an employer replies to your application, it shows up here — and we’ll email you too.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button onClick={() => p.navigate("job-search")}>Find jobs</Button>
              </EmptyContent>
            </Empty>
          </Card>
        ) : (
          <div className="grid items-start gap-6 @4xl/page:grid-cols-[1fr_288px]">
            <Card className="gap-0 py-0">
              <Tabs value={tab} onValueChange={setTab} className="gap-0">
                <div className="flex flex-wrap items-center gap-3 border-b p-4">
                  <TabsList>
                    <TabsTrigger value="all">
                      All <span className="font-normal text-muted-foreground">{rows.length}</span>
                    </TabsTrigger>
                    <TabsTrigger value="unread">
                      Unread <span className="font-normal text-muted-foreground">{unreadCount}</span>
                    </TabsTrigger>
                  </TabsList>
                  <div className="min-w-0 flex-1 basis-56" data-density="compact">
                    <InputGroup>
                      <InputGroupAddon>
                        <SearchIcon />
                      </InputGroupAddon>
                      <InputGroupInput
                        aria-label="Search messages"
                        placeholder="Search by employer or job"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                    </InputGroup>
                  </div>
                </div>
                <TabsContent value={tab}>
                  {shown.length ? (
                    <ConversationList rows={shown} onOpen={open} />
                  ) : (
                    <Empty>
                      <EmptyHeader>
                        <EmptyMedia variant="icon">
                          <SearchIcon />
                        </EmptyMedia>
                        <EmptyTitle>
                          <h2>{q ? "No conversations match" : "You’re all caught up"}</h2>
                        </EmptyTitle>
                        <EmptyDescription>
                          {q ? `Nothing matches “${query.trim()}”. Try an employer’s name or a job title.` : "No unread messages right now."}
                        </EmptyDescription>
                      </EmptyHeader>
                      {q && (
                        <EmptyContent>
                          <Button variant="outline" size="sm" onClick={() => setQuery("")}>
                            Clear search
                          </Button>
                        </EmptyContent>
                      )}
                    </Empty>
                  )}
                </TabsContent>
              </Tabs>
            </Card>
            <SafetyCard />
          </div>
        )}
      </div>
    </JobseekerShell>
  )
}

/* -------------------------------------------------------------------------- */
/* Thread pieces                                                              */
/* -------------------------------------------------------------------------- */

/** The thread card, for focusing its composer. */
const THREAD = "#worker-thread"

/** The live job offer as Maria sees it, with her answer. */
function WorkerOfferCard({ company, person }: { company: string; person: string }) {
  const p = useProto()
  const latest = useLatest(p)
  const offer = p.conversation.offer!
  const first = firstName(person)
  const [declineOpen, setDeclineOpen] = React.useState(false)
  const [note, setNote] = React.useState("")

  const accept = () => {
    p.chat.respondToOffer(true)
    // Maria stays on her side; John's side is one click away (read when clicked, not now).
    toast.success(`Offer accepted — ${first} has been told`, {
      action: {
        label: `See ${first}’s side`,
        onClick: () => {
          const q = latest.current
          if (q.flow.steps[q.stepIndex + 1]?.page === "hire-confirmation") q.proceed()
          else q.navigate("hire-confirmation")
        },
      },
    })
  }
  const decline = () => {
    p.chat.respondToOffer(false, note)
    setDeclineOpen(false)
    setNote("")
    toast(`Offer declined — ${first} has been told`, {
      action: { label: `See ${first}’s side`, onClick: () => latest.current.navigate("message-thread") },
    })
  }
  const ask = () =>
    focusComposer(THREAD, `Hi ${first}, thank you for the offer! Before I answer, could you tell me more about `)

  const status: Record<typeof offer.status, React.ReactNode> = {
    pending: `${first} is waiting for your answer.`,
    // The event line above says what happened; this line says what's next.
    accepted: (
      <span className="flex items-center gap-2 font-medium text-success">
        <PartyPopperIcon aria-hidden="true" className="size-4 shrink-0" />
        You start {offer.start}. {first} will message you here about onboarding.
      </span>
    ),
    declined: "This offer is closed.",
    withdrawn: `It can’t be accepted any more. You can still message ${first}.`,
  }

  const actions =
    offer.status === "pending" ? (
      <>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button size="sm">Accept offer</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogMedia className="bg-success-subtle text-success">
                <HandshakeIcon />
              </AlertDialogMedia>
              <AlertDialogTitle>Accept {company}’s offer?</AlertDialogTitle>
              <AlertDialogDescription>
                You’ll start as {offer.title} on {offer.start} at {offer.pay}. {first} pays you directly — by bank
                transfer, PayPal or EasyPay. OnlineJobs.ph never takes a cut of your pay.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Not yet</AlertDialogCancel>
              <AlertDialogAction onClick={accept}>Accept offer</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <Dialog open={declineOpen} onOpenChange={setDeclineOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm">
              Decline
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Decline this offer?</DialogTitle>
              <DialogDescription>
                {first} will see that you declined. A short, kind note keeps the door open for later.
              </DialogDescription>
            </DialogHeader>
            <Field>
              <FieldLabel htmlFor="decline-note" optional>
                Note to {first}
              </FieldLabel>
              <Textarea
                id="decline-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Thank you for the offer. I’ve just accepted another role…"
                className="min-h-28"
              />
              <FieldDescription>Sent as a message in this conversation.</FieldDescription>
            </Field>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Keep the offer</Button>
              </DialogClose>
              <Button variant="destructive" onClick={decline}>
                Decline offer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Button variant="ghost" size="sm" onClick={ask}>
          <MessageCircleQuestionIcon data-icon="inline-start" />
          Ask about this offer
        </Button>
      </>
    ) : undefined

  return (
    <OfferCard
      side="worker"
      offer={offer}
      company={company}
      from={first}
      status={status[offer.status]}
      actions={actions}
    />
  )
}

function Body({ body }: { body: LocalMessage["body"] }) {
  if (typeof body === "string") return <>{body}</>
  return (
    <>
      {body.map((part, i) =>
        part.risky ? (
          <mark key={i} className="rounded-sm bg-destructive-subtle px-1 text-foreground">
            {part.text}
          </mark>
        ) : (
          <React.Fragment key={i}>{part.text}</React.Fragment>
        ),
      )}
    </>
  )
}

function ThreadMessages({
  messages,
  contact,
  me,
  live,
  openAt,
}: {
  messages: LocalMessage[]
  contact: Contact
  me: { name: string; initials: string }
  /** The shared John ↔ Maria thread (offers and events come from the store). */
  live: boolean
  /** First unread message: the thread opens there, under a "New" divider. */
  openAt?: string
}) {
  const p = useProto()
  const offer = live ? p.conversation.offer : null
  // Captured when the thread mounts, so marking it read doesn't move the view.
  const [anchor] = React.useState(openAt)

  return (
    <MessageScrollerProvider defaultScrollPosition={anchor ? "last-anchor" : "end"}>
      <MessageScroller className="min-h-0 flex-1">
        <MessageScrollerViewport>
          <MessageScrollerContent className="gap-8 px-4 py-6 md:px-6">
            {messages.map((m) => {
              const isNew = m.id === anchor
              const itemClass = isNew ? "flex flex-col gap-8" : undefined
              if (m.from === "event")
                return (
                  <MessageScrollerItem key={m.id} messageId={m.id} scrollAnchor={isNew} className="flex flex-col gap-6">
                    {isNew && <NewDivider />}
                    <ThreadEvent event={m.event} text={m.body as string} time={m.time} />
                  </MessageScrollerItem>
                )
              const mine = m.from === "me"
              const liveOffer = m.kind === "offer" && !!offer && m.offerNo === offer.no
              return (
                <MessageScrollerItem key={m.id} messageId={m.id} scrollAnchor={isNew} className={itemClass}>
                  {isNew && <NewDivider />}
                  <Message className="gap-3">
                    {/* Phones: the live offer card takes the full width (no avatar gutter). */}
                    <MessageAvatar className={cn("self-start", liveOffer && "max-sm:hidden")}>
                      <Avatar className="size-10">
                        <AvatarFallback
                          className={
                            mine
                              ? "bg-primary type-label font-semibold text-primary-foreground"
                              : "bg-blue-100 type-label font-semibold text-primary"
                          }
                        >
                          {mine ? me.initials : contact.initials}
                        </AvatarFallback>
                      </Avatar>
                    </MessageAvatar>
                    <MessageContent className="gap-3">
                      <MessageHeader className="flex-wrap justify-between gap-x-3 px-0">
                        <span className="type-body font-semibold text-foreground">
                          {mine ? "You" : contact.person}
                          {m.id === "application" && (
                            <span className="font-normal text-muted-foreground"> · Your application</span>
                          )}
                        </span>
                        <span className="type-caption font-normal whitespace-nowrap">{m.time}</span>
                      </MessageHeader>
                      {m.kind === "offer" && liveOffer ? (
                        <WorkerOfferCard company={contact.company} person={contact.person} />
                      ) : m.kind === "offer" ? (
                        <ClosedOffer
                          title={(m.body as string).replace(/^Job offer: /, "")}
                          status={closedOfferStatus(p.conversation.messages, p.conversation.messages.find((x) => x.id === m.id)!)}
                        />
                      ) : (
                        <div className="max-w-prose type-body whitespace-pre-line text-foreground">
                          <Body body={m.body} />
                        </div>
                      )}
                      {m.flag && (
                        <Badge variant="destructive" className="w-fit">
                          <FlagIcon data-icon="inline-start" />
                          <span className="sr-only">Warning: </span>
                          {m.flag}
                        </Badge>
                      )}
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              )
            })}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        {/* Maria's own sends and answers come up at the end of the view, not the top. */}
        <FollowNewMessages count={messages.length} lastId={messages[messages.length - 1]?.id} />
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  )
}

/** Brightlane's job post, opened from the thread (it isn't on the prototype job board). */
function JobPostDialog({ contact }: { contact: Contact }) {
  const p = useProto()
  if (!contact.job) return null
  const stats = p.jobStatus === "none" ? jobStats.active : jobStats[p.jobStatus]
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="link" size="xs" className="h-auto px-0">
          View job post
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{p.job.title}</DialogTitle>
          <DialogDescription>
            {contact.company} · Remote · {stats.posted}
          </DialogDescription>
        </DialogHeader>
        <DetailList>
          <DetailItem icon={CircleDollarSignIcon} label="Pay">{p.job.salary}</DetailItem>
          <DetailItem icon={BriefcaseIcon} label="Employment type">{contact.job.type}</DetailItem>
          <DetailItem icon={CalendarIcon} label="You applied">
            {maria.applied} · {maria.applyPoints} apply points
          </DetailItem>
        </DetailList>
        <p className="type-body-sm text-muted-foreground">
          {contact.company} is hiring a {p.job.title} with {p.job.skill} experience to work with{" "}
          {firstName(contact.person)} remotely.
        </p>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function ReportDialog({ company, reported, onReported }: { company: string; reported: boolean; onReported: () => void }) {
  const [open, setOpen] = React.useState(false)
  const [reason, setReason] = React.useState("fee")
  const reasons = [
    ["fee", "Asked me to pay a fee"],
    ["off-platform", "Wants to move the chat to another app"],
    ["fake", "The job looks fake or misleading"],
    ["other", "Something else"],
  ] as const
  if (reported)
    return (
      <Button size="xs" disabled>
        <FlagIcon data-icon="inline-start" />
        Reported
      </Button>
    )
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="xs">
          <FlagIcon data-icon="inline-start" />
          Report this employer
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Report {company}</DialogTitle>
          <DialogDescription>
            Our safety team reviews every report. {company} won’t know you reported them.
          </DialogDescription>
        </DialogHeader>
        <FieldSet>
          <FieldLegend variant="label">What happened?</FieldLegend>
          <RadioGroup value={reason} onValueChange={setReason}>
            {reasons.map(([v, label]) => (
              <Field key={v} orientation="horizontal">
                <RadioGroupItem value={v} id={`report-${v}`} />
                <FieldLabel htmlFor={`report-${v}`}>{label}</FieldLabel>
              </Field>
            ))}
          </RadioGroup>
        </FieldSet>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button
            variant="destructive"
            onClick={() => {
              setOpen(false)
              onReported()
              toast.success("Report sent", { description: "Our safety team reviews every report within 24 hours." })
            }}
          >
            Send report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function BlockButton({ company, onBlocked }: { company: string; onBlocked: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button size="xs" variant="ghost">
          <BanIcon data-icon="inline-start" />
          Block
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive-subtle text-destructive">
            <BanIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>Block {company}?</AlertDialogTitle>
          <AlertDialogDescription>They won’t be able to message you again. You can still read this conversation.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() => {
              onBlocked()
              toast(`Blocked ${company}`)
            }}
          >
            Block
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

/** Muted line in place of the composer (closed or blocked conversations). */
function ComposerNotice({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl bg-muted px-4 py-3">
      <p className="flex min-w-0 flex-1 basis-56 items-center gap-2 type-body-sm text-muted-foreground">
        <LockIcon aria-hidden="true" className="size-4 shrink-0" />
        {children}
      </p>
      {action}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Thread page                                                                */
/* -------------------------------------------------------------------------- */

function threadKey(state: string): ThreadKey {
  return state === "harbor" || state === "safety" || state === "closed" ? state : "brightlane"
}

/** A brand-new jobseeker has no conversations: their Messages page (empty) instead of Maria's threads. */
export function WorkerThreadPage() {
  return useProto().freshJobseeker ? <WorkerInboxPage /> : <WorkerThread />
}

function WorkerThread() {
  const p = useProto()
  const latest = useLatest(p)
  const key = threadKey(p.pageState())
  const rows = useRows()
  const live = useBrightlane()
  const me = p.people.jobseeker
  const meInitials = me.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")

  // Fixture threads keep what Maria types locally; the live one goes through the store.
  const [local, setLocal] = React.useState<Record<string, LocalMessage[]>>({})
  // Report and block belong to a thread, not the page (switching threads keeps the same page).
  const [reported, setReported] = React.useState<Partial<Record<ThreadKey, boolean>>>({})
  const [blocked, setBlocked] = React.useState<Partial<Record<ThreadKey, boolean>>>({})

  const contact: Contact = key === "brightlane" ? live.contact : fixtures[key]
  const messages = key === "brightlane" ? live.messages : [...fixtures[key].messages, ...(local[key] ?? [])]
  const first = firstName(contact.person)

  // Where the thread opens: the first unread message (read before it's marked read below).
  const c = p.conversation
  const openAt =
    key === "brightlane"
      ? firstUnreadId(c.messages, "worker", c.unread.worker)
      : p.otherUnread.worker.includes(key)
        ? messages.find((m) => m.from === "them")?.id
        : undefined

  // Opening a thread (and anything that arrives while it's open) counts as read.
  const unread = c.unread.worker
  const { markRead, setOtherUnread } = p.chat
  const fixtureUnread = key !== "brightlane" && p.otherUnread.worker.includes(key)
  React.useEffect(() => {
    if (key === "brightlane" && unread > 0) markRead("worker")
    if (fixtureUnread) setOtherUnread("worker", key, false)
  }, [key, unread, fixtureUnread, markRead, setOtherUnread])

  const send = (text: string) => {
    if (key === "brightlane") {
      p.chat.send("worker", text)
      toast.success(`Sent to ${first}`, {
        action: { label: `See ${first}’s side`, onClick: () => latest.current.navigate("message-thread") },
      })
      return
    }
    setLocal((l) => ({
      ...l,
      [key]: [...(l[key] ?? []), { id: `${key}-${Date.now()}`, from: "me", body: text, time: "Just now" }],
    }))
    toast.success(`Sent to ${first}`)
  }

  const isReported = !!reported[key]
  const isBlocked = !!blocked[key]

  return (
    <JobseekerShell active="Messages" className="py-4 md:py-6">
      <div className="@container/page mx-auto w-full max-w-6xl">
        <div className="grid gap-6 @5xl/page:grid-cols-[320px_1fr]">
          {/* Other conversations — beside the thread on wide screens only. */}
          <nav aria-label="Your conversations" className="hidden @5xl/page:block">
            <Card className="gap-0 py-0">
              <div className="flex items-center justify-between gap-3 border-b px-4 py-3">
                <span className="type-h6">Messages</span>
                <Button
                  variant="link"
                  size="xs"
                  className="px-0"
                  onClick={() => p.navigate("worker-inbox")}
                >
                  See all
                </Button>
              </div>
              <ConversationList rows={rows} current={key} compact onOpen={(k) => p.navigate("worker-thread", { state: k })} />
            </Card>
          </nav>

          {/* Fills the viewport under the site header, less the room kept for the prototype's step pill whenever it shows (`--proto-pill`, app.tsx). */}
          <Card
            id="worker-thread"
            className="h-[calc(100svh-6rem-var(--proto-pill,0px))] min-h-[28rem] gap-0 overflow-hidden py-0 md:h-[calc(100svh-7rem-var(--proto-pill,0px))]"
          >
            {/* Header (tighter on phones, so messages get most of the height) */}
            <div className="flex items-center gap-3 border-b px-3 py-2 sm:py-3 md:px-6">
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Back to Messages"
                className="@5xl/page:hidden"
                onClick={() => p.navigate("worker-inbox")}
              >
                <ArrowLeftIcon />
              </Button>
              <Avatar className="size-10 max-sm:hidden">
                <AvatarFallback className="bg-blue-100 type-label font-semibold text-primary">{contact.initials}</AvatarFallback>
              </Avatar>
              <div className="flex min-w-0 flex-1 flex-col">
                <h1 className="truncate type-h6 sm:type-h5">
                  {contact.person} · {contact.company}
                </h1>
                <p className="flex min-w-0 flex-wrap items-center gap-x-2 type-body-sm text-muted-foreground">
                  <span className="truncate">
                    <JobLine job={contact.job} />
                  </span>
                  {contact.job && key === "closed" && <Badge variant="neutral">Job closed</Badge>}
                  {key === "brightlane" && p.hired && <Badge variant="success">Hired</Badge>}
                  {isReported && <Badge variant="destructive">Reported</Badge>}
                </p>
              </div>
            </div>

            {/* Job context */}
            {contact.job && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b bg-secondary px-4 py-1.5 sm:py-2 md:px-6">
                <span className="type-body-sm font-semibold">{contact.job.pay}</span>
                <JobTypeBadge type={contact.job.type} />
                <span className="ml-auto">
                  {key === "brightlane" ? (
                    <JobPostDialog contact={contact} />
                  ) : (
                    <Button
                      variant="link"
                      size="xs"
                      className="h-auto px-0"
                      onClick={() =>
                        toast(key === "closed" ? "This job post was closed on Sep 19" : `${contact.company}’s job post isn’t part of this prototype`)
                      }
                    >
                      View job post
                    </Button>
                  )}
                </span>
              </div>
            )}

            {key === "safety" && (
              <div className="border-b px-4 py-3 md:px-6">
                <Alert variant="destructive">
                  <ShieldAlertIcon />
                  <AlertTitle>This looks like a scam</AlertTitle>
                  <AlertDescription>
                    Real employers never ask you for money. If you move to Telegram or another app, we can’t see the
                    chat or help you.
                  </AlertDescription>
                  <AlertAction className="flex flex-wrap gap-2">
                    <ReportDialog
                      company={contact.company}
                      reported={isReported}
                      onReported={() => setReported((r) => ({ ...r, [key]: true }))}
                    />
                    {!isBlocked && (
                      <BlockButton company={contact.company} onBlocked={() => setBlocked((b) => ({ ...b, [key]: true }))} />
                    )}
                  </AlertAction>
                </Alert>
              </div>
            )}

            <ThreadMessages
              key={key}
              messages={messages}
              contact={contact}
              me={{ name: me.name, initials: meInitials }}
              live={key === "brightlane"}
              openAt={openAt}
            />

            <div className="flex flex-col gap-2 border-t px-4 py-2 sm:py-3 md:px-6 md:py-4">
              {key === "closed" ? (
                <ComposerNotice
                  action={
                    <Button variant="outline" size="sm" onClick={() => p.navigate("job-search")}>
                      Find similar jobs
                    </Button>
                  }
                >
                  This conversation is closed. You can still read it.
                </ComposerNotice>
              ) : key === "safety" && isBlocked ? (
                <ComposerNotice
                  action={
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setBlocked((b) => ({ ...b, [key]: false }))
                        toast(`Unblocked ${contact.company}`)
                      }}
                    >
                      Unblock
                    </Button>
                  }
                >
                  You blocked {contact.company}. They can’t message you anymore.
                </ComposerNotice>
              ) : (
                <>
                  {key === "safety" && (
                    <p className="flex items-start gap-2 type-caption text-muted-foreground">
                      <ShieldCheckIcon aria-hidden="true" className="size-4 shrink-0" />
                      Don’t send money, ID photos or verification codes. Keep the chat on OnlineJobs.ph.
                    </p>
                  )}
                  <MessageComposer
                    className={compactComposer}
                    placeholder={`Reply to ${first}…`}
                    label={`Reply to ${first}`}
                    onSend={send}
                  />
                </>
              )}
            </div>
          </Card>
        </div>
      </div>
    </JobseekerShell>
  )
}
