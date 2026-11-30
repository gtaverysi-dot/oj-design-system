"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  DatePicker,
  DateRangePicker,
  type DateRange,
} from "@/components/ui/date-picker"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { FileUpload, FileUploadItem } from "@/components/ui/file-upload"
import { Input } from "@/components/ui/input"
import { MultiSelect } from "@/components/ui/multi-select"
import { SearchField } from "@/components/ui/search-field"
import { Stepper } from "@/components/ui/stepper"
import { DocSection, Example } from "@/components/docs/doc-section"

const skills = [
  "Admin support", "Bookkeeping", "Content writing", "Copywriting", "Customer service",
  "Data entry", "Email marketing", "Facebook ads", "Figma", "Google Ads", "Graphic design",
  "Lead generation", "Project management", "QuickBooks", "Shopify", "Social media management",
  "SEO", "Video editing", "WordPress", "Xero",
].map((l) => ({ value: l, label: l }))

export function MultiSelectSection() {
  const [value, setValue] = React.useState(["Customer service", "Data entry", "Bookkeeping", "SEO"])
  return (
    <DocSection
      id="multi-select"
      eyebrow="Components"
      title="Multi-select"
      description="Pick several items from a long list with search, like skills on a job post. Chosen items show as purple chips, each with its own remove button. After 3 chips the rest collapse into “+N more”."
    >
      <Example
        className="block"
        description="Type to search, Enter to add, Backspace to remove the last chip. With creatable on, items that aren’t in the list can be added too."
        code={`<Field>
  <FieldLabel htmlFor="skills">Skills needed</FieldLabel>
  <MultiSelect
    id="skills"
    options={skills}          // { value, label }[]
    value={value}
    onValueChange={setValue}
    placeholder="Choose skills"
    searchPlaceholder="Search skills"
    maxSelected={5}           // optional cap
    creatable                 // optional: "Add “…”"
  />
  <FieldDescription>Workers with these skills see your job first.</FieldDescription>
</Field>`}
      >
        <Field className="max-w-xl">
          <FieldLabel htmlFor="docs-skills">Skills needed</FieldLabel>
          <MultiSelect
            id="docs-skills"
            options={skills}
            value={value}
            onValueChange={setValue}
            placeholder="Choose skills"
            searchPlaceholder="Search skills"
            maxSelected={5}
            creatable
          />
          <FieldDescription>Workers with these skills see your job first. Up to 5.</FieldDescription>
        </Field>
      </Example>
    </DocSection>
  )
}

const postJobSteps = [
  { title: "Job details", description: "Title and type" },
  { title: "Skills", description: "What they’ll do" },
  { title: "Pay & hours", description: "Rate and schedule" },
  { title: "Review", description: "Check and post" },
]

function StepDemo({ orientation }: { orientation: "horizontal" | "vertical" }) {
  const [current, setCurrent] = React.useState(1)
  const last = postJobSteps.length - 1
  return (
    <div
      className={
        orientation === "vertical"
          ? "grid w-full gap-8 sm:grid-cols-[220px_minmax(0,1fr)]"
          : "flex w-full flex-col gap-8"
      }
    >
      <Stepper steps={postJobSteps} current={current} orientation={orientation} aria-label="Post a job" />
      <div className="flex flex-col gap-6 rounded-xl bg-secondary p-6" data-surface="tinted">
        <div className="flex flex-col gap-1">
          <h3 className="type-h4">{postJobSteps[current].title}</h3>
          <p className="type-body-sm text-muted-foreground">The form for this step goes here.</p>
        </div>
        <div className="flex justify-between gap-3">
          <Button variant="outline" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>
            Back
          </Button>
          <Button disabled={current === last} onClick={() => setCurrent((c) => Math.min(c + 1, last))}>
            {current === last - 1 ? "Review" : current === last ? "Post job" : "Continue"}
          </Button>
        </div>
      </div>
    </div>
  )
}

