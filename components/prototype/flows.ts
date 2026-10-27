import type { JobStatus } from "@/components/prototype/data"

/**
 * Prototype map: every page, the flows that string them together, and the
 * layout variations / data states the control panel can switch between.
 * Pages never import this file's flow order directly — they call
 * `proceed()` / `navigate()` from the prototype store.
 */

export type PageId =
  | "landing"
  | "signup"
  | "login"
  | "onboarding-profile"
  | "welcome"
  | "employer-dashboard"
  | "post-job"
  | "job-submitted"
  | "job-approved"
  | "choose-plan"
  | "checkout"
  | "job-live"
  | "applications"
  | "worker-search"
  | "worker-profile"
  | "employer-inbox"
  | "message-thread"
  | "hire-confirmation"
  | "job-search"
  | "job-post"
  | "application-sent"
  | "my-applications"
  | "saved-jobs"
  | "worker-inbox"
  | "worker-thread"
  | "hired-workers"
  | "forgot-password"
  | "verify-email"
  | "not-found"
  | "server-error"
  | "offline"

export type Audience = "public" | "employer" | "jobseeker" | "system"

export type Option = { key: string; label: string; note?: string }

export type PageMeta = {
  title: string
  audience: Audience
  /** Layout options we brainstormed — shown as tabs in the control panel. */
  variations?: Option[]
  /** Data states the page can show (e.g. empty vs. filled). First is the default. */
  states?: Option[]
}

