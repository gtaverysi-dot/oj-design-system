"use client"

import * as React from "react"
import { ArrowLeftIcon } from "lucide-react"
import { toast } from "sonner"
import { cn } from "cn"

import { EmployerSidebar } from "@/components/docs/screens/employer-sidebar"
import type { PageId } from "@/components/prototype/flows"
import { useProto } from "@/components/prototype/store"
import { Button } from "@/components/ui/button"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { OjLogo, SiteHeader } from "@/components/ui/site-header"

/* -------------------------------------------------------------------------- */
/* Link routing                                                               */
/* -------------------------------------------------------------------------- */

type Area = "public" | "employer" | "jobseeker"

/**
 * The reused screens and shared chrome (SiteHeader, EmployerSidebar) render
 * plain anchors. Inside the prototype we route them by their visible label,
 * then by their #hash, and say so when a link isn't part of the prototype.
 */
const byLabel: Record<Area, Record<string, PageId>> = {
  public: {
    "OnlineJobs.ph home": "landing",
    "Post a job": "signup",
    "Find jobs": "signup",
    "Log in": "login",
    "Sign up": "signup",
  },
  employer: {
    "OnlineJobs.ph home": "employer-dashboard",
    Inbox: "employer-inbox",
    Messages: "employer-inbox",
    "Job posts": "employer-dashboard",
    "Find talent": "worker-search",
    "Hired workers": "hired-workers",
    "My hired workers": "hired-workers",
    "Post a job": "post-job",
    Pricing: "choose-plan",
    "Update plan / features": "choose-plan",
    Billing: "choose-plan",
    "Log out": "landing",
  },
  jobseeker: {
    "OnlineJobs.ph home": "job-search",
    "Job board": "job-search",
    Dashboard: "job-search",
    "My Profile": "onboarding-profile",
    "My applications": "my-applications",
    "Saved jobs": "saved-jobs",
    Messages: "worker-inbox",
    "Log out": "landing",
  },
}

const byHash: Record<string, PageId> = {
  "#employer-dashboard": "employer-dashboard",
  "#employer-inbox": "employer-inbox",
  "#employer-message": "message-thread",
  "#job-post": "job-post",
  "#job-search": "job-search",
  "#worker-profile": "worker-profile",
  "#worker-search": "worker-search",
}

/** Placeholder href for prototype-only links; the router intercepts it. */
export const PROTO_HREF = "#proto"

function useLinkRouter(area: Area) {
  const { navigate } = useProto()
  // Bubble phase: components that handle their own clicks call preventDefault first.
  return (e: React.MouseEvent) => {
    if (e.defaultPrevented) return
    const a = (e.target as HTMLElement).closest("a")
    if (!a || a.target === "_blank") return
    const href = a.getAttribute("href") ?? ""
    if (!href.startsWith("#")) return
    if (a.dataset.protoIgnore !== undefined) return
    const label = (a.getAttribute("aria-label") ?? a.textContent ?? "").replace(/\s+/g, " ").trim()
    const page = byLabel[area][label] ?? Object.entries(byLabel[area]).find(([l]) => label.startsWith(l))?.[1] ?? byHash[href]
    e.preventDefault()
    if (page) navigate(page)
    else if (href !== "#" || label) toast("Not part of this prototype", { description: label || undefined })
  }
}

/* -------------------------------------------------------------------------- */
/* Shells                                                                     */
/* -------------------------------------------------------------------------- */

/** Employer app: sidebar + tinted content area. */
export function EmployerShell({
  active,
  children,
  className,
}: {
  /** Sidebar label to highlight, e.g. "Job posts", "Inbox", "Find talent". */
  active?: string
  children: React.ReactNode
  className?: string
}) {
  const route = useLinkRouter("employer")
  const p = useProto()
  const inboxCount = p.inboxUnread.employer
  return (
    <div onClick={route}>
      <SidebarProvider className="min-h-svh">
        <EmployerSidebar active={active} plan={p.plan} inboxCount={inboxCount} className="border-r" />
        <SidebarInset data-surface="tinted" className="min-w-0 bg-secondary">
          <div className="flex h-14 items-center gap-3 border-b bg-background px-4 md:hidden">
            {/* The sidebar's Inbox count is hidden in the drawer, so the trigger carries the signal. */}
            <span className="relative flex">
              <SidebarTrigger
                aria-label={inboxCount ? `Menu, ${inboxCount} unread conversation${inboxCount === 1 ? "" : "s"}` : "Open menu"}
              />
              {inboxCount > 0 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 right-2 size-2 rounded-full bg-destructive ring-2 ring-background"
                />
              )}
            </span>
            <a href="#employer-dashboard" aria-label="OnlineJobs.ph home">
              <OjLogo />
            </a>
          </div>
          {/* SidebarInset is already the page's <main>. */}
          <div className={cn("flex min-w-0 flex-1 flex-col gap-8 p-4 md:p-8", className)}>{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

/** Jobseeker app: top navigation + tinted content area. */
export function JobseekerShell({
  active,
  showSearch = true,
  children,
  className,
}: {
  /** SiteHeader link to mark current, e.g. "How it works". */
  active?: string
  /** Hide the header search on pages that have their own. */
  showSearch?: boolean
  children: React.ReactNode
  className?: string
}) {
  const route = useLinkRouter("jobseeker")
  const p = useProto()
  return (
    <div onClick={route} className="flex min-h-svh flex-col">
      <SiteHeader audience="jobseeker" userName={p.people.jobseeker.name} active={active} showSearch={showSearch} messagesCount={p.inboxUnread.worker} href={PROTO_HREF} />
      <main
        data-surface="tinted"
        className={cn("flex flex-1 flex-col gap-6 bg-secondary px-4 py-6 md:px-8 md:py-8", className)}
      >
        {children}
      </main>
    </div>
  )
}

/** Logged-out marketing pages. */
export function PublicShell({ children, className }: { children: React.ReactNode; className?: string }) {
  const route = useLinkRouter("public")
  return (
    <div onClick={route} className="flex min-h-svh flex-col bg-background">
      <SiteHeader audience="public" href={PROTO_HREF} />
      <main className={cn("flex flex-1 flex-col", className)}>{children}</main>
    </div>
  )
}

/**
 * Distraction-free pages (sign up, log in, checkout): logo + optional back,
 * content centered on a tinted surface.
 */
export function FocusShell({
  area = "public",
  backLabel,
  onBack,
  children,
  className,
}: {
  area?: Area
  backLabel?: string
  onBack?: () => void
  children: React.ReactNode
  className?: string
}) {
  const route = useLinkRouter(area)
  const home: PageId = area === "employer" ? "employer-dashboard" : area === "jobseeker" ? "job-search" : "landing"
  const { navigate } = useProto()
  return (
    <div onClick={route} className="flex min-h-svh flex-col">
      <header className="flex h-16 items-center justify-between gap-4 border-b bg-background px-4 md:px-8">
        <a
          href="#proto-home"
          data-proto-ignore
          aria-label="OnlineJobs.ph home"
          onClick={(e) => {
            e.preventDefault()
            navigate(home)
          }}
        >
          <OjLogo />
        </a>
        {onBack && (
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeftIcon data-icon="inline-start" />
            {backLabel ?? "Back"}
          </Button>
        )}
      </header>
      <main
        data-surface="tinted"
        className={cn("flex flex-1 flex-col items-center bg-secondary px-4 py-10 md:py-16", className)}
      >
        {children}
      </main>
    </div>
  )
}
