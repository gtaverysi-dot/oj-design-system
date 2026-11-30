"use client"

import * as React from "react"
import { EyeIcon, MoreHorizontalIcon, PinIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DataList,
  DataListCell,
  DataListHead,
  DataListHeader,
  DataListRow,
  IdScoreBadge,
  PersonCell,
} from "@/components/ui/data-list"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { JobPostCard, type JobPostStatus } from "@/components/ui/job-post-card"
import { SearchField } from "@/components/ui/search-field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ViewSwitch } from "@/components/ui/view-switch"
import { WorkerProfileCard } from "@/components/ui/worker-profile-card"
import { DocSection, Example, Rule } from "@/components/docs/doc-section"
import { useIsMobile } from "@/hooks/use-mobile"

/* ---------------------------------------------------------------- Job posts */

const posts: {
  title: string
  status: JobPostStatus
  applicants: number
  hits: number
  postedOn: string
  posted: number
  newApplications?: number
}[] = [
  { title: "Seeking a Frontend Developer for a React Application", status: "active", applicants: 25, hits: 418, postedOn: "Nov 24, 2026", posted: 20261124, newApplications: 3 },
  { title: "Bookkeeper for a Small E-commerce Store (Xero)", status: "active", applicants: 41, hits: 906, postedOn: "Nov 18, 2026", posted: 20261118, newApplications: 12 },
  { title: "Full-time Virtual Assistant (US Hours)", status: "paused", applicants: 12, hits: 230, postedOn: "Oct 30, 2026", posted: 20261030 },
  { title: "Customer Support Specialist — Live Chat", status: "archived", applicants: 63, hits: 1204, postedOn: "Aug 2, 2026", posted: 20260802 },
]

function JobPostsDemo() {
  const [query, setQuery] = React.useState("")
  const [sort, setSort] = React.useState("newest")
  const [statuses, setStatuses] = React.useState(() =>
    Object.fromEntries(posts.map((p) => [p.title, p.status]))
  )
  const shown = posts
    .filter((p) => p.title.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) =>
      sort === "newest" ? b.posted - a.posted : sort === "oldest" ? a.posted - b.posted : b.applicants - a.applicants
    )

  return (
    <div className="@container flex flex-col gap-4">
      <div data-density="compact" className="flex flex-wrap items-center gap-3">
        <SearchField
          size="compact"
          placeholder="Search your posts"
          value={query}
          onValueChange={setQuery}
          className="w-full @md:w-60"
        />
        <Select value={sort} onValueChange={setSort}>
          <SelectTrigger aria-label="Sort posts" className="w-full @md:w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper">
            <SelectGroup>
              <SelectItem value="newest">Newest first</SelectItem>
              <SelectItem value="oldest">Oldest first</SelectItem>
              <SelectItem value="applicants">Most applicants</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      {shown.length ? (
        <div className="grid gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3">
          {shown.map((p) => (
            <JobPostCard
              key={p.title}
              title={p.title}
              status={statuses[p.title]}
              onStatusChange={(s) => setStatuses((m) => ({ ...m, [p.title]: s }))}
              applicants={p.applicants}
              hits={p.hits}
              postedOn={p.postedOn}
              newApplications={p.newApplications}
              applicationsHref="#list-formats"
              menu={
                <>
                  <DropdownMenuItem>Edit post</DropdownMenuItem>
                  <DropdownMenuItem>Duplicate</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
                </>
              }
            />
          ))}
        </div>
      ) : (
        <p className="py-8 text-center type-body-sm text-muted-foreground">
          No posts match “{query.trim()}”.
        </p>
      )}
    </div>
  )
}

/* ----------------------------------------------------------- Pinned workers */

const pinnedWorkers = [
  { name: "Maria Santos", title: "Graphics Designer / Virtual Assistant", id: 72, type: "Full-time", pay: "$6.25/hour ($1,100/month)", payShort: "$6.25/hr", skill: "Office & Admin VA", years: "5+ yrs", active: "Yesterday" },
  { name: "Jomar Reyes", title: "Bookkeeper / Xero & QuickBooks", id: 88, type: "Part-time", pay: "$7.50/hour", payShort: "$7.50/hr", skill: "Bookkeeping", years: "3+ yrs", active: "Today" },
  { name: "Lia Reyes", title: "Customer Support Specialist", id: 64, type: "Full-time", pay: "$900/month", payShort: "$900/mo", skill: "Customer service", years: "2+ yrs", active: "2 days ago" },
  { name: "Paolo Cruz", title: "Shopify Developer", id: 91, type: "Gig", pay: "$12/hour", payShort: "$12/hr", skill: "Shopify", years: "4+ yrs", active: "Last week" },
]

