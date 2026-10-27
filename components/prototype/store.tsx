"use client"

import * as React from "react"
import { toast } from "sonner"

import { defaultOffer, defaultReplies, maria, type JobStatus } from "@/components/prototype/data"
import { findFlow, flows, pages, type Flow, type PageId, type Seed } from "@/components/prototype/flows"

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export type Plan = "free" | "pro" | "premium"

export type JobDraft = { title: string; salary: string; skill: string }

/** Same shape the docs job-search screens use, so they can share it. */
export type JobseekerData = {
  applied: Record<string, number>
  saved: Set<string>
  balance: number
}

export type JobseekerActions = {
  apply: (id: string, points: number) => void
  toggleSave: (id: string, title: string) => void
  /** Withdraw an application (points aren't refunded). */
  withdraw: (id: string) => void
}

/** Who's using the prototype — filled in by Sign up. */
export type People = {
  jobseeker: { name: string; email: string }
  employer: { name: string; company: string; email: string }
}

/** Why the employer is upgrading: decides plan copy and where payment returns to. */
export type UpgradeReason = "post" | "contact" | "account"

export type Side = "employer" | "worker"

export type ChatMessage = {
  id: string
  from: Side
  body: string
  /** Display time, e.g. "2 days ago" or "Just now". */
  time: string
  /** `offer` renders the offer card; `event` is a centered system line (e.g. "Maria accepted the offer"). */
  kind?: "text" | "offer" | "event"
  /** Offer messages: which offer (see `Offer.no`). Only the latest offer is live; older ones are closed. */
  offerNo?: number
  /** Event messages: what happened, so pages can word it for their side and plan. */
  event?: "accepted" | "declined" | "withdrawn"
}

export type Offer = {
  /** 1 for the first offer, 2 after a withdraw/decline and a new offer… */
  no: number
  title: string
  pay: string
  hours: string
  start: string
  note: string
  status: "pending" | "accepted" | "declined" | "withdrawn"
}

/** The one conversation both sides of the prototype share: John (employer) ↔ Maria (worker). */
export type Conversation = {
  messages: ChatMessage[]
  /** Unread messages for each side. */
  unread: Record<Side, number>
  offer: Offer | null
}

export type InboxMeta = { pinned?: boolean; labels?: InboxLabel[]; archived?: boolean }

/** Same labels as the inbox screen. */
export type InboxLabel = "Follow up" | "Waiting for response"

export type ChatActions = {
  /** Append a message; the other side gets an unread. */
  send: (from: Side, body: string) => void
  markRead: (side: Side) => void
  sendOffer: (offer: Omit<Offer, "status" | "no">) => void
  /** Maria accepts or declines; an optional note is added as her message. */
  respondToOffer: (accept: boolean, note?: string) => void
  withdrawOffer: () => void
  /** Read state of the inbox fixtures (conversations other than John ↔ Maria). */
  setOtherUnread: (side: Side, id: string, unread: boolean) => void
  /** Pin, label or archive a conversation in John's inbox (the thread panel and the inbox rows share it). */
  setInboxMeta: (id: string, patch: InboxMeta) => void
}

type Location = { flowId: string; stepIndex: number }

type ProtoState = {
  location: Location
  variations: Partial<Record<PageId, string>>
  states: Partial<Record<PageId, string>>
  plan: Plan
  job: JobDraft
  /** Where the employer's job post is in its life (drives cards and counts). */
  jobStatus: JobStatus | "none"
  /** The last job the jobseeker opened or applied to (drives Job post / Application sent). */
  jobId: string
  jobseeker: JobseekerData
  people: People
  upgrade: { reason: UpgradeReason; returnTo: Location | null }
  conversation: Conversation
  /** Unread fixture conversations in each inbox, by id (employer inbox rows / worker thread keys). */
  otherUnread: Record<Side, string[]>
  /** A jobseeker who just signed up: no applications, no messages, a full 12 points. */
  freshJobseeker: boolean
  /** Pin, labels and archive per inbox conversation id ("maria", "m1"…), shared by the inbox rows and the thread. */
  inboxMeta: Record<string, InboxMeta>
  /** The employer is a brand-new account (sign-up and first-post flows) rather than one with history. */
  employerNew: boolean
  /** John closed the main job post (after hiring). */
  postClosed: boolean
  /** Maria's data while a new jobseeker is signed up. */
  mariaStash: { jobseeker: JobseekerData; person: People["jobseeker"] } | null
}

