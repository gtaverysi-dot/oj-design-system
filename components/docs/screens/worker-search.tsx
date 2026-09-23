"use client"

import * as React from "react"
import {
  ClockIcon,
  PlayIcon,
  PlusIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  XIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { WorkerProfileCard } from "@/components/ui/worker-profile-card"

/* -------------------------------------------------------------------------- */
/* Sample data + shared pieces                                                */
/* -------------------------------------------------------------------------- */

const workers = [
  {
    id: "w1",
    name: "Maria Santos",
    title: "Graphics Designer / Virtual Assistant",
    idProofScore: 93,
    lookingFor: "Full-time work (8 hours/day) at $6.25/hour ($1100/month)",
    education: "Bachelors Degree",
    lastActive: "Yesterday",
    description:
      "I’m working as a full-time freelance designer, I'm a passionate Website and Mobile App UI/UX Designer. Specialized in creating good quality User Interface (UI), for startup projects and growing product teams.",
    skills: [
      { name: "Office & Admin Virtual Assistant", experience: "5+ years" },
      { name: "Graphic Design", experience: "< 6 months" },
    ],
  },
  {
    id: "w2",
    name: "Jose Reyes",
    title: "Social Media Manager",
    idProofScore: 81,
    lookingFor: "Part-time work (4 hours/day) at $5/hour ($440/month)",
    education: "College Undergraduate",
    lastActive: "2 hours ago",
    description:
      "Social media manager with 4 years running Facebook, Instagram and TikTok accounts for e-commerce brands. I plan content calendars, write captions, and report on growth every week.",
    skills: [
      { name: "Social Media Marketing", experience: "3–5 years" },
      { name: "Canva", experience: "2–3 years" },
    ],
  },
  {
    id: "w3",
    name: "Ana Dela Cruz",
    title: "Customer Support Specialist",
    idProofScore: 68,
    lookingFor: "Full-time work (8 hours/day) at $4.50/hour ($790/month)",
    education: "Bachelors Degree",
    lastActive: "3 days ago",
    description:
      "Customer support specialist experienced with Zendesk, Gorgias and live chat. Calm under pressure, fast typist, and comfortable covering US time zones.",
    skills: [
      { name: "Customer Service", experience: "5+ years" },
      { name: "Zendesk", experience: "1–2 years" },
    ],
  },
]

const skillOptions = [
  "Virtual Assistant",
  "Graphic Design",
  "Social Media",
  "Customer Support",
  "Web Development",
]

function usePins() {
  const [pins, setPins] = React.useState<Set<string>>(new Set())
  const toggle = (id: string, on: boolean) =>
    setPins((prev) => {
      const next = new Set(prev)
      if (on) next.add(id)
      else next.delete(id)
      return next
    })
  return { pins, toggle }
}

function SearchInput({ id }: { id: string }) {
  return (
    <InputGroup>
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput
        id={id}
        aria-label="Search workers"
        placeholder="Search by skill, title, or keyword"
      />
    </InputGroup>
  )
}

function EmploymentSelect({ id }: { id: string }) {
  return (
    <Select defaultValue="any">
      <SelectTrigger id={id} aria-label="Employment type">
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper">
        <SelectGroup>
          <SelectItem value="any">Any</SelectItem>
          <SelectItem value="full">Full-time</SelectItem>
          <SelectItem value="part">Part-time</SelectItem>
          <SelectItem value="gig">Gig / project</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

function IdProofSelect({ id }: { id: string }) {
  return (
    <Select>
      <SelectTrigger id={id} aria-label="ID Proof score">
        <SelectValue placeholder="Select ID Proof Score" />
      </SelectTrigger>
      <SelectContent position="popper">
        <SelectGroup>
          <SelectItem value="0">Any ID Proof</SelectItem>
          <SelectItem value="50">ID Proof 50+</SelectItem>
          <SelectItem value="75">ID Proof 75+</SelectItem>
          <SelectItem value="90">ID Proof 90+</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

function SortSelect({ id }: { id: string }) {
  return (
    <Select defaultValue="relevant">
      <SelectTrigger id={id} size="sm" aria-label="Sort by" className="w-auto">
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper" align="end">
        <SelectGroup>
          <SelectItem value="relevant">Most relevant</SelectItem>
          <SelectItem value="active">Recently active</SelectItem>
          <SelectItem value="idproof">Highest ID Proof</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

/* Website search-sidebar filters, rebuilt with design-system fields. */
function RangeField({
  id,
  legend,
  icon,
  defaultValue,
}: {
  id: string
  legend: string
  icon: React.ReactNode
  defaultValue?: string
}) {
  return (
    <FieldSet>
      <FieldLegend variant="label">{legend}</FieldLegend>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        {(["Min", "Max"] as const).map((bound, i) => (
          <React.Fragment key={bound}>
            {i === 1 && (
              <span aria-hidden="true" className="text-muted-foreground">
                –
              </span>
            )}
            <InputGroup>
              <InputGroupAddon>{icon}</InputGroupAddon>
              <InputGroupInput
                id={`${id}-${bound.toLowerCase()}`}
                inputMode="numeric"
                placeholder={bound}
                defaultValue={defaultValue}
                aria-label={`${bound} ${legend.toLowerCase()}`}
              />
            </InputGroup>
          </React.Fragment>
        ))}
      </div>
    </FieldSet>
  )
}

function AnySelect({
  id,
  options,
}: {
  id: string
  options: string[]
}) {
  return (
    <Select defaultValue="any">
      <SelectTrigger id={id}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper">
        <SelectGroup>
          <SelectItem value="any">Any</SelectItem>
          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

const discTypes = ["High D", "High I", "High S", "High C"]

function SearchFilters({
  prefix,
  submitLabel = "Refine search results",
}: {
  prefix: string
  submitLabel?: string
}) {
  const [disc, setDisc] = React.useState<string[]>([])
  const toggleDisc = (type: string, on: boolean) =>
    setDisc((d) => (on ? [...d, type] : d.filter((x) => x !== type)))

  return (
    <FieldGroup data-density="compact">
      <div className="flex flex-col gap-1">
        <span className="type-label">Active skill filters</span>
        <Button variant="link" size="xs" className="w-fit">
          <PlusIcon data-icon="inline-start" />
          Add skill filters
        </Button>
      </div>
      <Separator />
      <Field>
        <FieldLabel htmlFor={`${prefix}-type`}>Employment type</FieldLabel>
        <EmploymentSelect id={`${prefix}-type`} />
      </Field>
      <RangeField
        id={`${prefix}-hours`}
        legend="Availability (hours per day)"
        icon={<ClockIcon />}
      />
      <RangeField
        id={`${prefix}-salary`}
        legend="Hourly salary between (USD)"
        icon={<InputGroupText>$</InputGroupText>}
      />
      <Field>
        <FieldLabel
          htmlFor={`${prefix}-id`}
          info="ID Proof Score reflects how verified a worker's identity is."
        >
          ID Proof score
        </FieldLabel>
        <AnySelect id={`${prefix}-id`} options={["50+", "75+", "90+"]} />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${prefix}-active`}>Last active</FieldLabel>
        <AnySelect
          id={`${prefix}-active`}
          options={["Past 24 hours", "Past week", "Past month"]}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${prefix}-iq`}>IQ score</FieldLabel>
        <AnySelect id={`${prefix}-iq`} options={["100+", "110+", "120+"]} />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${prefix}-english`}>English score</FieldLabel>
        <AnySelect
          id={`${prefix}-english`}
          options={["Intermediate+", "Advanced+", "Fluent"]}
        />
      </Field>
      <FieldSet>
        <FieldLegend className="sr-only">Search options</FieldLegend>
        <Field orientation="horizontal">
          <Checkbox id={`${prefix}-descriptions`} />
          <FieldLabel
            htmlFor={`${prefix}-descriptions`}
            info="Also match your keywords against each worker's profile description, not just their title and skills."
          >
            Search profile descriptions
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id={`${prefix}-hired`} />
          <FieldLabel htmlFor={`${prefix}-hired`}>
            Include hired profiles
          </FieldLabel>
        </Field>
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label">Filter by DISC (select up to 2)</FieldLegend>
        {discTypes.map((type) => {
          const checked = disc.includes(type)
          const locked = !checked && disc.length >= 2
          return (
            <Field
              key={type}
              orientation="horizontal"
              data-disabled={locked || undefined}
            >
              <Checkbox
                id={`${prefix}-disc-${type}`}
                checked={checked}
                disabled={locked}
                onCheckedChange={(v) => toggleDisc(type, v === true)}
              />
              <FieldLabel htmlFor={`${prefix}-disc-${type}`}>{type}</FieldLabel>
            </Field>
          )
        })}
      </FieldSet>
      <Button size="sm" className="w-full">
        {submitLabel}
      </Button>
    </FieldGroup>
  )
}

/* Social-proof block that sits under the filters on the website. */
function TestimonialCard() {
  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-4">
        <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-lg bg-muted">
          <Button
            variant="outline"
            size="icon-lg"
            aria-label="Play Ruben's story"
            className="rounded-full border-transparent shadow-md"
          >
            <PlayIcon className="fill-current" />
          </Button>
        </div>
        <figure className="flex flex-col gap-2">
          <blockquote className="type-body">
            &ldquo;OnlineJobs made it super easy for me to run my own
            business.&rdquo;
          </blockquote>
          <figcaption className="type-label font-semibold">Ruben Kanya</figcaption>
        </figure>
        <Button variant="link" className="w-fit" asChild>
          <a href="#worker-search">See more real results</a>
        </Button>
      </CardContent>
    </Card>
  )
}

function Results({
  pins,
  toggle,
  onlyPinned = false,
}: ReturnType<typeof usePins> & { onlyPinned?: boolean }) {
  const list = onlyPinned ? workers.filter((w) => pins.has(w.id)) : workers
  if (list.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
          <span className="type-h6">No pinned workers yet</span>
          <span className="type-body-sm text-muted-foreground">
            Pin a profile to shortlist it here.
          </span>
        </CardContent>
      </Card>
    )
  }
  return (
    <div className="flex flex-col gap-4">
      {list.map((w) => (
        <WorkerProfileCard
          key={w.id}
          {...w}
          nameHidden
          profileHref="#worker-search"
          pinned={pins.has(w.id)}
          onPinnedChange={(on) => toggle(w.id, on)}
        />
      ))}
    </div>
  )
}

function ResultCount({ count = 1284 }: { count?: number }) {
  return (
    <p className="type-body-sm text-muted-foreground">
      <span className="font-semibold text-foreground">
        {count.toLocaleString()}
      </span>{" "}
      workers match your search
    </p>
  )
}

/* -------------------------------------------------------------------------- */
/* A — Sidebar filters                                                        */
/* -------------------------------------------------------------------------- */

export function WorkerSearchSidebar() {
  const pinState = usePins()
  return (
    <div className="flex flex-col gap-6">
      <h2 className="type-h2">Find workers</h2>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="flex h-fit flex-col gap-6">
          <Card size="sm">
            <CardContent>
              <SearchFilters prefix="a" />
            </CardContent>
          </Card>
          <TestimonialCard />
        </aside>

        <div className="flex min-w-0 flex-col gap-4">
          <SearchInput id="a-search" />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <ResultCount />
            <SortSelect id="a-sort" />
          </div>
          <Results {...pinState} />
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* B — Top filter bar                                                         */
/* -------------------------------------------------------------------------- */

export function WorkerSearchTopBar() {
  const pinState = usePins()
  const [chips, setChips] = React.useState(["Graphic Design", "Full-time"])
  return (
    <div className="flex flex-col gap-6">
      <h2 className="type-h2">Find workers</h2>

      <Card size="sm">
        <CardContent className="flex flex-col gap-4">
          <div className="grid gap-3 md:grid-cols-[1fr_200px_180px_auto]">
            <SearchInput id="b-search" />
            <EmploymentSelect id="b-type" />
            <IdProofSelect id="b-id" />
            <Button>Search</Button>
          </div>
          <div className="flex">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="xs">
                  <SlidersHorizontalIcon data-icon="inline-start" />
                  More filters
                </Button>
              </PopoverTrigger>
              <PopoverContent align="start" className="w-80">
                <SearchFilters prefix="b-more" submitLabel="Apply filters" />
              </PopoverContent>
            </Popover>
          </div>
          {chips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="type-body-sm text-muted-foreground">
                Active filters:
              </span>
              {chips.map((chip) => (
                <Badge key={chip} variant="secondary" className="pr-1">
                  {chip}
                  <button
                    type="button"
                    aria-label={`Remove ${chip}`}
                    onClick={() => setChips((c) => c.filter((x) => x !== chip))}
                    className="inline-flex size-4 items-center justify-center rounded-full hover:bg-secondary-hover"
                  >
                    <XIcon />
                  </button>
                </Badge>
              ))}
              <Button variant="link" size="xs" onClick={() => setChips([])}>
                Clear all
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <ResultCount />
        <SortSelect id="b-sort" />
      </div>
      <Results {...pinState} />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* C — Search hero + shortlist tabs, filters in a popover                     */
/* -------------------------------------------------------------------------- */

export function WorkerSearchShortlist() {
  const pinState = usePins()
  const [tab, setTab] = React.useState("all")
  return (
    <div className="flex flex-col gap-6">
      <div data-surface="tinted" className="flex flex-col items-center gap-4 rounded-xl bg-primary px-6 py-10 text-center text-primary-foreground">
        <h2 className="type-h2">Find your next hire</h2>
        <p className="type-body text-blue-100">
          Over 1M Filipino professionals, filtered by skill and ID Proof.
        </p>
        <div className="flex w-full max-w-xl gap-3">
          <div className="flex-1 text-foreground">
            <SearchInput id="c-search" />
          </div>
          <Button variant="highlight">Search</Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-b">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList variant="line">
            <TabsTrigger value="all">All results</TabsTrigger>
            <TabsTrigger value="pinned">
              Pinned
              {pinState.pins.size > 0 && (
                <Badge variant="default" className="h-5 px-1.5">
                  {pinState.pins.size}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="flex items-center gap-3 pb-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm">
                <SlidersHorizontalIcon data-icon="inline-start" />
                Filters
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="max-h-[70vh] w-80 overflow-y-auto">
              <SearchFilters prefix="c" submitLabel="Apply filters" />
            </PopoverContent>
          </Popover>
          <SortSelect id="c-sort" />
        </div>
      </div>

      {tab === "all" && <ResultCount />}
      <Results {...pinState} onlyPinned={tab === "pinned"} />
    </div>
  )
}