function PinButton({ name, pinned, onPinnedChange }: { name: string; pinned: boolean; onPinnedChange: (v: boolean) => void }) {
  return (
    <Button
      variant={pinned ? "secondary" : "ghost"}
      size="icon-sm"
      aria-pressed={pinned}
      aria-label={`${pinned ? "Unpin" : "Pin"} ${name}`}
      onClick={() => onPinnedChange(!pinned)}
      className={pinned ? "border border-blue-200" : undefined}
    >
      <PinIcon className={pinned ? "fill-current" : undefined} />
    </Button>
  )
}

function PinnedWorkersDemo() {
  const isMobile = useIsMobile()
  const [chosen, setChosen] = React.useState<"cards" | "compact">("compact")
  const [pinned, setPinned] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(pinnedWorkers.map((w) => [w.name, true]))
  )
  // Phones always get the compact rows; the switch is desktop only.
  const view = isMobile ? "compact" : chosen
  const pin = (name: string) => (v: boolean) => setPinned((p) => ({ ...p, [name]: v }))

  return (
    <div className="flex flex-col gap-4">
      <div data-density="compact" className="flex flex-wrap items-center gap-3">
        <SearchField size="compact" placeholder="Search pinned workers" className="w-full md:w-60" />
        <ViewSwitch value={chosen} onValueChange={setChosen} className="hidden md:inline-flex" />
      </div>

      {view === "cards" ? (
        <div className="flex flex-col gap-4">
          {pinnedWorkers.slice(0, 2).map((w) => (
            <WorkerProfileCard
              key={w.name}
              name={w.name}
              title={w.title}
              idProofScore={w.id}
              lookingFor={`${w.type} work at ${w.pay}`}
              education="Bachelors Degree"
              lastActive={w.active}
              description="Detail-oriented and reliable. Five years supporting US and Australian small businesses with admin, design and customer work."
              skills={[{ name: w.skill, experience: w.years }]}
              profileHref="#list-formats"
              pinned={pinned[w.name]}
              onPinnedChange={pin(w.name)}
            />
          ))}
        </div>
      ) : (
        <DataList
          aria-label="Pinned workers"
          columns="minmax(0,1.5fr) minmax(0,1fr) minmax(0,8.5rem) 5.5rem 11rem"
        >
          <DataListHeader>
            <DataListHead>Worker</DataListHead>
            <DataListHead>Looking for</DataListHead>
            <DataListHead>Top skill</DataListHead>
            <DataListHead>Last active</DataListHead>
            <DataListHead />
          </DataListHeader>
          {pinnedWorkers.map((w) => (
            <DataListRow key={w.name}>
              <DataListCell mobile="main">
                <PersonCell
                  name={w.name}
                  title={w.title}
                  href="#list-formats"
                  badge={<IdScoreBadge score={w.id} />}
                  mobileMeta={`${w.type} · ${w.payShort} · ${w.active}`}
                />
              </DataListCell>
              <DataListCell label="Looking for" mobile="hidden">
                <p className="truncate">{w.type}</p>
                <p className="truncate type-caption text-muted-foreground">{w.pay}</p>
              </DataListCell>
              <DataListCell label="Top skill" mobile="hidden">
                <span className="inline-flex max-w-full rounded-lg bg-muted px-2.5 py-1">
                  <span className="truncate">
                    {w.skill}: <span className="font-semibold">{w.years}</span>
                  </span>
                </span>
              </DataListCell>
              <DataListCell label="Last active" mobile="hidden" className="text-muted-foreground">
                {w.active}
              </DataListCell>
              <DataListCell mobile="aside" align="end" className="flex items-center gap-2">
                <PinButton name={w.name} pinned={pinned[w.name]} onPinnedChange={pin(w.name)} />
                <Button variant="outline" size="sm" asChild className="@max-3xl/list:hidden">
                  <a href="#list-formats">
                    <EyeIcon data-icon="inline-start" />
                    View profile
                  </a>
                </Button>
              </DataListCell>
            </DataListRow>
          ))}
        </DataList>
      )}
    </div>
  )
}

/* ------------------------------------------------------------ Hired workers */