export type Proto = {
  /** False until the URL has been read (first client render). */
  ready: boolean
  flow: Flow
  stepIndex: number
  page: PageId
  /** Current layout variation key for a page (defaults to its first option). */
  variation: (page?: PageId) => string
  setVariation: (key: string, page?: PageId) => void
  /** Current data state key for a page (defaults to the step's state, then the first option). */
  pageState: (page?: PageId) => string
  setPageState: (key: string, page?: PageId) => void
  /** Jump to a step of a flow (control panel). Applies the step's demo state and the flow's plan. */
  goTo: (flowId: string, stepIndex: number) => void
  /**
   * Follow a link to a page: stays in the current flow when the page is in it,
   * otherwise switches to the first flow that has it. Shows live data (e.g.
   * what's actually saved), not a step's demo state, unless `state` is given.
   */
  navigate: (page: PageId, opts?: { state?: string }) => void
  /** The page's main forward action: next step of the flow, or `fallback` when the flow is done. */
  proceed: (fallback?: PageId) => void
  back: () => void
  hasNext: boolean
  hasPrev: boolean
  plan: Plan
  setPlan: (plan: Plan) => void
  job: JobDraft
  setJob: (job: JobDraft) => void
  jobStatus: JobStatus | "none"
  setJobStatus: (status: JobStatus | "none") => void
  jobId: string
  setJobId: (id: string) => void
  jobseeker: JobseekerData
  jobseekerActions: JobseekerActions
  people: People
  setPeople: (patch: { jobseeker?: Partial<People["jobseeker"]>; employer?: Partial<People["employer"]> }) => void
  /** Current upgrade: why, and where to go back to afterwards. */
  upgrade: ProtoState["upgrade"]
  /** Open Choose a plan for `reason`; returns to the current page after payment (except when posting). */
  startUpgrade: (reason: UpgradeReason) => void
  /** Leave the upgrade without paying (Back / "Not now"). */
  cancelUpgrade: () => void
  /** Payment succeeded: set the plan, then return or continue the flow. */
  finishUpgrade: (plan: Plan) => void
  conversation: Conversation
  chat: ChatActions
  /** Maria accepted an offer. */
  hired: boolean
  /**
   * Whether John's inbox has Maria's conversation: only once the job is active
   * (applications came in) or they've already talked. Before that, hide her row.
   */
  threadVisible: boolean
  otherUnread: Record<Side, string[]>
  /** Unread conversations per side — the sidebar badge, the header badge and the dashboard all use this. */
  inboxUnread: Record<Side, number>
  inboxMeta: Record<string, InboxMeta>
  /** A brand-new employer account (sign-up / first-post flows), not one with history. */
  employerNew: boolean
  /** John closed the main job post after hiring (dashboards, applications and the thread read it). */
  postClosed: boolean
  setPostClosed: (closed: boolean) => void
  /** A new single-job employer whose post has no applications yet: the inbox is empty (no fixtures, no Maria). */
  employerFresh: boolean
  /**
   * True from the jobseeker sign-up flow until you pick another flow in the panel:
   * pages hide Maria's history (applications, messages) and the balance is a full 12.
   */
  freshJobseeker: boolean
  reset: () => void
}

const defaultJob: JobDraft = { title: "Social Media Manager", salary: "$1,000/mo", skill: "Social Media Marketing" }

const defaultPeople: People = {
  jobseeker: { name: "Maria Santos", email: "maria.santos@example.com" },
  employer: { name: "John Carter", company: "Brightlane Studio", email: "john@brightlanestudio.com" },
}

let msgId = 0
const nextId = () => `m${++msgId}`

/** Maria's application is the first message; John hasn't opened it. */
const initialConversation = (job: string): Conversation => ({
  messages: [{ id: "application", from: "worker", body: maria.coverLetter(job), time: maria.appliedAt }],
  unread: { employer: 1, worker: 0 },
  offer: null,
})

