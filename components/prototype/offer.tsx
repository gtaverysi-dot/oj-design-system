"use client"

/**
 * Pieces both sides of the John ↔ Maria conversation share: the offer card,
 * the centered event line, status vocabulary and previews. Each is worded for
 * the viewer (John or Maria) and, on John's side, for his plan (free accounts
 * never see a worker's name).
 */

import * as React from "react"
import {
  BriefcaseIcon,
  CalendarIcon,
  CheckIcon,
  CircleCheckIcon,
  CircleDollarSignIcon,
  CircleXIcon,
  ClockIcon,
  HandshakeIcon,
  ShieldCheckIcon,
  UndoIcon,
} from "lucide-react"
import { toast } from "sonner"
import { cn } from "cn"

import { maria } from "@/components/prototype/data"
import type { ChatMessage, Conversation, Offer, People, Plan, Side } from "@/components/prototype/store"
import { Badge } from "@/components/ui/badge"
import { useMessageScroller } from "@/components/ui/message-scroller"
import { Card, CardContent } from "@/components/ui/card"
import { DetailItem, DetailList } from "@/components/ui/detail-list"

/* -------------------------------------------------------------------------- */
/* Small helpers                                                              */
/* -------------------------------------------------------------------------- */

type BadgeVariant = React.ComponentProps<typeof Badge>["variant"]

/** "Oct 5, 2026" → "Oct 5" for compact badges. */
export const shortDate = (date: string) => date.replace(/,\s*\d{4}$/, "")

/**
 * The latest value in a ref, for callbacks that run after later renders (toast
 * actions): they read `ref.current` when they run instead of a stale closure.
 */
export function useLatest<T>(value: T) {
  const ref = React.useRef(value)
  React.useLayoutEffect(() => {
    ref.current = value
  })
  return ref
}

/** Toast for a destination that isn't built. */
export const notInPrototype = (what: string) => () => toast(`${what} isn’t part of this prototype`)

export const firstName = (name: string) => name.replace(/^Dr\. /, "").split(" ")[0] || name

/** What John calls Maria: her first name, or "the applicant" on a free account. */
export function workerLabel(plan: Plan, capital = false) {
  if (plan !== "free") return maria.first
  return capital ? "The applicant" : "the applicant"
}

/* -------------------------------------------------------------------------- */
/* Status vocabulary                                                          */
/* -------------------------------------------------------------------------- */

/** One vocabulary for the offer on both sides. */
export const offerStatus: Record<Offer["status"], { label: string; variant: BadgeVariant }> = {
  pending: { label: "Pending", variant: "warning" },
  accepted: { label: "Accepted", variant: "success" },
  declined: { label: "Declined", variant: "destructive" },
  withdrawn: { label: "Withdrawn", variant: "neutral" },
}

export type HiringStatus = "messaged" | "offer-sent" | "hired" | "declined" | "withdrawn"

/** Where John is with Maria, read from the shared conversation. */
export function hiringStatus(c: Conversation): HiringStatus | null {
  const offer = c.offer?.status
  if (offer === "accepted") return "hired"
  if (offer === "pending") return "offer-sent"
  if (offer === "declined") return "declined"
  if (offer === "withdrawn") return "withdrawn"
  const replied = c.messages.some((m) => m.from === "employer" && (m.kind ?? "text") === "text")
  return replied ? "messaged" : null
}

export const hiringStatusBadge: Record<HiringStatus, { label: string; variant: BadgeVariant }> = {
  messaged: { label: "Messaged", variant: "secondary" },
  "offer-sent": { label: "Offer sent", variant: "warning" },
  hired: { label: "Hired", variant: "success" },
  declined: { label: "Declined offer", variant: "destructive" },
  withdrawn: { label: "Offer withdrawn", variant: "neutral" },
}

/** Small status pill for Maria's hiring progress (both sides use the same words and colours). */
export function HiringBadge({ status, className }: { status: HiringStatus; className?: string }) {
  const b = hiringStatusBadge[status]
  return (
    <Badge variant={b.variant} className={className}>
      {status === "hired" && <CheckIcon data-icon="inline-start" />}
      {b.label}
    </Badge>
  )
}

/* -------------------------------------------------------------------------- */
/* Events                                                                     */
/* -------------------------------------------------------------------------- */

type EventKind = NonNullable<ChatMessage["event"]>

