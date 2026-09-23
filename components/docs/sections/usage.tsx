"use client"

import * as React from "react"

import { DocSection } from "@/components/docs/doc-section"
import { EmployerDashboardScreen } from "@/components/docs/screens/employer-dashboard"
import { EmployerInboxScreen } from "@/components/docs/screens/employer-inbox"
import { EmployerMessageScreen } from "@/components/docs/screens/employer-message"
import { JobPostScreen, JobSearchScreen } from "@/components/docs/screens/job-search"
import { PostAJobScreen } from "@/components/docs/screens/post-a-job"
import {
  WorkerProfileMatch,
  WorkerProfileSidebar,
  WorkerProfileTabs,
} from "@/components/docs/screens/worker-profile"
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"
import {
  WorkerSearchShortlist,
  WorkerSearchSidebar,
  WorkerSearchTopBar,
} from "@/components/docs/screens/worker-search"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

const layouts = [
  {
    value: "sidebar",
    label: "A · Sidebar filters",
    note: "Filters always visible on the left; best when employers refine a lot.",
    Screen: WorkerSearchSidebar,
  },
  {
    value: "topbar",
    label: "B · Top filter bar",
    note: "One row of filters above full-width results, with removable filter chips.",
    Screen: WorkerSearchTopBar,
  },
  {
    value: "shortlist",
    label: "C · Hero + shortlist",
    note: "Search-first hero; filters tucked in a popover; All / Pinned tabs for shortlisting.",
    Screen: WorkerSearchShortlist,
  },
]

const profileLayouts = [
  {
    value: "sidebar",
    label: "A · Summary sidebar",
    note: "Sticky profile card with the key facts and actions; details stack on the right. Everything on one scroll.",
    Screen: WorkerProfileSidebar,
  },
  {
    value: "tabs",
    label: "B · Header + tabs",
    note: "Cover header with four key stats up top; details split into tabs so the page stays short.",
    Screen: WorkerProfileTabs,
  },
  {
    value: "match",
    label: "C · Job match",
    note: "Built for the hire decision: compare the worker against one of your job posts — skills, budget, hours — before the details.",
    Screen: WorkerProfileMatch,
  },
]

function WorkerProfileOptions() {
  const [upgraded, setUpgraded] = React.useState(false)
  return (
    <div className="flex flex-col gap-4">
      <Field orientation="horizontal" className="w-fit rounded-xl border p-4">
        <Switch id="profile-upgraded" checked={upgraded} onCheckedChange={setUpgraded} />
        <FieldContent>
          <FieldLabel htmlFor="profile-upgraded">View as an upgraded employer</FieldLabel>
          <FieldDescription>Off shows the free account: hidden name, locked contact details.</FieldDescription>
        </FieldContent>
      </Field>
      <Tabs defaultValue="sidebar" className="gap-4">
        <TabsList className="flex-wrap group-data-horizontal/tabs:h-auto">
          {profileLayouts.map((l) => (
            <TabsTrigger key={l.value} value={l.value}>
              {l.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {profileLayouts.map(({ value, note, Screen: Layout }) => (
          <TabsContent
            key={value}
            value={value}
            forceMount
            className="flex flex-col gap-3 data-[state=inactive]:hidden"
          >
            <p className="type-body-sm text-muted-foreground">{note}</p>
            <div data-surface="tinted" className="rounded-xl bg-secondary px-4 py-8 md:px-8">
              <Layout upgraded={upgraded} />
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

function Screen({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h3 className="type-h5">{title}</h3>
        <p className="type-body-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  )
}

export function UsageSection() {
  return (
    <DocSection
      id="usage"
      eyebrow="Usage"
      title="Screens"
      description="Real OnlineJobsPH screens assembled only from the components and tokens above — no one-off styles."
    >
      <div id="employer-dashboard" className="scroll-mt-24">
        <Screen
          title="Employer dashboard"
          description="Sidebar, Alert with action, JobPostCard in a Carousel, Item list, UpgradeBanner, Card, Badge, InputGroup, Button."
        >
          <EmployerDashboardScreen />
        </Screen>
      </div>

      <div id="employer-inbox" className="scroll-mt-24">
        <Screen
          title="Inbox"
          description="Top navigation, Sidebar with labels, MessageRow list with select-all + bulk actions, Select filters, Empty states. Try pinning, selecting, archiving, and switching folders."
        >
          <EmployerInboxScreen />
        </Screen>
      </div>

      <div id="employer-message" className="scroll-mt-24">
        <Screen
          title="Message view"
          description="Opening a conversation: thread (Message + MessageScroller), MessageComposer, ApplyPointsBadge, IdProofBadge, removable label chips, Rating, and the applicant panel with pin / label / hire / archive actions. Try sending a reply."
        >
          <EmployerMessageScreen />
        </Screen>
      </div>

      <Screen
        title="Post a Job"
        description="Alert, Card, Field + FieldLabel (required / info), Input, InputGroup, Textarea, Select, Separator, Button."
      >
        <div data-surface="tinted" className="rounded-xl bg-secondary px-4 py-10 md:px-8">
          <PostAJobScreen />
        </div>
      </Screen>

      <div id="job-search" className="scroll-mt-24">
        <Screen
          title="Job search (jobseeker)"
          description="SiteHeader (jobseeker), search, compact filter sidebar (a sheet when narrow), removable filter chips, sort, JobListingCard results, Pagination, Empty state. Filters, save and paging all work — click a job to open its post."
        >
          <JobSearchScreen />
        </Screen>
      </div>

      <div id="job-post" className="scroll-mt-24">
        <Screen
          title="Job post (jobseeker)"
          description="Job header with Apply / Save / Share, role details, DetailList overview and employer summary, safety alert, similar jobs. Apply opens a dialog with the ApplyPointsSelect and a cover letter."
        >
          <JobPostScreen />
        </Screen>
      </div>

      <div id="worker-profile" className="scroll-mt-24">
        <Screen
          title="Worker profile — 3 layout options"
          description="What an employer sees when opening a worker. Same worker and components in each; only the arrangement changes."
        >
          <WorkerProfileOptions />
        </Screen>
      </div>

      <div id="worker-search" className="scroll-mt-24">
        <Screen
          title="Worker search — 3 layout options"
          description="Same WorkerProfileCard results, three ways to arrange search and filters. Pin a few profiles — each layout keeps its own pins."
        >
          <Tabs defaultValue="sidebar" className="gap-4">
            <TabsList className="flex-wrap group-data-horizontal/tabs:h-auto">
              {layouts.map((l) => (
                <TabsTrigger key={l.value} value={l.value}>
                  {l.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {layouts.map(({ value, note, Screen: Layout }) => (
              <TabsContent
                key={value}
                value={value}
                forceMount
                className="flex flex-col gap-3 data-[state=inactive]:hidden"
              >
                <p className="type-body-sm text-muted-foreground">{note}</p>
                <div data-surface="tinted" className="rounded-xl bg-secondary px-4 py-10 md:px-8">
                  <Layout />
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </Screen>
      </div>
    </DocSection>
  )
}