const initialState = (): ProtoState => ({
  location: { flowId: flows[0].id, stepIndex: 0 },
  variations: {},
  states: {},
  plan: "free",
  job: defaultJob,
  jobStatus: "active",
  jobId: "j5",
  // 12 points a month. Spent in September before the session: j7 (2 points) and
  // the Brightlane application (5 points, a My applications fixture) — 5 left.
  jobseeker: { applied: { j7: 2 }, saved: new Set(), balance: 5 },
  people: defaultPeople,
  upgrade: { reason: "account", returnTo: null },
  conversation: initialConversation(defaultJob.title),
  otherUnread: { employer: ["m1", "m2"], worker: ["safety"] },
  freshJobseeker: false,
  mariaStash: null,
  inboxMeta: {},
  employerNew: false,
  postClosed: false,
})

/** Who signs up in the jobseeker sign-up flow until they type their own name. */
const newJobseeker = { name: "Rosa Dela Cruz", email: "rosa.delacruz@example.com" }

/** A brand-new jobseeker account. */
const freshJobseekerData = (): JobseekerData => ({ applied: {}, saved: new Set(), balance: 12 })

/* -------------------------------------------------------------------------- */
/* Conversation updates (pure, so seeds and actions share them)               */
/* -------------------------------------------------------------------------- */

const other = (side: Side): Side => (side === "employer" ? "worker" : "employer")

function addMessage(c: Conversation, m: Omit<ChatMessage, "id">, unreadFor?: Side): Conversation {
  return {
    ...c,
    messages: [...c.messages, { ...m, id: nextId() }],
    // Whoever writes has read the thread; the other side gets an unread.
    unread: { ...c.unread, [m.from]: 0, ...(unreadFor ? { [unreadFor]: c.unread[unreadFor] + 1 } : {}) },
  }
}

function withOffer(c: Conversation, offer: Omit<Offer, "status" | "no">): Conversation {
  const no = (c.offer?.no ?? 0) + 1
  const next = addMessage(c, { from: "employer", body: `Job offer: ${offer.title}`, time: "Just now", kind: "offer", offerNo: no }, "worker")
  return { ...next, offer: { ...offer, no, status: "pending" } }
}

function answerOffer(c: Conversation, accept: boolean, people: People, note?: string): Conversation {
  if (c.offer?.status !== "pending") return c
  const worker = firstName(people.jobseeker.name)
  const event = accept ? "accepted" : "declined"
  let next = addMessage(c, { from: "worker", body: `${worker} ${event} the offer`, time: "Just now", kind: "event", event }, "employer")
  if (note?.trim()) next = addMessage(next, { from: "worker", body: note.trim(), time: "Just now" }, "employer")
  return { ...next, offer: { ...c.offer, status: event } }
}

const firstName = (name: string) => name.split(" ")[0] || name

function withdraw(c: Conversation, people: People): Conversation {
  if (c.offer?.status !== "pending") return c
  const john = firstName(people.employer.name)
  const next = addMessage(c, { from: "employer", body: `${john} withdrew the offer`, time: "Just now", kind: "event", event: "withdrawn" }, "worker")
  return { ...next, offer: { ...c.offer, status: "withdrawn" } }
}

/**
 * Fill in the conversation a step needs when it's opened directly. Each seed
 * implies the earlier ones. It only ever appends: an outcome you chose (an
 * accepted, declined or withdrawn offer) is never rewritten. A hire is final,
 * so offer seeds don't touch an accepted offer.
 */
function applySeed(s: ProtoState, seed: Seed): ProtoState {
  const john = firstName(s.people.employer.name)
  // The conversation is always Maria's, even while a new jobseeker is signed up.
  const maria = firstName((s.freshJobseeker ? s.mariaStash?.person ?? defaultPeople.jobseeker : s.people.jobseeker).name)
  let c = s.conversation
  // After anything written in this session, seeded messages are "Just now" too, so the order reads right.
  const live = () => c.messages.some((m) => m.time === "Just now")
  const said = (from: Side) => c.messages.some((m) => m.from === from && m.id !== "application" && (m.kind ?? "text") === "text")
  const cannedJohn = defaultReplies.employer(s.job.title, maria, john)
  if (!said("employer"))
    c = addMessage(c, { from: "employer", body: cannedJohn, time: live() ? "Just now" : "Yesterday, 6:02 PM" }, "worker")
  if (seed !== "employer-replied" && !said("worker")) {
    // Answer John's actual message: the canned reply only fits the canned question.
    const answersCanned = c.messages.some((m) => m.from === "employer" && m.body === cannedJohn)
    const body = answersCanned ? defaultReplies.worker(maria, john) : defaultReplies.workerGeneric(maria, john)
    c = addMessage(c, { from: "worker", body, time: live() ? "Just now" : "Today, 8:40 AM" }, "employer")
  }
  const status = c.offer?.status
  if (seed !== "employer-replied" && seed !== "worker-replied" && status !== "accepted") {
    const target = seed === "offer-pending" ? "pending" : seed === "offer-accepted" ? "accepted" : seed === "offer-withdrawn" ? "withdrawn" : "declined"
    if (status !== target) {
      if (status !== "pending") c = withOffer(c, defaultOffer(s.job.title, s.job.salary))
      if (target === "accepted") c = answerOffer(c, true, s.people)
      if (target === "declined") c = answerOffer(c, false, s.people, defaultReplies.declined(john))
      if (target === "withdrawn") c = withdraw(c, s.people)
    }
  }
  return c === s.conversation ? s : { ...s, conversation: c }
}