export function StepperSection() {
  return (
    <DocSection
      id="stepper"
      eyebrow="Components"
      title="Stepper"
      description="Shows where you are in a multi-step flow, like posting a job or ID verification. Numbered circles: done steps get a check, the current step is outlined in blue, upcoming steps are grey. It isn’t clickable; pair it with Back and Continue."
    >
      <Example
        title="Horizontal"
        description="At the top of a form. Under 40rem it shrinks to “Step 2 of 4 · Skills”."
        className="block"
        code={`<Stepper
  steps={[
    { title: "Job details", description: "Title and type" },
    { title: "Skills", description: "What they’ll do" },
    { title: "Pay & hours", description: "Rate and schedule" },
    { title: "Review", description: "Check and post" },
  ]}
  current={step}            // 0-based
  aria-label="Post a job"
/>`}
      >
        <StepDemo orientation="horizontal" />
      </Example>
      <Example
        title="Vertical"
        description="In a side panel next to the form, for longer flows."
        className="block"
        code={`<Stepper steps={steps} current={step} orientation="vertical" aria-label="Post a job" />`}
      >
        <StepDemo orientation="vertical" />
      </Example>
    </DocSection>
  )
}

/* -----------------------------------------------------------------------------
   File upload
----------------------------------------------------------------------------- */
type UploadRow = { id: number; name: string; size: number; progress?: number; error?: string; url?: string }

/** Fake uploads so the progress, done and error states can be seen. */
function useFakeUploads(initial: UploadRow[]) {
  const [items, setItems] = React.useState(initial)
  const nextId = React.useRef(100)
  const timers = React.useRef(new Map<number, ReturnType<typeof setInterval>>())
  React.useEffect(() => {
    const t = timers.current
    return () => t.forEach(clearInterval)
  }, [])
  const add = (files: File[], replace = false) => {
    const fresh = files.map((f) => ({
      id: nextId.current++,
      name: f.name,
      size: f.size,
      progress: 0,
      url: f.type.startsWith("image/") ? URL.createObjectURL(f) : undefined,
    }))
    setItems((l) => (replace ? fresh : [...l, ...fresh]))
    fresh.forEach(({ id }) => {
      const t = setInterval(() => {
        setItems((l) =>
          l.map((it) => {
            if (it.id !== id) return it
            const p = Math.min((it.progress ?? 0) + 10 + Math.random() * 15, 100)
            if (p >= 100) {
              clearInterval(timers.current.get(id))
              timers.current.delete(id)
            }
            return { ...it, progress: p }
          })
        )
      }, 250)
      timers.current.set(id, t)
    })
  }
  const reject = (rej: { file: File; reason: string }[]) =>
    setItems((l) => [...l, ...rej.map((r) => ({ id: nextId.current++, name: r.file.name, size: r.file.size, error: r.reason }))])
  const remove = (id: number) => {
    clearInterval(timers.current.get(id))
    timers.current.delete(id)
    setItems((l) => l.filter((x) => x.id !== id))
  }
  return { items, add, reject, remove }
}

function UploadList({ items, onRemove }: { items: UploadRow[]; onRemove: (id: number) => void }) {
  if (!items.length) return null
  return (
    <ul className="flex flex-col gap-2">
      {items.map((it) => (
        <li key={it.id}>
          <FileUploadItem
            name={it.name}
            size={it.size}
            progress={it.progress}
            error={it.error}
            previewUrl={it.url}
            onRemove={() => onRemove(it.id)}
          />
        </li>
      ))}
    </ul>
  )
}