export const pages: Record<PageId, PageMeta> = {
  landing: { title: "Home (logged out)", audience: "public" },
  signup: {
    title: "Sign up",
    audience: "public",
    states: [
      { key: "jobseeker", label: "Jobseeker" },
      { key: "employer", label: "Employer" },
    ],
  },
  login: {
    title: "Log in",
    audience: "public",
    states: [
      { key: "default", label: "Default" },
      { key: "session-expired", label: "Session expired", note: "Signed out after inactivity; returns to where they were." },
      { key: "password-updated", label: "Password updated", note: "Arrived from a finished password reset." },
    ],
  },
  "forgot-password": {
    title: "Reset password",
    audience: "public",
    states: [
      { key: "form", label: "Ask for link" },
      { key: "sent", label: "Link sent" },
      { key: "reset", label: "New password" },
      { key: "expired", label: "Link expired" },
    ],
  },
  "verify-email": {
    title: "Verify your email",
    audience: "public",
    states: [
      { key: "pending", label: "Check inbox" },
      { key: "expired", label: "Link expired" },
    ],
  },
  "onboarding-profile": { title: "Build your profile", audience: "jobseeker" },
  welcome: {
    title: "Welcome aboard",
    audience: "public",
    states: [
      { key: "jobseeker", label: "Jobseeker" },
      { key: "employer", label: "Employer" },
    ],
  },
  "employer-dashboard": {
    title: "Employer dashboard",
    audience: "employer",
    variations: [
      { key: "a", label: "A · Overview", note: "Job posts first, then the inbox and tips — the current dashboard, refined." },
      { key: "b", label: "B · Action center", note: "Leads with a to-do list (new applicants, unread messages, offers) and a hiring pipeline." },
    ],
    states: [
      { key: "new", label: "First visit", note: "No job posts yet." },
      { key: "in-review", label: "In review", note: "A free job post waits for approval." },
      { key: "live", label: "Just live", note: "The job went live today; no applications yet." },
      { key: "active", label: "Active", note: "The job is live and applications are coming in." },
      { key: "needs-changes", label: "Needs changes", note: "Review sent the job post back with a reason." },
    ],
  },
  "post-job": {
    title: "Post a Job",
    audience: "employer",
    states: [
      { key: "default", label: "New post" },
      { key: "edit", label: "Fix and resubmit", note: "Editing a post review sent back." },
      { key: "limit", label: "Post limit reached", note: "Pro allows 3 active job posts." },
    ],
  },
  "job-submitted": { title: "Submitted for approval", audience: "employer" },
  "job-approved": { title: "Approved — job is live", audience: "employer" },
  "choose-plan": { title: "Choose a plan", audience: "employer" },
  checkout: {
    title: "Checkout",
    audience: "employer",
    states: [
      { key: "form", label: "Card form" },
      { key: "declined", label: "Card declined", note: "Or pay with 4000 0000 0000 0002 to trigger it." },
    ],
  },
  "job-live": { title: "Job is live", audience: "employer" },
  applications: {
    title: "Applications",
    audience: "employer",
    variations: [
      { key: "a", label: "A · Rich list", note: "Read applications in place: cover letter excerpt, skills, pay and ID Proof on every row." },
      { key: "b", label: "B · Split view", note: "Inbox-style triage: list on the left, the selected applicant's letter and facts on the right." },
      { key: "c", label: "C · Comparison table", note: "Compare many applicants at once by apply points, AI match, pay, experience and ID Proof." },
    ],
    states: [
      { key: "filled", label: "With applicants" },
      { key: "empty", label: "No applications yet" },
    ],
  },
  "worker-search": { title: "Find talent", audience: "employer" },
  "worker-profile": {
    title: "Worker profile",
    audience: "employer",
    variations: [
      { key: "a", label: "A · Summary sidebar", note: "Sticky profile card with key facts and actions; details stack on the right." },
      { key: "b", label: "B · Header + tabs", note: "Cover header with four key stats; details split into tabs so the page stays short." },
      { key: "c", label: "C · Job match", note: "Built for the hire decision: compare the worker against one of your job posts first." },
    ],
  },
  "employer-inbox": { title: "Inbox", audience: "employer" },
  "message-thread": { title: "Conversation", audience: "employer" },
  "hired-workers": {
    title: "Hired workers",
    audience: "employer",
    states: [
      { key: "auto", label: "Live data", note: "Shows Maria once she accepts an offer." },
      { key: "empty", label: "Empty" },
    ],
  },
  "hire-confirmation": { title: "Worker hired", audience: "employer" },
  "job-search": {
    title: "Job search",
    audience: "jobseeker",
    variations: [
      { key: "a", label: "A · Sidebar filters", note: "Classic layout: compact filter sidebar, removable chips and a results list." },
      { key: "b", label: "B · Filter bar", note: "Search first, filters as pills that open small popovers; the list gets the full width." },
      { key: "c", label: "C · Split view", note: "List on the left, the selected job's full post on the right — no page change." },
      { key: "d", label: "D · Hero + grid", note: "Big search hero with popular skills, then results as a card grid." },
    ],
  },
  "job-post": {
    title: "Job post",
    audience: "jobseeker",
    states: [
      { key: "open", label: "Live data" },
      { key: "closed", label: "Job closed", note: "The employer filled or closed the post." },
      { key: "no-points", label: "No apply points", note: "This month’s 12 points are spent." },
      { key: "incomplete", label: "Profile incomplete", note: "Apply needs a finished profile first." },
    ],
  },
  "application-sent": { title: "Application sent", audience: "jobseeker" },
  "my-applications": {
    title: "My applications",
    audience: "jobseeker",
    states: [
      { key: "filled", label: "With applications" },
      { key: "empty", label: "None yet" },
    ],
  },
  "saved-jobs": {
    title: "Saved jobs",
    audience: "jobseeker",
    states: [
      { key: "auto", label: "Live data", note: "Shows whatever you've saved in this session." },
      { key: "empty", label: "Empty" },
    ],
  },
  "worker-inbox": {
    title: "Messages (jobseeker)",
    audience: "jobseeker",
    states: [
      { key: "filled", label: "With messages" },
      { key: "empty", label: "No messages yet" },
    ],
  },
  "worker-thread": {
    title: "Conversation (jobseeker)",
    audience: "jobseeker",
    states: [
      { key: "brightlane", label: "Brightlane Studio", note: "The live conversation with John — shared with the employer side." },
      { key: "safety", label: "Scam warning", note: "A sender asks for a fee and to move to Telegram." },
      { key: "closed", label: "Job closed", note: "The employer closed the post; the thread is read-only." },
      { key: "harbor", label: "Harbor & Pine", note: "An older, friendly conversation (already read)." },
    ],
  },
  "not-found": { title: "Page not found (404)", audience: "system" },
  "server-error": { title: "Something went wrong (500)", audience: "system" },
  offline: { title: "You're offline", audience: "system" },
}

export type Step = {
  page: PageId
  label: string
  note: string
  /** Data state to show when the step opens (a key from the page's `states`). */
  state?: string
  /** Plan the step is about, when it differs from the flow's (e.g. "Live immediately" is after paying). */
  plan?: "free" | "pro" | "premium"
  /** The employer's job post status at this step (overrides the flow's). */
  jobStatus?: JobStatus | "none"
  /**
   * Conversation progress the step needs when opened directly (panel or URL).
   * Only fills in what's missing — anything you did in the session is kept.
   */
  seed?: Seed
}

/** Points in the John ↔ Maria conversation. Each implies the ones before it. */
export type Seed = "employer-replied" | "worker-replied" | "offer-pending" | "offer-accepted" | "offer-declined" | "offer-withdrawn"