/** Data state a page should show when reached by a link (live data, not a demo step). */
function liveState(page: PageId, s: ProtoState): string | undefined {
  switch (page) {
    case "employer-dashboard":
      return s.jobStatus === "none" ? "new" : s.jobStatus === "active" ? "active" : s.jobStatus
    case "applications":
      return s.jobStatus === "active" ? "filled" : "empty"
    case "saved-jobs":
    case "hired-workers":
      return "auto"
    case "job-post":
      return "open"
    case "post-job":
      return "default"
    case "checkout":
      return "form"
    case "login":
      return "default"
    case "worker-inbox":
      return s.freshJobseeker ? "empty" : "filled"
    case "my-applications":
      // Maria's past applications (fixtures) are always listed; a new account has none.
      return s.freshJobseeker && !Object.keys(s.jobseeker.applied).length ? "empty" : "filled"
    default:
      return undefined
  }
}

/* -------------------------------------------------------------------------- */
/* URL sync: ?flow=post-free&step=2&plan=pro&v=applications:b&s=empty         */
/* -------------------------------------------------------------------------- */

type UrlState = { location: Location; variations: Partial<Record<PageId, string>>; plan?: Plan; state?: string }

function readUrl(): UrlState {
  const q = new URLSearchParams(window.location.search)
  const flow = findFlow(q.get("flow"))
  const n = Number(q.get("step") ?? 1)
  const step = Number.isFinite(n) ? Math.min(Math.max(Math.trunc(n) - 1, 0), flow.steps.length - 1) : 0
  const variations: Partial<Record<PageId, string>> = {}
  for (const pair of (q.get("v") ?? "").split(",").filter(Boolean)) {
    const [page, key] = pair.split(":")
    if (page in pages && pages[page as PageId].variations?.some((o) => o.key === key)) {
      variations[page as PageId] = key
    }
  }
  const planParam = q.get("plan")
  const plan = planParam === "free" || planParam === "pro" || planParam === "premium" ? planParam : undefined
  const pageId = flow.steps[step].page
  const stateParam = q.get("s") ?? undefined
  const state = pages[pageId].states?.some((o) => o.key === stateParam) ? stateParam : undefined
  return { location: { flowId: flow.id, stepIndex: step }, variations, plan, state }
}

function writeUrl(s: ProtoState, mode: "push" | "replace") {
  const flow = findFlow(s.location.flowId)
  const page = flow.steps[s.location.stepIndex].page
  const q = new URLSearchParams()
  q.set("flow", flow.id)
  q.set("step", String(s.location.stepIndex + 1))
  if (pages[page].audience === "employer") q.set("plan", s.plan)
  const v = Object.entries(s.variations)
    .map(([p, k]) => `${p}:${k}`)
    .join(",")
  if (v) q.set("v", v)
  const state = s.states[page]
  if (state && pages[page].states) q.set("s", state)
  const url = `${window.location.pathname}?${q.toString()}`
  if (url === `${window.location.pathname}${window.location.search}`) return
  window.history[mode === "push" ? "pushState" : "replaceState"]({}, "", url)
}

/* -------------------------------------------------------------------------- */
/* Provider                                                                   */
/* -------------------------------------------------------------------------- */

const ProtoContext = React.createContext<Proto | null>(null)

/** Open a step and apply its demo data state (panel / flow navigation). */
/**
 * Open a step and apply its demo state. `viaPanel` is true for the control
 * panel, the URL and history; in-page "next" buttons (`proceed`) pass false,
 * so they never change the plan or who the jobseeker is behind the user's back.
 */
