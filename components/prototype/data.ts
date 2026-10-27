/**
 * Shared prototype facts. Every page reads these so the same job, person and
 * date never disagree between screens.
 */

/** "Today" in the prototype — the job seed in docs/screens/job-search.tsx is dated around it. */
export const TODAY = { iso: "2026-09-29", label: "Sep 29, 2026", time: "9:12 AM" }

/**
 * The employer's job post at each point in its life. Pages pick the record
 * for `p.jobStatus` instead of inventing their own numbers.
 */
export const jobStats = {
  "in-review": { applicants: 0, newApplicants: 0, hits: 0, posted: "Submitted today" },
  /** Review sent it back; workers can't see it. */
  "needs-changes": { applicants: 0, newApplicants: 0, hits: 0, posted: "Sent back for changes" },
  /** Just went live (approved or paid). */
  live: { applicants: 0, newApplicants: 0, hits: 12, posted: "Posted today" },
  /** A few days later, applications coming in (the Applications page seed). */
  active: { applicants: 10, newApplicants: 3, hits: 418, posted: "Posted Sep 25, 2026" },
} as const

export type JobStatus = keyof typeof jobStats

/**
 * Maria Santos — the worker the employer flows lead to (same person as the
 * docs worker profile). One source for her application across pages.
 */
export const maria = {
  id: "maria",
  name: "Maria Santos",
  first: "Maria",
  initials: "MS",
  title: "Graphics Designer / Virtual Assistant",
  location: "Cebu City, Philippines",
  idProof: 93,
  applyPoints: 5,
  match: 96,
  expectedPay: "$1,100/mo",
  experience: "6 yrs",
  /** When she applied: list style ("Sep 27") and thread style ("Sep 27, 4:05 PM"). See `format.ts`. */
  applied: "Sep 27",
  appliedAt: "Sep 27, 4:05 PM",
  coverLetter: (job: string, employer = "John") => `Hi ${employer},

I’m applying for your ${job} role. For the past six years I’ve worked with small businesses in the US as a designer and virtual assistant — I plan content, make the graphics in Canva and Figma, schedule posts, and answer comments and DMs so nothing sits unread.

My last client, a skincare shop in Texas, grew from 2,000 to 11,000 Instagram followers in a year while I ran their account. I can share the monthly reports I sent them.

I work US hours and I’m available to start this week. Happy to do a short paid test so you can see how I work.

Thank you,
Maria`,
}

/** Shown when someone other than Maria is opened — only her profile and thread are built. */
export const onlyMariaNote = "Only Maria Santos’ profile and conversation are built in this prototype."

/* -------------------------------------------------------------------------- */
/* John ↔ Maria conversation                                                  */
/* -------------------------------------------------------------------------- */

/** What the flows use when a step needs a message that wasn't written in the session. */
export const defaultReplies = {
  employer: (job: string, worker: string, employer: string) =>
    `Hi ${worker},\n\nThanks for applying for the ${job} role — your Instagram results for the skincare shop are exactly what we need.\n\nCould you share two or three posts you designed for them? And are you free for a 20-minute video call on Thursday, 9 AM your time?\n\n${employer}`,
  worker: (worker: string, employer: string) =>
    `Hi ${employer},\n\nThank you! Here are three posts from the skincare account: a product launch carousel, a customer-review graphic and a Reels cover. I’ve shared them in a Google Drive folder: drive.google.com/brightlane-samples\n\nThursday 9 AM works for me. I’ll be ready.\n\n${worker}`,
  /** Maria's answer when John wrote his own message (the canned reply wouldn't fit). */
  workerGeneric: (worker: string, employer: string) =>
    `Hi ${employer},\n\nThanks so much for getting back to me! That works for me. I can share more samples from my skincare client and I’m free for a call any weekday, 8 AM–12 PM your time.\n\n${worker}`,
  declined: (employer: string) =>
    `Thank you so much for the offer, ${employer}. I’ve just accepted a full-time role with another client, so I can’t take this on right now. I hope we can work together in the future!`,
}

/** The offer John sends unless he changes the form. */
export const defaultOffer = (job: string, salary: string) => ({
  title: job,
  pay: salary,
  hours: "Full-time · 40 hrs/week",
  start: "Oct 5, 2026",
  note: "We’d love to have you on the team. Happy to answer any questions before you decide.",
})