export type Flow = {
  id: string
  journey: JourneyId
  title: string
  summary: string
  /** Employer plan the flow assumes; applied when you pick the flow in the panel. */
  plan?: "free" | "pro" | "premium"
  /** The employer's job post status the flow assumes (steps can override). */
  jobStatus?: JobStatus | "none"
  steps: Step[]
}

export type JourneyId = "start" | "employer" | "jobseeker" | "messages" | "edge"

export const journeys: { id: JourneyId; label: string }[] = [
  { id: "start", label: "Get started" },
  { id: "employer", label: "Employer" },
  { id: "jobseeker", label: "Jobseeker" },
  { id: "messages", label: "Messages" },
  { id: "edge", label: "Edge cases" },
]

export const flows: Flow[] = [
  {
    id: "signup-jobseeker",
    journey: "start",
    title: "Sign up as a jobseeker",
    summary: "From the home page to a finished profile and the job board.",
    steps: [
      { page: "landing", label: "Home", note: "Logged-out home page with both audiences." },
      { page: "signup", state: "jobseeker", label: "Create account", note: "Jobseeker sign-up with role already picked." },
      { page: "verify-email", state: "pending", label: "Verify email", note: "Check your inbox; resend or change the address." },
      { page: "onboarding-profile", label: "Build your profile", note: "Title, skills and pay — enough to start applying." },
      { page: "welcome", state: "jobseeker", label: "Welcome aboard", note: "First-visit confirmation with the next step." },
      { page: "job-search", label: "Job board", note: "Lands on the job search, ready to apply." },
    ],
  },
  {
    id: "signup-employer",
    journey: "start",
    title: "Sign up as an employer",
    summary: "From the home page to an empty dashboard that points at Post a Job.",
    plan: "free",
    jobStatus: "none",
    steps: [
      { page: "landing", label: "Home", note: "Logged-out home page with both audiences." },
      { page: "signup", state: "employer", label: "Create account", note: "Employer sign-up — free to start." },
      { page: "verify-email", state: "pending", label: "Verify email", note: "Check your inbox; resend or change the address." },
      { page: "welcome", state: "employer", label: "Welcome aboard", note: "Explains the free account and points at posting a job." },
      { page: "employer-dashboard", state: "new", label: "Dashboard", note: "First visit: no job posts yet." },
      { page: "post-job", state: "default", label: "Post your first job", note: "The Post a Job form — continue with either Post a job flow." },
    ],
  },
  {
    id: "login",
    journey: "start",
    title: "Log in",
    summary: "Returning user signs in and lands on their home.",
    steps: [
      { page: "landing", label: "Home", note: "Logged-out home page." },
      { page: "login", state: "default", label: "Log in", note: "Email + password, with a link to sign up." },
      { page: "job-search", label: "Job board", note: "Jobseekers land on the job search." },
    ],
  },
  {
    id: "post-free",
    journey: "employer",
    title: "Post a job — free (approval)",
    summary: "Path A: submit for approval and wait about 2 working days.",
    plan: "free",
    steps: [
      { page: "employer-dashboard", state: "new", jobStatus: "none", label: "Dashboard", note: "First visit with no job posts." },
      { page: "post-job", state: "default", jobStatus: "none", label: "Post a Job", note: "Fill the form, then “Submit job (for approval)”." },
      { page: "job-submitted", jobStatus: "in-review", label: "Submitted for approval", note: "Confirmation replaces the form; offers the upgrade without blocking." },
      { page: "employer-dashboard", state: "in-review", jobStatus: "in-review", label: "Waiting on approval", note: "The post shows an “In review” badge." },
      { page: "job-approved", jobStatus: "live", label: "Approved — job is live", note: "~2 working days later: email + in-app notice." },
      { page: "employer-dashboard", state: "live", jobStatus: "live", label: "Live on the dashboard", note: "The post is Active; applications will show up here." },
    ],
  },
  {
    id: "post-upgrade",
    journey: "employer",
    title: "Post a job — upgrade & post now",
    summary: "Path B: pick a plan, pay, and the job goes live instantly.",
    plan: "free",
    steps: [
      { page: "post-job", state: "default", plan: "free", jobStatus: "none", label: "Post a Job", note: "Fill the form, then “Submit and upgrade”." },
      { page: "choose-plan", plan: "free", label: "Choose a plan", note: "The job is saved as a draft first." },
      { page: "checkout", plan: "free", state: "form", label: "Pay", note: "Order summary says the job posts the moment payment succeeds." },
      { page: "job-live", plan: "pro", jobStatus: "live", label: "Live immediately", note: "Job is Active; the account shows the new plan." },
    ],
  },
  {
    id: "review-applications",
    journey: "employer",
    title: "Review applications & hire",
    summary: "From a live job post to a hired worker (on a Pro account).",
    plan: "pro",
    jobStatus: "active",
    steps: [
      { page: "employer-dashboard", state: "active", label: "Dashboard", note: "The job is live with new applications." },
      { page: "applications", state: "filled", label: "Applications", note: "Three layout options — switch them in the panel." },
      { page: "worker-profile", label: "Worker profile", note: "Three layout options — switch them in the panel." },
      { page: "message-thread", label: "Message the applicant", note: "Reply, rate and label — then continue with “Make an offer & hire”." },
    ],
  },
  {
    id: "offer-hire",
    journey: "employer",
    title: "Make an offer & hire",
    summary: "Send Maria a job offer, see her accept it, and add her to your team.",
    plan: "pro",
    jobStatus: "active",
    steps: [
      { page: "message-thread", seed: "worker-replied", label: "Send an offer", note: "Hire opens the offer form: role, pay, hours and start date." },
      { page: "worker-thread", state: "brightlane", seed: "offer-pending", label: "Maria’s side: the offer", note: "Maria sees the offer card and accepts (or declines)." },
      { page: "hire-confirmation", seed: "offer-accepted", label: "Offer accepted", note: "John is told Maria accepted, with what to do next." },
      { page: "hired-workers", state: "auto", seed: "offer-accepted", label: "Hired workers", note: "Maria on the team, with pay and start date." },
      { page: "employer-dashboard", state: "active", seed: "offer-accepted", label: "Dashboard with a hire", note: "The dashboard now shows the team." },
    ],
  },
  {
    id: "find-talent",
    journey: "employer",
    title: "Find talent (free account)",
    summary: "Search workers, hit the free-account wall, upgrade, then message.",
    plan: "free",
    jobStatus: "active",
    steps: [
      { page: "worker-search", plan: "free", label: "Find talent", note: "Filters, keyword search and worker cards." },
      { page: "worker-profile", plan: "free", label: "Worker profile", note: "Free accounts see a hidden name and locked contact details." },
      { page: "choose-plan", plan: "free", label: "Choose a plan", note: "Upgrading unlocks contact details and messaging." },
      { page: "checkout", plan: "free", state: "form", label: "Pay", note: "Card details and order summary." },
      { page: "message-thread", plan: "pro", label: "Message the worker", note: "Now upgraded: start the conversation." },
    ],
  },
  {
    id: "inbox",
    journey: "messages",
    title: "Inbox & messages",
    summary: "Triage messages, then open a conversation (on a Pro account).",
    plan: "pro",
    jobStatus: "active",
    steps: [
      { page: "employer-inbox", label: "Inbox", note: "Folders, labels, select-all and bulk actions." },
      { page: "message-thread", label: "Conversation", note: "Thread, composer and the applicant panel." },
    ],
  },
  {
    id: "conversation",
    journey: "messages",
    title: "A conversation, both sides",
    summary: "John replies to Maria’s application; Maria reads it and answers; John sees the reply.",
    plan: "pro",
    jobStatus: "active",
    steps: [
      { page: "employer-inbox", label: "John’s inbox", note: "Maria’s application is unread." },
      { page: "message-thread", label: "John replies", note: "Write a reply — it lands in Maria’s inbox." },
      { page: "worker-inbox", state: "filled", seed: "employer-replied", label: "Maria’s inbox", note: "John’s reply is unread; the header shows the count." },
      { page: "worker-thread", state: "brightlane", seed: "employer-replied", label: "Maria answers", note: "Maria reads John’s message and replies." },
      { page: "message-thread", seed: "worker-replied", label: "John sees the reply", note: "Back on the employer side with Maria’s answer." },
    ],
  },
  {
    id: "jobseeker-inbox",
    journey: "messages",
    title: "Jobseeker inbox",
    summary: "Messages from employers: empty, a few conversations, and staying safe.",
    // John's side of the seeded conversation is a Pro account with a live job.
    plan: "pro",
    jobStatus: "active",
    steps: [
      { page: "worker-inbox", state: "empty", label: "No messages yet", note: "Before any employer writes." },
      { page: "worker-inbox", state: "filled", seed: "employer-replied", label: "Inbox", note: "Conversations with employers, unread first." },
      { page: "worker-thread", state: "brightlane", seed: "employer-replied", label: "Conversation", note: "Read and reply to an employer." },
      { page: "worker-thread", state: "safety", label: "Scam warning", note: "A sender asks for a fee — the thread warns and offers Report." },
    ],
  },
  {
    id: "find-apply",
    journey: "jobseeker",
    title: "Find a job & apply",
    summary: "Search, open a post, spend apply points and track the application.",
    steps: [
      { page: "job-search", label: "Job search", note: "Four layout options — switch them in the panel." },
      { page: "job-post", state: "open", label: "Job post", note: "Apply opens a dialog with apply points and a cover letter." },
      { page: "application-sent", label: "Application sent", note: "Confirmation with what happens next." },
      { page: "my-applications", state: "filled", label: "My applications", note: "Everything you've applied to, with status." },
    ],
  },
  {
    id: "save-jobs",
    journey: "jobseeker",
    title: "Save jobs for later",
    summary: "Start with nothing saved, bookmark a job, find it again.",
    steps: [
      { page: "saved-jobs", state: "empty", label: "No saved jobs yet", note: "Empty state with the saved-jobs illustration." },
      { page: "job-search", label: "Job search", note: "Bookmark a job from the results." },
      { page: "saved-jobs", state: "auto", label: "Saved jobs", note: "The bookmarked jobs, ready to apply." },
    ],
  },
]