export function FileUploadSection() {
  const resume = useFakeUploads([
    { id: 1, name: "Resume - Aisha Dela Cruz.pdf", size: 1_240_000, progress: 100 },
    { id: 2, name: "Portfolio samples.docx", size: 3_400_000, progress: 62 },
    { id: 3, name: "Screen recording.mov", size: 48_000_000, error: "This file is over 5 MB." },
  ])
  const attach = useFakeUploads([])
  return (
    <DocSection
      id="file-upload"
      eyebrow="Components"
      title="File upload"
      description="Resumes, ID proof, attachments and photos. It checks type and size before anything uploads, and each file shows its own progress or error underneath. Uploading itself is up to the app."
    >
      <Example
        title="Dropzone"
        description="When the file is the main input of a form (resume, ID proof). Dashed area on the field fill; the icon circle is white so it stays in the grey family. Try dropping a file."
        className="block"
        code={`<Field>
  <FieldLabel htmlFor="resume">Resume</FieldLabel>
  <FileUpload
    id="resume"
    accept=".pdf,.doc,.docx"
    maxSize={5 * 1024 * 1024}
    multiple
    hint="PDF or Word, up to 5 MB each"
    onFilesAdded={upload}
    onFilesRejected={(r) => showErrors(r)}   // { file, reason }[]
  />
</Field>
<ul className="flex flex-col gap-2">
  <li><FileUploadItem name="Resume.pdf" size={1240000} progress={100} onRemove={…} /></li>
  <li><FileUploadItem name="Portfolio.docx" size={3400000} progress={62} onRemove={…} /></li>
  <li><FileUploadItem name="Recording.mov" size={48000000} error="This file is over 5 MB." onRemove={…} /></li>
</ul>`}
      >
        <div className="flex max-w-xl flex-col gap-3">
          <Field>
            <FieldLabel htmlFor="docs-resume">Resume</FieldLabel>
            <FileUpload
              id="docs-resume"
              accept=".pdf,.doc,.docx"
              maxSize={5 * 1024 * 1024}
              multiple
              hint="PDF or Word, up to 5 MB each"
              onFilesAdded={(f) => resume.add(f)}
              onFilesRejected={resume.reject}
            />
          </Field>
          <UploadList items={resume.items} onRemove={resume.remove} />
        </div>
      </Example>
      <Example
        title="Compact"
        description="One outline button for attachments in dense UI: message composer, settings rows, filters. Same checks and the same file list."
        className="block"
        code={`<FileUpload
  variant="compact"
  accept="image/*"
  maxSize={2 * 1024 * 1024}
  hint="JPG, PNG or WebP, up to 2 MB"
  onFilesAdded={upload}
/>`}
      >
        <div className="flex max-w-xl flex-col gap-3">
          <Field>
            <FieldLabel htmlFor="docs-photo">Profile photo</FieldLabel>
            <FileUpload
              id="docs-photo"
              variant="compact"
              accept="image/*"
              maxSize={2 * 1024 * 1024}
              hint="JPG, PNG or WebP, up to 2 MB"
              onFilesAdded={(f) => attach.add(f, true)}
              onFilesRejected={attach.reject}
            />
          </Field>
          <UploadList items={attach.items} onRemove={attach.remove} />
        </div>
      </Example>
    </DocSection>
  )
}

export function SearchFieldSection() {
  const [query, setQuery] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <DocSection
      id="search-field"
      eyebrow="Components"
      title="Search field"
      description="One search box for every search: workers, jobs, your posts, the inbox. Magnifier on the left, a clear button once there's text. Escape clears, Enter searches."
    >
      <Example
        className="block"
        title="Default (48px)"
        description="On search pages and in forms. Type to see the spinner and the clear button."
        code={`<SearchField
  placeholder="Search workers by skill or title"
  value={query}
  onValueChange={setQuery}
  onSearch={(q) => router.push(\`/workers?q=\${q}\`)}
  loading={isFetching}   // spinner in place of the magnifier
/>`}
      >
        <div className="max-w-xl">
          <SearchField
            placeholder="Search workers by skill or title"
            value={query}
            onValueChange={(v) => {
              setQuery(v)
              clearTimeout(timer.current)
              setLoading(v.trim() !== "")
              timer.current = setTimeout(() => setLoading(false), 700)
            }}
            loading={loading}
          />
        </div>
      </Example>

      <Example
        className="block"
        title="Compact (40px)"
        description={<>Toolbars, filter bars and list headers, next to <code>size="sm"</code> buttons. On a tinted surface the field turns white, like every text field.</>}
        code={`<div data-surface="tinted" className="flex gap-3 rounded-xl bg-secondary p-4">
  <SearchField size="compact" placeholder="Search your posts" className="max-w-sm" />
  <Button size="sm" variant="outline">Filters</Button>
</div>`}
      >
        <div data-surface="tinted" className="flex flex-wrap gap-3 rounded-xl bg-secondary p-4">
          <SearchField size="compact" placeholder="Search your posts" defaultValue="Virtual assistant" className="max-w-sm" />
          <Button size="sm" variant="outline" className="bg-background">Filters</Button>
        </div>
      </Example>
    </DocSection>
  )
}