function enterStep(s: ProtoState, loc: Location, viaPanel = true): ProtoState {
  const step = findFlow(loc.flowId).steps[loc.stepIndex]
  const flow = findFlow(loc.flowId)
  const changingFlow = loc.flowId !== s.location.flowId
  const states = step.state ? { ...s.states, [step.page]: step.state } : s.states
  // Entering a flow starts its own upgrade story (why the plan page shows, nowhere to return to);
  // an upgrade flow opened directly keeps its reason.
  const reason = flowUpgradeReason[loc.flowId]
  const upgrade =
    viaPanel && changingFlow
      ? { reason: reason ?? "account", returnTo: null }
      : reason && !s.upgrade.returnTo
        ? { ...s.upgrade, reason }
        : s.upgrade
  let next: ProtoState = { ...s, location: loc, states, upgrade }
  if (viaPanel) {
    // A step can pin the plan it's about (e.g. "Live immediately" is on Pro). A paid
    // step keeps whichever paid plan you're on (e.g. Premium after paying for it).
    const plan = step.plan ?? (changingFlow ? flow.plan : undefined)
    if (plan && !(plan !== "free" && s.plan !== "free")) next = { ...next, plan }
    // New-employer flows show a brand-new account; other employer flows an established one.
    if (changingFlow && flow.steps.some((st) => pages[st.page].audience === "employer"))
      next = { ...next, employerNew: newEmployerFlows.includes(loc.flowId) }
    // Any panel step outside the sign-up flow is Maria again.
    next = leaveFresh(next, loc)
  }
  const jobStatus = step.jobStatus ?? flow.jobStatus
  if (jobStatus) next = { ...next, jobStatus }
  next = enterFresh(next, loc)
  return step.seed ? applySeed(next, step.seed) : next
}

const newEmployerFlows = ["signup-employer", "post-free", "post-upgrade"]

/**
 * The jobseeker sign-up flow is a new person (however you got there). Maria's
 * data is set aside and comes back when you pick another flow in the panel —
 * following links (e.g. from the new account's job board) keeps the new person.
 */
function enterFresh(s: ProtoState, loc: Location): ProtoState {
  if (loc.flowId !== "signup-jobseeker" || s.freshJobseeker) return s
  const isMaria = s.people.jobseeker.email === defaultPeople.jobseeker.email
  return {
    ...s,
    freshJobseeker: true,
    // Maria's data is what's in the store; her name may already be replaced by someone who just signed up.
    mariaStash: { jobseeker: s.jobseeker, person: defaultPeople.jobseeker },
    jobseeker: freshJobseekerData(),
    people: { ...s.people, jobseeker: isMaria ? newJobseeker : s.people.jobseeker },
  }
}

function leaveFresh(s: ProtoState, loc: Location): ProtoState {
  if (loc.flowId === "signup-jobseeker" || !s.freshJobseeker) return s
  const stash = s.mariaStash ?? { jobseeker: initialState().jobseeker, person: defaultPeople.jobseeker }
  return { ...s, freshJobseeker: false, mariaStash: null, jobseeker: stash.jobseeker, people: { ...s.people, jobseeker: stash.person } }
}

const flowUpgradeReason: Record<string, UpgradeReason> = { "post-upgrade": "post", "find-talent": "contact" }

/** Flow a link lands in when the current flow doesn't have the page (instead of the first flow that does). */
const preferredFlow: Partial<Record<PageId, string>> = {
  "employer-dashboard": "review-applications",
  applications: "review-applications",
  "worker-profile": "review-applications",
  "employer-inbox": "inbox",
  "message-thread": "inbox",
  "hired-workers": "offer-hire",
  "worker-inbox": "jobseeker-inbox",
  "worker-thread": "jobseeker-inbox",
  "job-search": "find-apply",
  "job-post": "find-apply",
  "my-applications": "find-apply",
  "saved-jobs": "save-jobs",
  "post-job": "post-free",
}

