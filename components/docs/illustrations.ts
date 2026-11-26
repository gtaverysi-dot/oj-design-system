/**
 * Curated unDraw illustrations for OJPH screens (plus the odd `custom` one
 * drawn to match where unDraw has no fit). Display data for the docs
 * (like tokens.ts) — the SVGs themselves are downloaded per app from
 * undraw.co with the color set to #003399 and saved as /illustrations/<file>.
 */
export type IllustrationPick = {
  /** Title exactly as it appears on undraw.co (or our own name when `custom`). */
  title: string
  /** Drawn for OJPH in the unDraw style, not an unDraw download — no unDraw link. */
  custom?: boolean
  file: string
  useFor: string
  size: "sm" | "md" | "lg"
}

export const undrawSearchUrl = (title: string) =>
  `https://undraw.co/search/${encodeURIComponent(title.toLowerCase())}`

export const illustrationGroups: { group: string; picks: IllustrationPick[] }[] = [
  {
    group: "Employer",
    picks: [
      { title: "Hiring", file: "hiring.svg", useFor: "Job post is live — Post a Job confirmation", size: "md" },
      { title: "Resume folder", file: "resume-folder.svg", useFor: "No applications yet on a job post", size: "md" },
      { title: "Person Search", file: "person-search.svg", useFor: "Worker search with no matches", size: "md" },
      { title: "Agreement", file: "agreement.svg", useFor: "Worker hired — confirmation", size: "md" },
      { title: "Online Payments", file: "online-payments.svg", useFor: "Plan checkout and payment confirmation", size: "sm" },
    ],
  },
  {
    group: "Jobseeker",
    picks: [
      { title: "Job hunt", file: "job-hunt.svg", useFor: "No jobs match the search filters", size: "md" },
      { title: "Saved jobs", file: "saved-jobs.svg", useFor: "No bookmarked jobs yet", size: "md", custom: true },
      { title: "Online resume", file: "online-resume.svg", useFor: "Complete your profile (onboarding)", size: "md" },
      { title: "Message Sent", file: "message-sent.svg", useFor: "Application sent", size: "md" },
      { title: "Money Received", file: "money-received.svg", useFor: "Payment received", size: "md" },
      { title: "Security On", file: "security-on.svg", useFor: "Safety tips — never pay to get a job", size: "sm" },
    ],
  },
  {
    group: "Both sides",
    picks: [
      { title: "Welcome Aboard", file: "welcome-aboard.svg", useFor: "First visit after sign-up", size: "lg" },
      { title: "No messages", file: "no-messages.svg", useFor: "Inbox or folder with no messages", size: "md", custom: true },
      { title: "Online learning", file: "online-learning.svg", useFor: "Education and Learn to Outsource", size: "md" },
      { title: "Time Management", file: "time-management.svg", useFor: "Timeproof — no time logged yet", size: "md" },
      { title: "Page not found", file: "page-not-found.svg", useFor: "404", size: "lg" },
      { title: "Server down", file: "server-down.svg", useFor: "500 and outages", size: "lg" },
      { title: "Connection lost", file: "connection-lost.svg", useFor: "Offline", size: "lg" },
    ],
  },
]