/** An event line, worded for whoever is looking. */
export function eventText(event: EventKind, viewer: Side, people: People, plan: Plan) {
  const john = firstName(people.employer.name)
  const worker = plan === "free" ? "The applicant" : firstName(people.jobseeker.name)
  if (viewer === "worker") {
    if (event === "accepted") return "You accepted the offer"
    if (event === "declined") return "You declined the offer"
    return `${john} withdrew the offer`
  }
  if (event === "accepted") return `${worker} accepted your offer`
  if (event === "declined") return `${worker} declined your offer`
  return "You withdrew the offer"
}

const eventTone: Record<EventKind, { icon: React.ComponentType<{ className?: string }>; className: string }> = {
  accepted: { icon: CircleCheckIcon, className: "text-success" },
  declined: { icon: CircleXIcon, className: "text-destructive" },
  withdrawn: { icon: UndoIcon, className: "text-muted-foreground" },
}

/** ThreadEvent — a centered system line between messages (offer accepted, declined, withdrawn). */
export function ThreadEvent({ event, text, time }: { event?: EventKind; text: string; time: string }) {
  const tone = event ? eventTone[event] : { icon: BriefcaseIcon, className: "text-muted-foreground" }
  return (
    <p className="flex items-center gap-3 type-caption text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
      <span className="inline-flex items-center gap-1.5 text-center">
        <tone.icon aria-hidden="true" className={cn("size-3.5 shrink-0", tone.className)} />
        <span className="font-medium text-foreground">{text}</span>
        <span aria-hidden="true">·</span>
        {time}
      </span>
    </p>
  )
}

/** Divider above the first unread message when a thread opens. */
export function NewDivider() {
  return (
    <p className="flex items-center gap-3 type-caption font-semibold text-primary before:h-px before:flex-1 before:bg-primary/40 after:h-px after:flex-1 after:bg-primary/40">
      New
    </p>
  )
}

/* -------------------------------------------------------------------------- */
/* Offers                                                                     */
/* -------------------------------------------------------------------------- */

/** Only the latest offer is live; earlier ones are closed. */
export const isLiveOffer = (m: ChatMessage, offer: Offer | null) => !!offer && m.offerNo === offer.no

/** How an earlier offer ended: the first event after it (withdrawn or declined). */
export function closedOfferStatus(messages: ChatMessage[], m: ChatMessage): Offer["status"] {
  const i = messages.indexOf(m)
  const outcome = messages.slice(i + 1).find((x) => x.kind === "event")?.event
  return outcome ?? "withdrawn"
}

/** An earlier offer, collapsed to one line. */
export function ClosedOffer({ title, status }: { title: string; status: Offer["status"] }) {
  const s = offerStatus[status]
  return (
    <p className="flex flex-wrap items-center gap-2 type-body-sm text-muted-foreground">
      <BriefcaseIcon aria-hidden="true" className="size-4 shrink-0" />
      <span>
        Earlier offer · <span className="text-foreground">{title}</span>
      </span>
      <Badge variant={s.variant}>
        <span className="sr-only">Status: </span>
        {s.label}
      </Badge>
    </p>
  )
}

/**
 * OfferCard — the job offer inside the conversation. Same layout and status
 * badge on both sides; `status` is the line under the details and `actions`
 * what the viewer can do next. Worker cards carry a short safety reminder.
 */