export function DatePickerSection() {
  const [start, setStart] = React.useState<Date | undefined>()
  const [period, setPeriod] = React.useState<DateRange | undefined>()
  const [filter, setFilter] = React.useState<DateRange | undefined>()
  const [report, setReport] = React.useState<DateRange | undefined>()
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return (
    <DocSection
      id="date-picker"
      eyebrow="Components"
      title="Date picker"
      description="One date (start date, deadline) or a range (timesheets, reports). It looks like a text field and opens a calendar. Dates read as “Nov 25, 2026”; ranges as “Nov 22 – 28, 2026”."
    >
      <Example
        className="block"
        title="Single date"
        description="In a form it takes the height of the text fields beside it: 48px here."
        code={`<Field>
  <FieldLabel htmlFor="start">Start date</FieldLabel>
  <DatePicker
    id="start"
    value={date}
    onValueChange={setDate}
    disabled={{ before: today }}   // optional: no past dates
    clearable
  />
</Field>`}
      >
        <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="docs-dp-title">Job title</FieldLabel>
            <Input id="docs-dp-title" defaultValue="Virtual assistant" />
          </Field>
          <Field>
            <FieldLabel htmlFor="docs-dp-start">Start date</FieldLabel>
            <DatePicker
              id="docs-dp-start"
              value={start}
              onValueChange={setStart}
              disabled={{ before: today }}
              clearable
            />
          </Field>
        </div>
      </Example>

      <Example
        className="block"
        title="Date range"
        description="Two months side by side from 40rem up, one on phones. presets adds quick picks (Today, Last 7 days, Last 30 days, This month, Last month), or pass your own."
        code={`<Field>
  <FieldLabel htmlFor="period">Timesheet period</FieldLabel>
  <DateRangePicker
    id="period"
    value={range}             // { from?: Date, to?: Date }
    onValueChange={setRange}
    presets                   // or [{ label, range: () => ({ from, to }) }]
    clearable
  />
  <FieldDescription>Hours and screenshots in this period are included.</FieldDescription>
</Field>`}
      >
        <Field className="max-w-sm">
          <FieldLabel htmlFor="docs-dp-range">Timesheet period</FieldLabel>
          <DateRangePicker
            id="docs-dp-range"
            value={period}
            onValueChange={setPeriod}
            presets
            clearable
          />
          <FieldDescription>Hours and screenshots in this period are included.</FieldDescription>
        </Field>
      </Example>

      <Example
        className="block"
        title="Next to compact fields"
        description={<>In a <code>data-density="compact"</code> filter bar it drops to 40px with the search field beside it. No extra prop.</>}
        code={`<div data-density="compact" className="flex gap-3">
  <SearchField size="compact" placeholder="Search payments" />
  <DateRangePicker value={range} onValueChange={setRange} presets />
</div>`}
      >
        <div data-density="compact" className="flex max-w-2xl flex-col gap-3 sm:flex-row">
          <SearchField size="compact" placeholder="Search payments" className="sm:flex-1" />
          <DateRangePicker value={filter} onValueChange={setFilter} presets className="sm:w-64" />
        </div>
      </Example>

      <Example
        className="block"
        title="Standalone"
        description={<>No text field next to it (report header, toolbar): add <code>standalone</code>. 40px on phones, 48px from 48rem up.</>}
        code={`<div className="flex items-center justify-between gap-4">
  <h3 className="type-h4">Hours worked</h3>
  <DateRangePicker standalone value={range} onValueChange={setRange} presets />
</div>`}
      >
        <div className="flex max-w-2xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="type-h4">Hours worked</h3>
          <DateRangePicker
            standalone
            value={report}
            onValueChange={setReport}
            presets
            placeholder="All time"
            className="sm:w-64"
          />
        </div>
      </Example>
    </DocSection>
  )
}