/** Where `target` lives: next occurrence in the current flow, any occurrence, then another flow. */
function locate(target: PageId, current: Location, preferFlowId?: string, state?: string): Location | null {
  const flow = findFlow(current.flowId)
  const is = (st: { page: PageId; state?: string }, exact: boolean) => st.page === target && (!exact || (!!state && st.state === state))
  const forwardIn = (f: Flow, exact: boolean) => f.steps.findIndex((st, i) => i > current.stepIndex && is(st, exact))
  const anyIn = (f: Flow, exact: boolean) => f.steps.findIndex((st) => is(st, exact))
  const at = (f: Flow, i: number) => (i >= 0 ? { flowId: f.id, stepIndex: i } : null)
  if (preferFlowId && preferFlowId !== flow.id) {
    const f = findFlow(preferFlowId)
    const hit = at(f, anyIn(f, true)) ?? at(f, anyIn(f, false))
    if (hit) return hit
  }
  // Same data state first (so the panel's step matches the page), then any step with the page.
  const preferred = preferredFlow[target] ? findFlow(preferredFlow[target]) : null
  const others = flows.filter((f) => f.id !== flow.id && f.id !== preferred?.id)
  for (const exact of state ? [true, false] : [false]) {
    const hit =
      at(flow, forwardIn(flow, exact)) ??
      at(flow, anyIn(flow, exact)) ??
      (preferred && preferred.id !== flow.id ? at(preferred, anyIn(preferred, exact)) : null) ??
      others.map((f) => at(f, anyIn(f, exact))).find(Boolean) ??
      null
    if (hit) return hit
  }
  return null
}