export function OfferCard({
  side,
  offer,
  company,
  from,
  status,
  actions,
  id,
}: {
  side: Side
  offer: Offer
  company: string
  /** Who wrote the note (the employer's first name). */
  from: string
  /** A line about where the offer stands, worded for the viewer. */
  status?: React.ReactNode
  actions?: React.ReactNode
  /** DOM id so other controls can scroll to the card. */
  id?: string
}) {
  const badge = offerStatus[offer.status]
  const statusBadge = (className?: string) => (
    <Badge variant={badge.variant} className={className}>
      <span className="sr-only">Offer status: </span>
      {badge.label}
    </Badge>
  )
  // Phones: the note is clamped to two lines until "More".
  const [noteOpen, setNoteOpen] = React.useState(false)
  const longNote = (offer.note?.length ?? 0) > 70
  const ref = React.useRef<HTMLDivElement>(null)
  const actionsRef = React.useRef<HTMLDivElement>(null)
  useRevealActions(ref, actionsRef, !!actions)
  return (
    // `data-offer-card`: threads drop the avatar gutter beside it below sm (see `offerGutter`).
    <Card ref={ref} id={id} size="sm" data-offer-card="" className="max-w-xl scroll-mt-4 gap-4">
      <CardContent className="flex flex-col gap-4 max-sm:gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary max-sm:hidden">
              <HandshakeIcon aria-hidden="true" className="size-5" />
            </span>
            <div className="flex min-w-0 flex-col max-sm:gap-1">
              {/* Phones: the status sits on the eyebrow line, so the title gets the full width. */}
              <div className="flex items-center gap-2">
                <span className="type-caption font-semibold tracking-wider text-muted-foreground uppercase">Job offer</span>
                {statusBadge("sm:hidden")}
              </div>
              <span className="type-h5 text-foreground">{offer.title}</span>
            </div>
          </div>
          {statusBadge("max-sm:hidden")}
        </div>

        {/* Phones: a 2×2 grid without the icon markers. */}
        <DetailList
          layout="grid"
          className="max-sm:grid max-sm:grid-cols-[auto_1fr] max-sm:gap-x-5 max-sm:gap-y-3 max-sm:[&_[data-slot=detail-item]>span]:hidden"
        >
          <DetailItem icon={CircleDollarSignIcon} label="Pay">{offer.pay}</DetailItem>
          <DetailItem icon={ClockIcon} label="Hours">{offer.hours}</DetailItem>
          <DetailItem icon={CalendarIcon} label="Start date">{offer.start}</DetailItem>
          <DetailItem icon={BriefcaseIcon} label="Employer">{company}</DetailItem>
        </DetailList>

        {offer.note && (
          <div className="flex flex-col items-start gap-1">
            <blockquote
              className={cn(
                "border-l-2 pl-3 type-body-sm whitespace-pre-line text-muted-foreground",
                !noteOpen && "max-sm:line-clamp-2"
              )}
            >
              “{offer.note}” <span>— {from}</span>
            </blockquote>
            {longNote && !noteOpen && (
              <button
                type="button"
                onClick={() => setNoteOpen(true)}
                className="rounded-sm pl-3 type-caption font-semibold text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/20 sm:hidden"
              >
                More
              </button>
            )}
          </div>
        )}

        {(status || actions) && (
          <div className="flex flex-col gap-3 border-t pt-4 max-sm:pt-3">
            {/* Phones: a pending offer's line repeats the badge, so it gives its room to the actions. */}
            {status && (
              <div className={cn("type-body-sm text-muted-foreground", offer.status === "pending" && "max-sm:hidden")}>{status}</div>
            )}
            {actions && (
              <div ref={actionsRef} className="flex flex-wrap items-center gap-2">
                {actions}
              </div>
            )}
          </div>
        )}

        {side === "worker" && offer.status === "pending" && (
          <p className="flex items-center gap-2 type-caption text-muted-foreground">
            <ShieldCheckIcon aria-hidden="true" className="size-4 shrink-0" />
            <span className="sm:hidden">Real employers never ask you to pay.</span>
            <span className="max-sm:hidden">Real employers never ask you to pay. Keep your chats on OnlineJobs.ph.</span>
          </p>
        )}
      </CardContent>
    </Card>
  )
}

/**
 * When a thread opens on an offer that's waiting for an answer (it's the first unread), the
 * scroller leaves some earlier context above it, which on a phone pushes the actions out of view.
 * Once the opening jump has settled, nudge the thread just enough to show them, keeping the
 * card's title in view. Runs once, on open only.
 */