/* Edge cases: grouped galleries of what happens when things don't go to plan. */
flows.push(
  {
    id: "account-edge",
    journey: "edge",
    title: "Account & sign-in",
    summary: "Forgotten password, expired links and a timed-out session.",
    steps: [
      { page: "login", state: "default", label: "Log in", note: "“Forgot password?” starts the reset." },
      { page: "forgot-password", state: "form", label: "Ask for a link", note: "Enter the account email." },
      { page: "forgot-password", state: "sent", label: "Link sent", note: "Check your email; resend after a short wait." },
      { page: "forgot-password", state: "reset", label: "New password", note: "Opened from the email link." },
      { page: "login", state: "password-updated", label: "Password updated", note: "Back to log in with a success notice." },
      { page: "forgot-password", state: "expired", label: "Link expired", note: "Old or used link: ask for a new one." },
      { page: "verify-email", state: "expired", label: "Verification expired", note: "Sign-up link timed out." },
      { page: "login", state: "session-expired", label: "Session expired", note: "Signed out after inactivity." },
    ],
  },
  {
    id: "employer-edge",
    journey: "edge",
    title: "Employer edge cases",
    summary: "A job post sent back, the post limit, a declined card and a declined offer.",
    plan: "pro",
    jobStatus: "active",
    steps: [
      { page: "employer-dashboard", state: "needs-changes", jobStatus: "needs-changes", label: "Job needs changes", note: "Review sent the post back with a reason." },
      { page: "post-job", state: "edit", jobStatus: "needs-changes", label: "Fix and resubmit", note: "The form opens with the reviewer's note." },
      { page: "employer-dashboard", state: "in-review", jobStatus: "in-review", label: "Back in review", note: "Resubmitted: paid plans are re-checked within a few hours." },
      { page: "post-job", state: "limit", label: "Post limit reached", note: "Pro allows 3 active posts — upgrade or close one." },
      { page: "checkout", state: "declined", label: "Card declined", note: "Payment fails; nothing is charged; try another card." },
      { page: "message-thread", seed: "offer-declined", label: "Offer declined", note: "Maria turned the offer down, with her note." },
    ],
  },
  {
    id: "jobseeker-edge",
    journey: "edge",
    title: "Jobseeker edge cases",
    summary: "Can't apply (no points, profile unfinished, job closed) and a closed conversation.",
    // John's side of the seeded conversation is a Pro account with a live job.
    plan: "pro",
    jobStatus: "active",
    steps: [
      { page: "job-post", state: "no-points", label: "Out of apply points", note: "Points refresh on the 1st; upgrade for more." },
      { page: "job-post", state: "incomplete", label: "Profile incomplete", note: "Finish the profile before applying." },
      { page: "job-post", state: "closed", label: "Job closed", note: "The employer filled the role." },
      { page: "worker-thread", state: "brightlane", seed: "offer-withdrawn", label: "Offer withdrawn", note: "John withdrew his offer before Maria answered." },
      { page: "worker-thread", state: "closed", label: "Conversation closed", note: "Read-only after the job closed." },
    ],
  },
  {
    id: "errors",
    journey: "edge",
    title: "Error & offline pages",
    summary: "What people see when something goes wrong.",
    steps: [
      { page: "not-found", label: "404", note: "Broken or old link." },
      { page: "server-error", label: "500", note: "Our side failed." },
      { page: "offline", label: "Offline", note: "No connection." },
    ],
  },
)

export function findFlow(id: string | null | undefined): Flow {
  return flows.find((f) => f.id === id) ?? flows[0]
}