const hired = [
  { name: "Maria Santos", title: "Graphics Designer / Virtual Assistant", since: "Since Nov 3, 2026 · Quezon City", pay: "$1,100/month", hours: "8 hrs/day" },
  { name: "Jomar Reyes", title: "Bookkeeper / Xero & QuickBooks", since: "Since Sep 12, 2026 · Cebu City", pay: "$7.50/hour", hours: "4 hrs/day" },
  { name: "Lia Reyes", title: "Customer Support Specialist", since: "Since Jun 30, 2026 · Davao City", pay: "$900/month", hours: "8 hrs/day" },
]

function HiredWorkersDemo() {
  return (
    <DataList aria-label="Hired workers" labels="inline" columns="minmax(0,1fr) 6.5rem 5rem 12.5rem">
      {hired.map((w) => (
        <DataListRow key={w.name} className="@3xl/list:py-5">
          <DataListCell mobile="main">
            <PersonCell
              name={w.name}
              title={w.title}
              meta={w.since}
              badge={<Badge variant="success">Hired</Badge>}
            />
          </DataListCell>
          <DataListCell label="Pay" mobile="half" className="font-medium">
            {w.pay}
          </DataListCell>
          <DataListCell label="Hours" mobile="half" className="font-medium">
            {w.hours}
          </DataListCell>
          <DataListCell align="end" className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="@max-3xl/list:flex-1">
              Pay with EasyPay
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon-sm" aria-label={`More actions for ${w.name}`}>
                  <MoreHorizontalIcon />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  <DropdownMenuItem>View profile</DropdownMenuItem>
                  <DropdownMenuItem>Message</DropdownMenuItem>
                  <DropdownMenuItem>Hours in Timeproof</DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">End contract</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </DataListCell>
        </DataListRow>
      ))}
    </DataList>
  )
}

/* -------------------------------------------------------------------- Table */

const timesheet = [
  { name: "Maria Santos", role: "Virtual assistant", status: "Paid", hours: 38.5, rate: 6.25 },
  { name: "Jomar Reyes", role: "Bookkeeper", status: "Pending", hours: 20, rate: 7.5 },
  { name: "Lia Reyes", role: "Customer support", status: "Paid", hours: 40, rate: 5.5 },
  { name: "Paolo Cruz", role: "Shopify developer", status: "Overdue", hours: 12, rate: 12 },
]
const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" })
const hrs = (n: number) => `${Math.floor(n)}:${String(Math.round((n % 1) * 60)).padStart(2, "0")}`
const statusVariant = { Paid: "success", Pending: "warning", Overdue: "destructive" } as const

