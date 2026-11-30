import { redirect } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Toaster } from "@/components/ui/sonner"
import { DocsSearch } from "@/components/docs/docs-search"
import { DocsTabs } from "@/components/docs/docs-tabs"
import { ButtonsSection } from "@/components/docs/sections/buttons"
import { ColorsSection } from "@/components/docs/sections/colors"
import {
  CardsSection,
  FeedbackSection,
  ModalsSection,
  SelectionSection,
} from "@/components/docs/sections/components-misc"
import { FieldsSection } from "@/components/docs/sections/fields"
import {
  DatePickerSection,
  FileUploadSection,
  MultiSelectSection,
  SearchFieldSection,
  StepperSection,
} from "@/components/docs/sections/flow-components"
import { ForAiSection } from "@/components/docs/sections/for-ai"
import { ElevationSection } from "@/components/docs/sections/elevation"
import { IllustrationSection } from "@/components/docs/sections/illustration"
import { ListFormatsSection } from "@/components/docs/sections/list-formats"
import { ShapeSection } from "@/components/docs/sections/shape"
import { TypographySection } from "@/components/docs/sections/typography"
import { UsageSection } from "@/components/docs/sections/usage"
import {
  JobPostCardSection,
  ListItemSection,
  SidebarSection,
  UpgradeBannerSection,
} from "@/components/docs/sections/app-components"
import {
  ApplyPointsSection,
  EmptyStateSection,
  MessageRowSection,
  RatingSection,
  ThreadSection,
  TopNavSection,
} from "@/components/docs/sections/inbox-components"
import {
  ApplyPointsSelectSection,
  DetailListSection,
  JobListingCardSection,
  PaginationSection,
} from "@/components/docs/sections/jobseeker-components"
import { WorkerProfileCardSection } from "@/components/docs/sections/worker-profile-card"

const nav = [
  {
    group: "Foundations",
    items: [
      { id: "colors", label: "Color" },
      { id: "typography", label: "Typography" },
      { id: "shape", label: "Radius, spacing & overlay" },
      { id: "elevation", label: "Elevation & motion" },
      { id: "illustration", label: "Illustration" },
    ],
  },
  {
    group: "Components",
    items: [
      { id: "buttons", label: "Button" },
      { id: "text-fields", label: "Text fields" },
      { id: "search-field", label: "Search field" },
      { id: "multi-select", label: "Multi-select" },
      { id: "date-picker", label: "Date picker" },
      { id: "file-upload", label: "File upload" },
      { id: "selection", label: "Checkbox, radio & switch" },
      { id: "cards", label: "Card" },
      { id: "worker-profile-card", label: "Worker profile card" },
      { id: "job-post-card", label: "Job post card" },
      { id: "list-formats", label: "Lists & tables" },
      { id: "list-item", label: "List item" },
      { id: "sidebar", label: "Sidebar" },
      { id: "upgrade-banner", label: "Upgrade banner" },
      { id: "top-nav", label: "Top navigation" },
      { id: "message-row", label: "Message row" },
      { id: "apply-points", label: "Apply points badge" },
      { id: "message-thread", label: "Message thread & composer" },
      { id: "rating", label: "Rating" },
      { id: "empty-state", label: "Empty state" },
      { id: "job-listing-card", label: "Job listing card" },
      { id: "apply-points-select", label: "Apply points picker" },
      { id: "detail-list", label: "Detail list" },
      { id: "pagination", label: "Pagination" },
      { id: "stepper", label: "Stepper" },
      { id: "modals", label: "Modals" },
      { id: "feedback", label: "Feedback & status" },
    ],
  },
  {
    group: "Adoption",
    items: [{ id: "for-ai", label: "Use it (and with AI)" }],
  },
  {
    group: "Usage",
    items: [
      { id: "employer-dashboard", label: "Employer dashboard" },
      { id: "employer-inbox", label: "Inbox" },
      { id: "employer-message", label: "Message view" },
      { id: "usage", label: "Post a Job" },
      { id: "job-search", label: "Job search (jobseeker)" },
      { id: "job-post", label: "Job post (jobseeker)" },
      { id: "worker-profile", label: "Worker profile" },
      { id: "worker-search", label: "Worker search" },
    ],
  },
]

/** Section ids are same-page anchors; anything starting with "/" is a route. */
function navHref(id: string) {
  return id.startsWith("/") ? id : `#${id}`
}