export function ProtoProvider({ children }: { children: React.ReactNode }) {
  const [s, setS] = React.useState<ProtoState>(initialState)
  // State (not a ref) so the URL writer waits for the render that has the URL's state.
  const [ready, setReady] = React.useState(false)
  const pushNext = React.useRef(false)

  // Read the URL once on mount (client only, avoids a hydration mismatch).
  React.useEffect(() => {
    const apply = (prev: ProtoState, u: UrlState, first: boolean): ProtoState => {
      let next = enterStep({ ...prev, variations: first ? u.variations : { ...prev.variations, ...u.variations } }, u.location)
      const flowPlan = findFlow(u.location.flowId).plan
      if (u.plan) next = { ...next, plan: u.plan }
      else if (first && flowPlan && !findFlow(u.location.flowId).steps[u.location.stepIndex].plan) next = { ...next, plan: flowPlan }
      if (u.state) next = { ...next, states: { ...next.states, [findFlow(u.location.flowId).steps[u.location.stepIndex].page]: u.state } }
      return next
    }
    setS((prev) => apply(prev, readUrl(), true))
    setReady(true)
    // History moves replay the URL's step but never swap who the jobseeker is.
    const onPop = () =>
      setS((prev) => {
        const next = apply(prev, readUrl(), false)
        return { ...next, freshJobseeker: prev.freshJobseeker, mariaStash: prev.mariaStash, jobseeker: prev.jobseeker, people: { ...next.people, jobseeker: prev.people.jobseeker } }
      })
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [])

  React.useEffect(() => {
    if (!ready) return
    writeUrl(s, pushNext.current ? "push" : "replace")
    pushNext.current = false
  }, [s, ready])

  const flow = findFlow(s.location.flowId)
  const stepIndex = Math.min(s.location.stepIndex, flow.steps.length - 1)
  const page = flow.steps[stepIndex].page

  /** Change location. `demo` applies the step's demo state; otherwise live data decides. */
  const move = React.useCallback((loc: Location, mode: "panel" | "demo" | "live", state?: string) => {
    pushNext.current = true
    setS((prev) => {
      const target = findFlow(loc.flowId).steps[loc.stepIndex].page
      if (mode !== "live") return enterStep(prev, loc, mode === "panel")
      const base = enterFresh(prev, loc)
      const st = state ?? liveState(target, base)
      return { ...base, location: loc, states: st ? { ...base.states, [target]: st } : base.states }
    })
    window.scrollTo({ top: 0 })
  }, [])

  // John's inbox: nothing on a brand-new account; Maria's thread only once applications came in.
  const threadVisible =
    s.jobStatus === "active" || s.conversation.messages.some((m) => m.id !== "application")
  // A new employer with one job post that isn't getting applications yet (no post, in review, or
  // just live) has an empty inbox. "Needs changes" is the Pro edge case with other live posts.
  // A new employer (sign-up / first-post flows) whose single post isn't getting applications yet
  // has an empty inbox. On Free a sent-back post is the only one, so nobody has applied either.
  const freshEmployer =
    (s.employerNew && s.jobStatus !== "active") ||
    (s.jobStatus === "needs-changes" && s.plan === "free") ||
    (page === "employer-dashboard" && (s.states[page] ?? "new") === "new")
  const workerEmpty = s.freshJobseeker || (page === "worker-inbox" && s.states[page] === "empty")
  // Counted in conversations (not messages), like the inbox lists.
  const inboxUnread: Record<Side, number> = {
    // Archived conversations don't count (the inbox folder doesn't show them either).
    employer: freshEmployer
      ? 0
      : s.otherUnread.employer.filter((id) => !s.inboxMeta[id]?.archived).length +
        (threadVisible && s.conversation.unread.employer > 0 && !s.inboxMeta.maria?.archived ? 1 : 0),
    worker: workerEmpty ? 0 : s.otherUnread.worker.length + (s.conversation.unread.worker > 0 ? 1 : 0),
  }

  const value = React.useMemo<Proto>(() => {
    const here: Location = { flowId: flow.id, stepIndex }
    const navigate: Proto["navigate"] = (target, opts) => {
      const loc = locate(target, here, undefined, opts?.state ?? liveState(target, s))
      if (loc) move(loc, "live", opts?.state)
    }
    const proceed: Proto["proceed"] = (fallback) => {
      if (stepIndex < flow.steps.length - 1) move({ flowId: flow.id, stepIndex: stepIndex + 1 }, "demo")
      else if (fallback) navigate(fallback)
    }
    return {
      ready,
      flow,
      stepIndex,
      page,
      variation: (p = page) => s.variations[p] ?? pages[p].variations?.[0]?.key ?? "",
      setVariation: (key, p = page) => {
        pushNext.current = false
        setS((prev) => ({ ...prev, variations: { ...prev.variations, [p]: key } }))
      },
      pageState: (p = page) => s.states[p] ?? pages[p].states?.[0]?.key ?? "",
      setPageState: (key, p = page) => setS((prev) => ({ ...prev, states: { ...prev.states, [p]: key } })),
      goTo: (flowId, i) => {
        const target = findFlow(flowId)
        if (flowId !== flow.id && target.plan) setS((prev) => ({ ...prev, plan: target.plan! }))
        move({ flowId, stepIndex: i }, "panel")
      },
      navigate,
      proceed,
      back: () => {
        if (stepIndex > 0) move({ flowId: flow.id, stepIndex: stepIndex - 1 }, "panel")
      },
      hasNext: stepIndex < flow.steps.length - 1,
      hasPrev: stepIndex > 0,
      plan: s.plan,
      setPlan: (plan) => setS((prev) => ({ ...prev, plan })),
      job: s.job,
      setJob: (job) => setS((prev) => ({ ...prev, job })),
      jobStatus: s.jobStatus,
      setJobStatus: (jobStatus) => setS((prev) => ({ ...prev, jobStatus })),
      jobId: s.jobId,
      setJobId: (jobId) => setS((prev) => ({ ...prev, jobId })),
      jobseeker: s.jobseeker,
      jobseekerActions: {
        apply: (id, points) =>
          setS((prev) => ({
            ...prev,
            jobId: id,
            jobseeker: {
              ...prev.jobseeker,
              applied: { ...prev.jobseeker.applied, [id]: points },
              balance: prev.jobseeker.balance - points,
            },
          })),
        toggleSave: (id, title) => {
          const wasSaved = s.jobseeker.saved.has(id)
          setS((prev) => {
            const saved = new Set(prev.jobseeker.saved)
            if (saved.has(id)) saved.delete(id)
            else saved.add(id)
            return { ...prev, jobseeker: { ...prev.jobseeker, saved } }
          })
          const resave = () =>
            setS((prev) => ({ ...prev, jobseeker: { ...prev.jobseeker, saved: new Set(prev.jobseeker.saved).add(id) } }))
          if (wasSaved) toast(`Removed “${title}” from saved jobs`, { action: { label: "Undo", onClick: resave } })
          else toast.success(`Saved “${title}”`)
        },
        withdraw: (id) =>
          setS((prev) => {
            const applied = { ...prev.jobseeker.applied }
            delete applied[id]
            return { ...prev, jobseeker: { ...prev.jobseeker, applied } }
          }),
      },
      people: s.people,
      setPeople: (patch) =>
        setS((prev) => ({
          ...prev,
          people: {
            jobseeker: { ...prev.people.jobseeker, ...patch.jobseeker },
            employer: { ...prev.people.employer, ...patch.employer },
          },
        })),
      upgrade: s.upgrade,
      startUpgrade: (reason) => {
        // Posting continues the post-upgrade flow; contact/account upgrades come back here.
        const inUpgradeFlow = flow.steps.some((st) => st.page === "choose-plan")
        const returnTo = reason === "post" || inUpgradeFlow ? null : here
        setS((prev) => ({ ...prev, upgrade: { reason, returnTo } }))
        const loc = locate("choose-plan", here, reason === "post" ? "post-upgrade" : inUpgradeFlow ? undefined : "find-talent")
        if (loc) move(loc, "live")
      },
      cancelUpgrade: () => {
        const back = s.upgrade.returnTo
        setS((prev) => ({ ...prev, upgrade: { ...prev.upgrade, returnTo: null } }))
        if (back) move(back, "live")
        else if (stepIndex > 0) move({ flowId: flow.id, stepIndex: stepIndex - 1 }, "demo")
        else navigate("employer-dashboard")
      },
      finishUpgrade: (plan) => {
        const back = s.upgrade.returnTo
        const reason = s.upgrade.reason
        setS((prev) => ({
          ...prev,
          plan,
          upgrade: { ...prev.upgrade, returnTo: null },
          jobStatus: reason === "post" ? "live" : prev.jobStatus,
        }))
        const target: PageId = reason === "post" ? "job-live" : reason === "contact" ? "message-thread" : "employer-dashboard"
        if (back) move(back, "live")
        else if (flow.steps[stepIndex + 1]?.page === target) proceed()
        else navigate(target)
      },
      conversation: s.conversation,
      hired: s.conversation.offer?.status === "accepted",
      threadVisible,
      otherUnread: s.otherUnread,
      inboxUnread,
      freshJobseeker: s.freshJobseeker,
      employerFresh: freshEmployer,
      inboxMeta: s.inboxMeta,
      employerNew: s.employerNew,
      postClosed: s.postClosed,
      setPostClosed: (postClosed) => setS((prev) => ({ ...prev, postClosed })),
      chat: {
        send: (from, body) =>
          setS((prev) => ({
            ...prev,
            conversation: addMessage(prev.conversation, { from, body, time: "Just now" }, other(from)),
          })),
        markRead: (side) =>
          setS((prev) =>
            prev.conversation.unread[side] === 0
              ? prev
              : { ...prev, conversation: { ...prev.conversation, unread: { ...prev.conversation.unread, [side]: 0 } } },
          ),
        sendOffer: (offer) =>
          setS((prev) => (prev.conversation.offer?.status === "pending" || prev.conversation.offer?.status === "accepted"
            ? prev
            : { ...prev, conversation: withOffer(prev.conversation, offer) })),
        respondToOffer: (accept, note) =>
          setS((prev) => ({ ...prev, conversation: answerOffer(prev.conversation, accept, prev.people, note) })),
        setOtherUnread: (side, id, unread) =>
          setS((prev) => {
            const ids = prev.otherUnread[side].filter((x) => x !== id)
            return { ...prev, otherUnread: { ...prev.otherUnread, [side]: unread ? [...ids, id] : ids } }
          }),
        setInboxMeta: (id, patch) =>
          setS((prev) => ({ ...prev, inboxMeta: { ...prev.inboxMeta, [id]: { ...prev.inboxMeta[id], ...patch } } })),
        withdrawOffer: () => setS((prev) => ({ ...prev, conversation: withdraw(prev.conversation, prev.people) })),
      },
      reset: () => {
        pushNext.current = true
        setS((prev) => {
          const plan = findFlow(prev.location.flowId).plan ?? "free"
          return enterStep({ ...initialState(), plan, variations: prev.variations }, prev.location)
        })
        try {
          sessionStorage.removeItem("ojph-proto-pending-plan")
        } catch {}
        toast("Prototype data reset")
      },
    }
  }, [s, ready, flow, stepIndex, page, move])

  return <ProtoContext.Provider value={value}>{children}</ProtoContext.Provider>
}

export function useProto(): Proto {
  const ctx = React.useContext(ProtoContext)
  if (!ctx) throw new Error("useProto must be used inside <ProtoProvider>")
  return ctx
}