function TimesheetDemo() {
  const totalH = timesheet.reduce((a, r) => a + r.hours, 0)
  const totalA = timesheet.reduce((a, r) => a + r.hours * r.rate, 0)
  return (
    <div className="overflow-hidden rounded-xl border">
      <Table header="tinted">
        <TableHeader>
          <TableRow>
            <TableHead>Worker</TableHead>
            <TableHead>Status</TableHead>
            <TableHead numeric>Hours</TableHead>
            <TableHead numeric>Rate</TableHead>
            <TableHead numeric>Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {timesheet.map((r) => (
            <TableRow key={r.name}>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium">{r.name}</span>
                  <span className="type-caption text-muted-foreground">{r.role}</span>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant={statusVariant[r.status as keyof typeof statusVariant]}>{r.status}</Badge>
              </TableCell>
              <TableCell numeric>{hrs(r.hours)}</TableCell>
              <TableCell numeric className="text-muted-foreground">{money(r.rate)}/hr</TableCell>
              <TableCell numeric className="font-semibold">{money(r.hours * r.rate)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow className="hover:bg-transparent">
            <TableCell colSpan={2}>Total</TableCell>
            <TableCell numeric>{hrs(totalH)}</TableCell>
            <TableCell />
            <TableCell numeric>{money(totalA)}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  )
}

/* ------------------------------------------------------------------ Section */

export function ListFormatsSection() {
  return (
    <DocSection
      id="list-formats"
      eyebrow="Components"
      title="Lists & tables"
      description="Four ways to show many items. Job posts are a card grid. Saved workers (Pinned, Hired) are row lists that stack on phones. Money and hours go in a Table."
    >
      <Example
        className="block"
        title="Job posts: card grid"
        description="Compact search and sort above a grid of JobPostCards: 1 column on phones, 2 from 42rem, 3 from 64rem. No status tabs; status lives on each card."
        code={`<div data-density="compact" className="flex flex-wrap gap-3">
  <SearchField size="compact" placeholder="Search your posts" className="w-full md:w-60" />
  <Select value={sort} onValueChange={setSort}>
    <SelectTrigger aria-label="Sort posts" className="w-full md:w-44"><SelectValue /></SelectTrigger>
    <SelectContent position="popper">…Newest first · Oldest first · Most applicants</SelectContent>
  </Select>
</div>
<div className="@container">
  <div className="grid gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3">
    {posts.map((p) => <JobPostCard key={p.id} {...p} />)}
  </div>
</div>`}
      >
        <JobPostsDemo />
      </Example>

      <Example
        className="block"
        title="Pinned workers: cards or compact"
        description="Desktop offers a Cards / Compact switch. Phones always show the compact rows, with no switch. Tap anywhere on a row to open the profile; the pin button still works on its own."
        code={`const view = isMobile ? "compact" : chosen

<ViewSwitch value={chosen} onValueChange={setChosen} className="hidden md:inline-flex" />

<DataList aria-label="Pinned workers"
  columns="minmax(0,1.5fr) minmax(0,1fr) minmax(0,8.5rem) 5.5rem 11rem">
  <DataListHeader>
    <DataListHead>Worker</DataListHead>
    <DataListHead>Looking for</DataListHead>
    <DataListHead>Top skill</DataListHead>
    <DataListHead>Last active</DataListHead>
    <DataListHead />
  </DataListHeader>
  <DataListRow>
    <DataListCell mobile="main">
      <PersonCell name="Maria Santos" title="Graphics Designer" href="/workers/123"
        badge={<IdScoreBadge score={72} />}
        mobileMeta="Full-time · $6.25/hr · Yesterday" />
    </DataListCell>
    <DataListCell label="Looking for" mobile="hidden">Full-time · $6.25/hour</DataListCell>
    <DataListCell label="Top skill" mobile="hidden">…</DataListCell>
    <DataListCell label="Last active" mobile="hidden">Yesterday</DataListCell>
    <DataListCell mobile="aside" align="end" className="flex gap-2">
      <Button variant="secondary" size="icon-sm" aria-pressed aria-label="Unpin Maria Santos"><PinIcon /></Button>
      <Button variant="outline" size="sm" className="@max-3xl/list:hidden">View profile</Button>
    </DataListCell>
  </DataListRow>
</DataList>`}
      >
        <PinnedWorkersDemo />
      </Example>

      <Example
        className="block"
        title="Hired workers: rows with inline facts"
        description="No column header: each fact carries its own small label. One outline action per row (Pay with EasyPay) and the rest in the ••• menu."
        code={`<DataList aria-label="Hired workers" labels="inline"
  columns="minmax(0,1fr) 6.5rem 5rem 12.5rem">
  <DataListRow>
    <DataListCell mobile="main">
      <PersonCell name="Maria Santos" title="Graphics Designer"
        meta="Since Nov 3, 2026 · Quezon City"
        badge={<Badge variant="success">Hired</Badge>} />
    </DataListCell>
    <DataListCell label="Pay" mobile="half" className="font-medium">$1,100/month</DataListCell>
    <DataListCell label="Hours" mobile="half" className="font-medium">8 hrs/day</DataListCell>
    <DataListCell align="end" className="flex gap-2">
      <Button variant="outline" size="sm">Pay with EasyPay</Button>
      <DropdownMenu>…</DropdownMenu>
    </DataListCell>
  </DataListRow>
</DataList>`}
      >
        <HiredWorkersDemo />
      </Example>

      <Example
        className="block"
        title="Table: timesheets and billing"
        description={<>Numbers that people compare down a column. Put <code>numeric</code> on money and hours (right-aligned, even digits). Wide tables scroll sideways on phones instead of stacking.</>}
        code={`<Table header="tinted" density="default">   // compact 40 · default 48 · comfortable 56
  <TableHeader><TableRow>
    <TableHead>Worker</TableHead><TableHead>Status</TableHead>
    <TableHead numeric>Hours</TableHead><TableHead numeric>Amount</TableHead>
  </TableRow></TableHeader>
  <TableBody>…</TableBody>
  <TableFooter>…Total</TableFooter>
</Table>`}
      >
        <TimesheetDemo />
      </Example>

      <ul className="grid gap-3 md:grid-cols-2">
        <Rule kind="do">
          Use <code>DataList</code> for people and records people act on, and{" "}
          <code>Table</code> for figures people compare (hours, pay, invoices).
        </Rule>
        <Rule kind="do">
          Show compact rows on phones. Hide the view switch there.
        </Rule>
        <Rule kind="dont">
          Add status tabs above job posts. Status is on each card; search and
          sort are enough.
        </Rule>
        <Rule kind="dont">
          Put more than one text button in a row. Extra actions go in the
          ••• menu.
        </Rule>
      </ul>
    </DocSection>
  )
}