function useRevealActions(
  card: React.RefObject<HTMLDivElement | null>,
  actions: React.RefObject<HTMLDivElement | null>,
  enabled: boolean
) {
  React.useEffect(() => {
    if (!enabled) return
    const timer = window.setTimeout(() => {
      const viewport = card.current?.closest<HTMLElement>("[data-slot=message-scroller-viewport]")
      if (!viewport || !card.current || !actions.current) return
      const vp = viewport.getBoundingClientRect()
      const top = card.current.getBoundingClientRect().top
      const bottom = actions.current.getBoundingClientRect().bottom
      // Only when the card is on screen but its actions aren't.
      if (top >= vp.bottom || bottom <= vp.bottom) return
      const delta = Math.min(bottom - vp.bottom + 16, top - vp.top - 8)
      if (delta > 0) viewport.scrollBy({ top: delta })
    }, 300)
    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

/** For a thread frame: below sm, a message holding the offer card drops its avatar gutter. */
export const offerGutter =
  "max-sm:[&_[data-slot=message]:has([data-offer-card])>[data-slot=message-avatar]]:hidden"

/* -------------------------------------------------------------------------- */
/* Previews and unread                                                        */
/* -------------------------------------------------------------------------- */

/** First real paragraph of a message, without the "Hi John," greeting, on one line. */
export function excerpt(body: string) {
  const paras = body.split(/\n{2,}/).map((s) => s.trim()).filter(Boolean)
  const text = paras.find((s) => !/^(hi|hello|dear)\b[^.!?\n]*,$/i.test(s)) ?? paras[0] ?? ""
  return text.replace(/\s+/g, " ")
}

/** An inbox preview of the conversation's last message, worded for the viewer. */
export function previewText(
  m: ChatMessage | undefined,
  viewer: Side,
  people: People,
  plan: Plan,
  offer: Offer | null,
) {
  if (!m) return ""
  if (m.kind === "event" && m.event) {
    if (viewer === "worker" && m.event === "withdrawn") return "Offer withdrawn"
    return eventText(m.event, viewer, people, plan)
  }
  if (m.kind === "offer") {
    const title = isLiveOffer(m, offer) ? offer!.title : "a job offer"
    return viewer === "employer" ? `You: Offer sent · ${title}` : `${firstName(people.employer.name)} sent you a job offer`
  }
  const mine = (viewer === "employer") === (m.from === "employer")
  return `${mine ? "You: " : ""}${excerpt(m.body)}`
}

/** The first message a side hasn't read: the last `unread` messages from the other side. */
export function firstUnreadId(messages: ChatMessage[], viewer: Side, unread: number) {
  if (unread <= 0) return undefined
  const theirs = messages.filter((m) => m.from !== viewer)
  return theirs[Math.max(0, theirs.length - unread)]?.id
}

/**
 * Composer sizing for threads. On a phone the formatting toolbar would wrap to
 * two rows: keep Bold, Italic, Bulleted list and Undo/Redo, and show it only
 * while you're writing (the tools keep the focus, so it stays open while used).
 * The box starts one line tall below md and grows with the text up to 12rem.
 * (Toolbar children: 1 Bold, 2 Italic, 3 divider, 4 Heading, 5 Quote, 6 Code,
 * 7 Bulleted, 8 Numbered, 9 Indent, 10 Undo/Redo.)
 */
export const compactComposer = cn(
  "max-sm:[&_[role=toolbar]>:is(:nth-child(3),:nth-child(4),:nth-child(5),:nth-child(6),:nth-child(8),:nth-child(9))]:hidden",
  "max-md:[&:not(:focus-within)_[role=toolbar]]:hidden max-md:[&_textarea]:min-h-12 max-md:[&_textarea]:py-3 [&_textarea]:max-h-48",
)

/** Put the cursor in a thread's reply box, optionally starting the message. Never scrolls the page. */
export function focusComposer(scope: string, starter?: string) {
  const box = document.querySelector<HTMLTextAreaElement>(`${scope} [data-slot=message-composer] textarea`)
  if (!box) return
  box.focus({ preventScroll: true })
  if (starter && !box.value.trim()) document.execCommand("insertText", false, starter)
}

/** Scroll a thread (only its own viewport, never the window) so `el` is in view. */
export function scrollThreadTo(el: HTMLElement | null, align: "center" | "end" = "center") {
  const viewport = el?.closest<HTMLElement>("[data-slot=message-scroller-viewport]")
  if (!el || !viewport) return
  const top = el.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop
  const offset =
    el.offsetHeight >= viewport.clientHeight
      ? 0
      : align === "end"
        ? viewport.clientHeight - el.offsetHeight - 16
        : (viewport.clientHeight - el.offsetHeight) / 2
  viewport.scrollTo({ top: Math.max(0, top - offset), behavior: "smooth" })
}

/**
 * Inside a MessageScrollerProvider: when the thread grows after it opened (the
 * viewer sent a message, an offer, or answered one), bring the newest item up
 * to the END of the viewport — no blank space under it, and what it relates to
 * (the offer card above an accept) stays in view. Items taller than the view
 * align to their top instead.
 */
export function FollowNewMessages({ count, lastId }: { count: number; lastId?: string }) {
  const { scrollToMessage } = useMessageScroller()
  const prev = React.useRef(count)
  React.useEffect(() => {
    const grew = count > prev.current
    prev.current = count
    if (!grew || !lastId) return
    const frame = requestAnimationFrame(() => {
      const el = document.querySelector<HTMLElement>(`[data-message-id="${CSS.escape(lastId)}"]`)
      const viewport = el?.closest<HTMLElement>("[data-slot=message-scroller-viewport]")
      const tall = !!el && !!viewport && el.offsetHeight > viewport.clientHeight - 32
      scrollToMessage(lastId, { align: tall ? "start" : "end", behavior: "smooth", scrollMargin: tall ? 16 : 0 })
    })
    return () => cancelAnimationFrame(frame)
  }, [count, lastId, scrollToMessage])
  return null
}
