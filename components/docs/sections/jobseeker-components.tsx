"use client"

import * as React from "react"
import {
  BriefcaseIcon,
  CalendarIcon,
  CircleDollarSignIcon,
  ClockIcon,
  UsersIcon,
} from "lucide-react"

import { ApplyPointsSelect } from "@/components/ui/apply-points-select"
import { DetailItem, DetailList } from "@/components/ui/detail-list"
import { JobListingCard } from "@/components/ui/job-listing-card"
import { JobTypeBadge } from "@/components/ui/job-type-badge"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { DocSection, Example, Rule } from "@/components/docs/doc-section"

export function JobListingCardSection() {
  const [saved, setSaved] = React.useState(false)
  return (
    <DocSection
      id="job-listing-card"
      eyebrow="Components"
      title="Job listing card"
      description="One job in the jobseeker’s search results. The whole card opens the job; Save is its own toggle. Salary gets the weight after the title; the type pill is color-coded and skills stay quiet."
    >
      <Example
        className="flex-col flex-nowrap items-stretch bg-secondary"
        code={`<JobListingCard
  title="Graphic Designer for E-commerce Brand"
  href="/jobs/123"
  employer="Brightside Goods"
  type="Full-time"
  salary="$900–$1,100/mo"
  posted="2026-09-29 13:45:03"
  excerpt="We sell home goods online and need a designer…"
  skills={["Graphic Design", "Canva", "Figma", "Photoshop", "Email Design"]}
  isNew
  saved={saved}
  onSavedChange={setSaved}
/>`}
      >
        <JobListingCard
          title="Graphic Designer for E-commerce Brand"
          href="#job-listing-card"
          employer="Brightside Goods"
          type="Full-time"
          salary="$900–$1,100/mo"
          posted="2026-09-29 13:45:03"
          excerpt="We sell home goods online and need a designer to own our social graphics, product images and email banners."
          skills={["Graphic Design", "Canva", "Figma", "Photoshop", "Email Design"]}
          isNew
          saved={saved}
          onSavedChange={setSaved}
        />
        <JobListingCard
          title="Admin Assistant for Real Estate Team"
          href="#job-listing-card"
          employer="Keystone Realty"
          type="Part-time"
          salary="$350–$400/mo"
          posted="2026-09-20 09:30:12"
          excerpt="Keep listings, contracts and our CRM up to date for a busy team of five agents."
          skills={["Virtual Assistant", "Data Entry", "CRM"]}
          onSavedChange={() => {}}
        />
      </Example>
      <Example
        title="Employment type colors"
        description="JobTypeBadge gives each type its own color so a list is easy to scan. The card uses it for you; reuse it on the job post page."
        code={`<JobTypeBadge type="Full-time" />  // blue
<JobTypeBadge type="Part-time" />  // green
<JobTypeBadge type="Gig" />        // amber`}
      >
        <JobTypeBadge type="Full-time" />
        <JobTypeBadge type="Part-time" />
        <JobTypeBadge type="Gig" />
      </Example>
      <ul className="grid gap-3 md:grid-cols-2">
        <Rule kind="do">
          Use <code>isNew</code> for jobs posted in the last 24 hours — it’s the
          only pill next to the title.
        </Rule>
        <Rule kind="dont">
          Show more than four skill chips; the card collapses the rest into
          “+N more”.
        </Rule>
      </ul>
    </DocSection>
  )
}

export function ApplyPointsSelectSection() {
  const [points, setPoints] = React.useState(2)
  return (
    <DocSection
      id="apply-points-select"
      eyebrow="Components"
      title="Apply points picker"
      description="How many apply points a jobseeker spends on an application — the other side of the Apply points badge employers see. Tiles above the jobseeker’s balance are disabled; arrow keys move between tiles."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Example
          title="Balance of 12"
          className="block"
          code={`<ApplyPointsSelect value={points} onValueChange={setPoints} balance={12} />`}
        >
          <ApplyPointsSelect value={points} onValueChange={setPoints} balance={12} />
        </Example>
        <Example title="Low balance (3)" className="block">
          <ApplyPointsSelect value={1} onValueChange={() => {}} balance={3} />
        </Example>
      </div>
    </DocSection>
  )
}

export function DetailListSection() {
  return (
    <DocSection
      id="detail-list"
      eyebrow="Components"
      title="Detail list"
      description="Key facts as icon + label + value — job overview, employer summary, worker facts. Labels stay small and gray; the value carries the weight."
    >
      <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
        <Example
          title="Stack"
          className="block"
          code={`<DetailList>
  <DetailItem icon={CircleDollarSignIcon} label="Pay">$900–$1,100/mo</DetailItem>
  <DetailItem icon={ClockIcon} label="Hours">8 hrs/day</DetailItem>
</DetailList>`}
        >
          <DetailList>
            <DetailItem icon={CircleDollarSignIcon} label="Pay">$900–$1,100/mo</DetailItem>
            <DetailItem icon={ClockIcon} label="Hours">8 hrs/day</DetailItem>
            <DetailItem icon={BriefcaseIcon} label="Employment type">Full-time</DetailItem>
          </DetailList>
        </Example>
        <Example title="Grid" className="block" code={`<DetailList layout="grid">…</DetailList>`}>
          <DetailList layout="grid">
            <DetailItem icon={CircleDollarSignIcon} label="Pay">$900–$1,100/mo</DetailItem>
            <DetailItem icon={ClockIcon} label="Hours">8 hrs/day</DetailItem>
            <DetailItem icon={CalendarIcon} label="Posted">2026-09-29 13:45:03</DetailItem>
            <DetailItem icon={UsersIcon} label="Applicants">18 so far</DetailItem>
          </DetailList>
        </Example>
      </div>
    </DocSection>
  )
}

export function PaginationSection() {
  const [page, setPage] = React.useState(2)
  const pages = [1, 2, 3]
  return (
    <DocSection
      id="pagination"
      eyebrow="Components"
      title="Pagination"
      description="For long result lists (shadcn Pagination). 40px page buttons, the current page outlined. Use real links; for client-side paging, prevent the default and set the page."
    >
      <Example
        code={`<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="?page=1" /></PaginationItem>
    <PaginationItem><PaginationLink href="?page=2" isActive>2</PaginationLink></PaginationItem>
    <PaginationItem><PaginationEllipsis /></PaginationItem>
    <PaginationItem><PaginationNext href="?page=3" /></PaginationItem>
  </PaginationContent>
</Pagination>`}
      >
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#pagination"
                onClick={(e) => {
                  e.preventDefault()
                  setPage((p) => Math.max(1, p - 1))
                }}
              />
            </PaginationItem>
            {pages.map((p) => (
              <PaginationItem key={p}>
                <PaginationLink
                  href="#pagination"
                  isActive={p === page}
                  onClick={(e) => {
                    e.preventDefault()
                    setPage(p)
                  }}
                >
                  {p}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#pagination" onClick={(e) => e.preventDefault()}>
                12
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext
                href="#pagination"
                onClick={(e) => {
                  e.preventDefault()
                  setPage((p) => Math.min(3, p + 1))
                }}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </Example>
    </DocSection>
  )
}
