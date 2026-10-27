"use client"

import * as React from "react"
import {
  ClockIcon,
  PlayIcon,
  PlusIcon,
  SearchIcon,
} from "lucide-react"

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
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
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
    lookingFor: "Full-time work (8 hours/day) at $6.25/hr ($1,100/mo)",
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
    lookingFor: "Part-time work (4 hours/day) at $5/hr ($440/mo)",
    education: "College Undergraduate",
    lastActive: "Today",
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
    lookingFor: "Full-time work (8 hours/day) at $4.50/hr ($790/mo)",
    education: "Bachelors Degree",
    lastActive: "Sep 26",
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
  onPlaceholderAction,
}: {
  prefix: string
  submitLabel?: string
  onPlaceholderAction?: (label: string) => void
}) {
  const [disc, setDisc] = React.useState<string[]>([])
  const toggleDisc = (type: string, on: boolean) =>
    setDisc((d) => (on ? [...d, type] : d.filter((x) => x !== type)))

  return (
    <FieldGroup data-density="compact">
      <div className="flex flex-col gap-1">
        <span className="type-label">Active skill filters</span>
        <Button
          variant="link"
          size="xs"
          className="w-fit"
          onClick={() => onPlaceholderAction?.("Add skill filters")}
        >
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
      <Button
        size="sm"
        className="w-full"
        onClick={() => onPlaceholderAction?.(submitLabel)}
      >
        {submitLabel}
      </Button>
    </FieldGroup>
  )
}

/* Social-proof block that sits under the filters on the website. */
function TestimonialCard({
  onPlaceholderAction,
}: {
  onPlaceholderAction?: (label: string) => void
}) {
  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-4">
        <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-lg bg-muted">
          <Button
            variant="outline"
            size="icon-lg"
            aria-label="Play Ruben's story"
            onClick={() => onPlaceholderAction?.("Play Ruben's story")}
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
  onOpenProfile,
}: ReturnType<typeof usePins> & {
  onlyPinned?: boolean
  onOpenProfile?: (id: string) => void
}) {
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
          onClick={
            onOpenProfile
              ? (e) => {
                  // The card's only link is "View profile".
                  if (!(e.target as HTMLElement).closest("a")) return
                  e.preventDefault()
                  onOpenProfile(w.id)
                }
              : undefined
          }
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

export function WorkerSearchSidebar({
  onOpenProfile,
  onPlaceholderAction,
}: {
  /** Called with the worker id on "View profile" (instead of following the link). */
  onOpenProfile?: (id: string) => void
  /** Called for controls with no behaviour in the docs (filter submit, video, add skill). */
  onPlaceholderAction?: (label: string) => void
} = {}) {
  const pinState = usePins()
  return (
    <div className="flex flex-col gap-6">
      <h2 className="type-h2">Find talent</h2>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="flex h-fit flex-col gap-6">
          <Card size="sm">
            <CardContent>
              <SearchFilters prefix="a" onPlaceholderAction={onPlaceholderAction} />
            </CardContent>
          </Card>
          <TestimonialCard onPlaceholderAction={onPlaceholderAction} />
        </aside>

        <div className="flex min-w-0 flex-col gap-4">
          <SearchInput id="a-search" />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <ResultCount />
            <SortSelect id="a-sort" />
          </div>
          <Results {...pinState} onOpenProfile={onOpenProfile} />
        </div>
      </div>
    </div>
  )
}
