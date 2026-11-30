"use client"

import * as React from "react"
import { ChevronRightIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"
import {
  JobPostCard,
  type JobPostStatus,
} from "@/components/ui/job-post-card"
import { SidebarProvider } from "@/components/ui/sidebar"
import { UpgradeBanner } from "@/components/ui/upgrade-banner"
import { DocSection, Example, Rule } from "@/components/docs/doc-section"
import { EmployerSidebar } from "@/components/docs/screens/employer-sidebar"

export function SidebarSection() {
  return (
    <DocSection
      id="sidebar"
      eyebrow="Components"
      title="Sidebar"
      description="App navigation (shadcn Sidebar). 40px rows, muted icons that turn blue on hover/active, red count pills, a collapsible group, and the account switcher pinned to the bottom."
    >
      <Example
        className="block bg-secondary p-0"
        code={`<SidebarProvider>
  <Sidebar>                       {/* collapses to a sheet on mobile */}
    <SidebarContent>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton asChild isActive>
            <a href="/inbox"><InboxIcon /><span>Inbox</span></a>
          </SidebarMenuButton>
          <SidebarMenuBadge>3</SidebarMenuBadge>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarContent>
    <SidebarFooter>{/* account switcher */}</SidebarFooter>
  </Sidebar>
  <SidebarInset>{/* page */}</SidebarInset>
</SidebarProvider>`}
      >
        <SidebarProvider className="h-[680px] min-h-0">
          <EmployerSidebar collapsible="none" active="Inbox" className="border-r" />
          <div className="flex flex-1 items-center justify-center p-6 text-center type-body-sm text-muted-foreground">
            Page content
          </div>
        </SidebarProvider>
      </Example>
      <ul className="grid gap-3 md:grid-cols-2">
        <Rule kind="do">
          Mark the current page with <code>isActive</code> — it gets the tinted
          background, blue icon and semibold label.
        </Rule>
        <Rule kind="dont">
          Put more than ~10 items at the top level. Group secondary links under
          a <code>SidebarSeparator</code> or a collapsible.
        </Rule>
      </ul>
    </DocSection>
  )
}

export function JobPostCardSection() {
  const [statuses, setStatuses] = React.useState<JobPostStatus[]>([
    "active",
    "paused",
    "archived",
  ])
  const samples = [
    { title: "Seeking a Frontend Developer for a React Application", applicants: 25, hits: 418, newApplications: 3 },
    { title: "Full-time Virtual Assistant (US Hours)", applicants: 12, hits: 230, newApplications: 0 },
    { title: "Customer Support Specialist — Live Chat", applicants: 63, hits: 1204, newApplications: 0 },
  ]

  return (
    <DocSection
      id="job-post-card"
      eyebrow="Components"
      title="Job post card"
      description="One of the employer's job posts. The status badge doubles as a dropdown to change status; new applications show as a red count on the CTA."
    >
      <Example
        className="grid items-stretch gap-4 bg-secondary md:grid-cols-3"
        code={`<JobPostCard
  title="Seeking a Frontend Developer for a React Application"
  status={status}                 // "active" | "paused" | "archived"
  onStatusChange={setStatus}      // omit for a read-only badge
  applicants={25}
  hits={418}
  postedOn="May 13, 2021"
  newApplications={3}
  applicationsHref="/jobs/123/applications"
  menu={<>
    <DropdownMenuItem>Edit post</DropdownMenuItem>
    <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
  </>}
/>`}
      >
        {samples.map((s, i) => (
          <JobPostCard
            key={s.title}
            {...s}
            status={statuses[i]}
            onStatusChange={(next) =>
              setStatuses((all) => all.map((v, j) => (j === i ? next : v)))
            }
            postedOn="May 13, 2021"
            applicationsHref="#job-post-card"
            menu={
              <>
                <DropdownMenuItem>Edit post</DropdownMenuItem>
                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
              </>
            }
          />
        ))}
      </Example>
      <ul className="grid gap-3 md:grid-cols-2">
        <Rule kind="do">
          Show several in a <code>Carousel</code> or a responsive grid — each
          card stretches to its row height.
        </Rule>
        <Rule kind="dont">
          Put destructive actions on the card face — keep Delete inside the •••
          menu, then confirm with an AlertDialog.
        </Rule>
      </ul>
    </DocSection>
  )
}

export function UpgradeBannerSection() {
  return (
    <DocSection
      id="upgrade-banner"
      eyebrow="Components"
      title="Upgrade banner"
      description="Full-width upsell on brand blue. At most one per page. Fields inside it automatically get a white fill (it's a tinted surface)."
    >
      <Example
        className="block"
        code={`<UpgradeBanner
  title="Upgrade to hire staff"
  illustration={<img src="/assets/illustrations/staff.svg" alt="" />}
  action={<Button variant="inverse">Upgrade my account</Button>}
>
  <p><strong>Note:</strong> You can't hire from a free account…
    <a href="/safety">This protects you from scams.</a></p>
</UpgradeBanner>`}
      >
        <UpgradeBanner
          title="Upgrade to hire staff"
          action={<Button variant="inverse">Upgrade my account</Button>}
        >
          <p>
            <strong>Note:</strong> You can&rsquo;t hire from a free account —
            it lets you gauge whether the talent exists.{" "}
            <a href="#upgrade-banner">This protects you from scams.</a>
          </p>
        </UpgradeBanner>
      </Example>
      <ul className="grid gap-3 md:grid-cols-2">
        <Rule kind="do">
          Use the <code>inverse</code> button for its CTA — white with blue
          text stands out on the blue without adding a third color.
        </Rule>
        <Rule kind="dont">
          Use white-at-opacity text on the blue — the banner already uses
          hand-picked light blues for secondary copy.
        </Rule>
      </ul>
    </DocSection>
  )
}

const people = [
  { name: "Juan Dela Cruz", text: "Excited to collaborate with everyone! I have been waiting for this opportunity for a long time.", time: "2m" },
  { name: "Lia Reyes", text: "Looking forward to contributing!", time: "1h" },
  { name: "Carlos Garcia", text: "Happy to join the project!", time: "Yesterday" },
]

export function ListItemSection() {
  return (
    <DocSection
      id="list-item"
      eyebrow="Components"
      title="List item"
      description="Rows for inboxes, notifications, and settings lists (shadcn Item). 12px radius, tinted hover when the row is a link."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Example
          title="Inbox rows"
          className="block"
          code={`<ItemGroup>
  <Item asChild>
    <a href="/inbox/juan">
      <ItemMedia><Avatar>…</Avatar></ItemMedia>
      <ItemContent>
        <ItemTitle>Juan Dela Cruz</ItemTitle>
        <ItemDescription>Excited to collaborate…</ItemDescription>
      </ItemContent>
    </a>
  </Item>
  <ItemSeparator />
</ItemGroup>`}
        >
          <ItemGroup className="gap-0">
            {people.map((p, i) => (
              <React.Fragment key={p.name}>
                {i > 0 && <ItemSeparator className="my-1" />}
                <Item asChild>
                  <a href="#list-item">
                    <ItemMedia>
                      <Avatar className="size-10">
                        <AvatarFallback className="bg-blue-100 type-label font-semibold text-primary">
                          {p.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                        </AvatarFallback>
                      </Avatar>
                    </ItemMedia>
                    <ItemContent className="gap-0.5">
                      <ItemTitle>{p.name}</ItemTitle>
                      <ItemDescription className="line-clamp-1">{p.text}</ItemDescription>
                    </ItemContent>
                    <ItemActions className="self-start type-caption text-muted-foreground">
                      {p.time}
                    </ItemActions>
                  </a>
                </Item>
              </React.Fragment>
            ))}
          </ItemGroup>
        </Example>
        <Example title="Outline & sizes" className="flex-col flex-nowrap items-stretch">
          <Item variant="outline">
            <ItemContent>
              <ItemTitle>Email notifications</ItemTitle>
              <ItemDescription>New applicants and messages.</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="outline" size="xs">
                Manage
              </Button>
            </ItemActions>
          </Item>
          <Item variant="muted" size="sm" asChild>
            <a href="#list-item">
              <ItemContent>
                <ItemTitle>
                  Billing <Badge variant="count">1</Badge>
                </ItemTitle>
              </ItemContent>
              <ItemActions>
                <ChevronRightIcon className="size-4 text-muted-foreground" />
              </ItemActions>
            </a>
          </Item>
        </Example>
      </div>
    </DocSection>
  )
}
