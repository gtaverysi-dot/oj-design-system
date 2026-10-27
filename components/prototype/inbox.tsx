"use client"

import type { InboxMessage } from "@/components/docs/screens/employer-inbox"
import { maria } from "@/components/prototype/data"
import { listTime } from "@/components/prototype/format"
import { HiringBadge, hiringStatus, previewText } from "@/components/prototype/offer"
import type { Proto } from "@/components/prototype/store"

/* John's inbox, shared by the Inbox page and both dashboards so they never disagree. */

/**
 * John's other conversations, dated for the prototype's "now" (Sep 29, 9:12 AM).
 * Joshua, Kristine and Angela are the applicants on Applications (same apply
 * points and times, same job). Read state comes from `p.otherUnread.employer`
 * (m1 and m2 start unread). `ago` (minutes) sorts newest first.
 */
export const inboxFixtures: (Omit<InboxMessage, "unread"> & { ago: number })[] = [
  { id: "m0", name: "OnlineJobs.ph", system: true, preview: "Your account is limited to receiving 15 applications per job post.", time: "Sep 25", ago: 4 * 1440 + 600, labels: [], pinned: false, archived: false },
  { id: "m1", name: "Joshua Reyes", job: "smm", applications: 5, preview: "I manage organic and paid social for a Sydney café group and a US fitness coach, and I send a short report every Friday.", time: "8:12 AM", ago: 60, labels: [], pinned: false, archived: false },
  { id: "m2", name: "Kristine Bautista", job: "smm", applications: 4, preview: "Captions, carousels and newsletters are my strongest skill. I also shoot and edit short Reels in CapCut.", time: "6:12 AM", ago: 180, labels: [], pinned: false, archived: false },
  { id: "m3", name: "Angela Cruz", job: "smm", applications: 3, preview: "I moderate a 40,000-member Facebook group for a UK skincare brand and run their Instagram.", time: "Yesterday", ago: 1440, labels: [], pinned: true, archived: false },
  { id: "m4", name: "Paolo Santos", job: "support", applications: 2, preview: "Thanks for considering me. I’ve answered Zendesk tickets for a US online store for three years.", time: "Sep 26", ago: 3 * 1440, labels: ["Waiting for response"], pinned: false, archived: false },
  { id: "m5", name: "Rhea Gonzales", job: "books", applications: 3, preview: "I reconcile Xero every week for two Australian cafés and send month-end reports by the 5th.", time: "Sep 24", ago: 5 * 1440, labels: ["Follow up"], pinned: false, archived: false },
  { id: "m6", name: "Carmela Diaz", job: "support", applications: 1, preview: "Following up on my application — happy to answer three sample tickets as a paid test.", time: "Sep 22", ago: 7 * 1440, labels: [], pinned: false, archived: false },
  { id: "m7", name: "Bea Mercado", job: "books", applications: 1, preview: "Is this role open to part-time? I can do 20 hours a week.", time: "Sep 18", ago: 11 * 1440, labels: [], pinned: false, archived: true },
]

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

/**
 * Minutes before "now" (Sep 29, 9:12 AM) for a thread time ("Just now", "Today, 8:40 AM",
 * "Yesterday, 6:02 PM", "Sep 27, 4:05 PM") or a list time ("8:40 AM", "Yesterday", "Aug 26").
 * Sorts any list newest first.
 */
export function minutesAgo(time: string) {
  if (/just now/i.test(time)) return 0
  const now = Date.UTC(2026, 8, 29, 9, 12)
  const clock = time.match(/(\d+):(\d+) (AM|PM)/)
  const h = clock ? (Number(clock[1]) % 12) + (clock[3] === "PM" ? 12 : 0) : 0
  const min = clock ? Number(clock[2]) : 0
  const dated = time.match(/^([A-Z][a-z]{2}) (\d{1,2})/)
  const month = dated ? months.indexOf(dated[1]) : -1
  const day = month >= 0 ? Number(dated![2]) : /^Yesterday/.test(time) ? 28 : 29
  // A list time without a clock ("Yesterday", "Sep 27") sorts as the end of that day.
  const at = Date.UTC(2026, month >= 0 ? month : 8, day, clock ? h : 23, clock ? min : 59)
  return Math.max(0, Math.round((now - at) / 60000))
}

/** John's inbox, newest first: Maria's live conversation (once visible) and the fixtures. Empty for a new employer. */
export function inboxRows(p: Proto): (InboxMessage & { ago: number })[] {
  if (p.employerFresh) return []
  const c = p.conversation
  const last = c.messages[c.messages.length - 1]
  const status = hiringStatus(c)
  const rows = inboxFixtures
    // The 15-application limit only applies to free accounts.
    .filter((m) => m.id !== "m0" || p.plan === "free")
    .map((m) => ({ ...m, ...p.inboxMeta[m.id], unread: p.otherUnread.employer.includes(m.id) }))
  // Like every row: an unread dot, no message count. Unpinned and unlabelled, as in the thread.
  const mariaRow = {
    id: "maria",
    name: maria.name,
    job: "smm",
    applications: maria.applyPoints,
    // A hired worker is named on Free too ("Maria accepted your offer").
    preview: previewText(last, "employer", p.people, p.hired ? "pro" : p.plan, c.offer),
    time: listTime(last.time),
    ago: minutesAgo(last.time),
    labels: [],
    unread: c.unread.employer > 0,
    extraBadges: status && status !== "messaged" ? <HiringBadge status={status} /> : undefined,
    pinned: false,
    archived: false,
    ...p.inboxMeta.maria,
  }
  return (p.threadVisible ? [mariaRow, ...rows] : rows).sort((a, b) => a.ago - b.ago)
}