export default function Page() {
  // The pricing-only deployment (SITE=pricing) opens straight on the pricing page.
  if (process.env.SITE === "pricing") redirect("/pricing")
  return (
    <div className="min-h-svh bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 md:px-8">
          <div className="flex items-center gap-3 md:gap-6">
            <a href="#top" className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, no optimisation needed */}
              <img
                src="/assets/brand/onlinejobs-logo.svg"
                alt="OnlineJobs.ph"
                width={141}
                height={32}
                className="h-7 w-auto sm:h-8"
              />
              <span aria-hidden="true" className="hidden h-6 w-px bg-border lg:block" />
              <span className="hidden type-label text-muted-foreground lg:inline">
                Design System
              </span>
            </a>
            <DocsTabs active="docs" />
          </div>
          <div className="flex items-center gap-3">
            <DocsSearch nav={nav} />
            <Badge variant="highlight" className="hidden sm:inline-flex">
              v0.1
            </Badge>
            {process.env.SHOW_PROTOTYPE === "true" && (
              <Button asChild size="xs" variant="outline">
                <a href="/prototype">Prototype</a>
              </Button>
            )}
            <Button asChild size="xs" variant="secondary" className="hidden sm:inline-flex">
              <a href="#for-ai">Install</a>
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px] gap-12 px-4 md:px-8">
        <aside className="sticky top-16 hidden h-[calc(100svh-4rem)] w-60 shrink-0 overflow-y-auto py-10 lg:block">
          <nav className="flex flex-col gap-8" aria-label="Sections">
            {nav.map((g) => (
              <div key={g.group} className="flex flex-col gap-1">
                <span className="px-3 pb-1 type-caption font-semibold tracking-wider text-muted-foreground uppercase">
                  {g.group}
                </span>
                {g.items.map((item) => (
                  <a
                    key={item.id}
                    href={navHref(item.id)}
                    className="rounded-lg px-3 py-2 type-body-sm text-foreground/80 transition-colors hover:bg-secondary hover:text-primary"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            ))}
          </nav>
        </aside>

        <main
          id="top"
          className="flex min-w-0 flex-1 flex-col gap-16 py-10 md:py-14"
        >
          <section className="flex flex-col gap-6 rounded-xl bg-secondary p-6 md:p-10">
            <h1 className="max-w-3xl type-display">
              One source of truth for OnlineJobsPH interfaces.
            </h1>
            <p className="max-w-2xl type-body-lg text-muted-foreground">
              Tokens, components, and usage rules for designers, developers, and
              AI agents. Everything on this page is rendered with the real
              components.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <a href="#buttons">Browse components</a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-background"
                asChild
              >
                <a href="#for-ai">Install in a project</a>
              </Button>
            </div>
          </section>

          <nav
            aria-label="Sections"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 lg:hidden"
          >
            {nav
              .flatMap((g) => g.items)
              .map((item) => (
                <a
                  key={item.id}
                  href={navHref(item.id)}
                  className="shrink-0 rounded-full border px-3 py-1.5 type-body-sm whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
          </nav>

          <ColorsSection />
          <Separator />
          <TypographySection />
          <Separator />
          <ShapeSection />
          <Separator />
          <ElevationSection />
          <Separator />
          <IllustrationSection />
          <Separator />
          <ButtonsSection />
          <Separator />
          <FieldsSection />
          <Separator />
          <SearchFieldSection />
          <Separator />
          <MultiSelectSection />
          <Separator />
          <DatePickerSection />
          <Separator />
          <FileUploadSection />
          <Separator />
          <SelectionSection />
          <Separator />
          <CardsSection />
          <Separator />
          <WorkerProfileCardSection />
          <Separator />
          <JobPostCardSection />
          <Separator />
          <ListFormatsSection />
          <Separator />
          <ListItemSection />
          <Separator />
          <SidebarSection />
          <Separator />
          <UpgradeBannerSection />
          <Separator />
          <TopNavSection />
          <Separator />
          <MessageRowSection />
          <Separator />
          <ApplyPointsSection />
          <Separator />
          <ThreadSection />
          <Separator />
          <RatingSection />
          <Separator />
          <EmptyStateSection />
          <Separator />
          <JobListingCardSection />
          <Separator />
          <ApplyPointsSelectSection />
          <Separator />
          <DetailListSection />
          <Separator />
          <PaginationSection />
          <Separator />
          <StepperSection />
          <Separator />
          <ModalsSection />
          <Separator />
          <FeedbackSection />
          <Separator />
          <ForAiSection />
          <Separator />
          <UsageSection />

          <footer className="flex flex-col gap-1 border-t pt-8 type-caption text-muted-foreground">
            <span>
              OnlineJobsPH Design System · maintained by the product design team
            </span>
            <span>Source of truth for tokens: app/globals.css</span>
          </footer>
        </main>
      </div>
      <Toaster />
    </div>
  )
}
