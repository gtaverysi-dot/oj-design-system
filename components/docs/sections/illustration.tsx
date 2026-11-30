import { existsSync } from "node:fs"
import path from "node:path"
import { ArrowUpRightIcon, ImageIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Illustration } from "@/components/ui/illustration"
import { cn } from "@/lib/utils"
import { DocSection, Example, Rule } from "@/components/docs/doc-section"
import { illustrationGroups, undrawSearchUrl } from "@/components/docs/illustrations"

const sizes = [
  { size: "sm", px: "96px", h: "h-24", use: "Inside cards, dialogs and sheets" },
  { size: "md", px: "160px", h: "h-40", use: "Page-level empty states and confirmations" },
  { size: "lg", px: "240px", h: "h-60", use: "Full-page states: 404, errors, onboarding" },
] as const

const standard = [
  { label: "Source", value: "unDraw (undraw.co)", note: "Flat shapes, soft grays, people doing the task. No 3D, photos, gradients or other packs." },
  { label: "Accent", value: "#003399", note: "Set unDraw’s color picker to primary blue before downloading. Keep its grays as they are." },
  { label: "Format", value: "SVG", note: "Saved as public/assets/illustrations/<name>.svg, rendered with <Illustration>." },
  { label: "Surface", value: "White or #F2F6FD", note: "Never on brand blue — the accent disappears into it." },
]

/** Files each app downloads into public/assets/illustrations (checked at build time). */
const hasFile = (file: string) =>
  existsSync(path.join(process.cwd(), "public", "assets", "illustrations", file))

/** Real art when the file is there, otherwise a labelled slot. */
function Art({ file, className, label }: { file: string; className: string; label: string }) {
  return hasFile(file) ? (
    <Illustration src={`/assets/illustrations/${file}`} className={className} />
  ) : (
    <IllustrationSlot className={className} label={label} />
  )
}

/** Docs stand-in for art that each app downloads itself (see license rule). */
function IllustrationSlot({ className, label }: { className: string; label: string }) {
  return (
    <div
      className={cn(
        "flex aspect-[4/3] max-w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-blue-300 bg-secondary px-4 text-center text-primary",
        className
      )}
    >
      <ImageIcon aria-hidden="true" className="size-6" />
      <span className="type-caption">{label}</span>
    </div>
  )
}

export function IllustrationSection() {
  return (
    <DocSection
      id="illustration"
      eyebrow="Foundations"
      title="Illustration"
      description="Spot illustrations from unDraw, recolored to primary blue. They make empty, success and error moments friendlier — one per screen, always next to a heading that says what happened."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {standard.map((s) => (
          <div key={s.label} className="flex flex-col gap-2 rounded-xl border p-5">
            <span className="type-caption text-muted-foreground">{s.label}</span>
            <span className="flex items-center gap-2 type-h6">
              {s.label === "Accent" && <span className="size-4 rounded-full bg-primary" aria-hidden="true" />}
              {s.value}
            </span>
            <p className="type-body-sm text-muted-foreground">{s.note}</p>
          </div>
        ))}
      </div>

      <Example
        title="Sizes"
        description="Three fixed heights; width follows the art. Pick by where the illustration lives, not by how much space is free."
        className="items-end gap-8"
        code={`<Illustration src="/assets/illustrations/empty-mailbox.svg" size="sm" />  // 96px
<Illustration src="/assets/illustrations/empty-mailbox.svg" />            // 160px (md, default)
<Illustration src="/assets/illustrations/page-not-found.svg" size="lg" /> // 240px, 160px on mobile`}
      >
        {sizes.map((s) => (
          <div key={s.size} className="flex flex-col items-start gap-2">
            <Art file={s.size === "lg" ? "page-not-found.svg" : "empty-mailbox.svg"} className={s.h} label={`${s.size} · ${s.px}`} />
            <span className="type-label">{s.size} · {s.px}</span>
            <span className="max-w-48 type-body-sm text-muted-foreground">{s.use}</span>
          </div>
        ))}
      </Example>

      <Example
        title="In an empty state"
        description="Use EmptyMedia’s default variant for art; keep the icon variant for small lists and panels."
        className="justify-center"
        code={`<Empty>
  <EmptyHeader>
    <EmptyMedia>
      <Illustration src="/assets/illustrations/empty-mailbox.svg" />
    </EmptyMedia>
    <EmptyTitle>No messages yet</EmptyTitle>
    <EmptyDescription>When workers reply to your job post, their messages show up here.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent><Button>Post a job</Button></EmptyContent>
</Empty>`}
      >
        <Empty>
          <EmptyHeader>
            <EmptyMedia>
              <Art file="empty-mailbox.svg" className="h-40" label="Empty Mailbox" />
            </EmptyMedia>
            <EmptyTitle>No messages yet</EmptyTitle>
            <EmptyDescription>
              When workers reply to your job post, their messages show up here.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>Post a job</Button>
          </EmptyContent>
        </Empty>
      </Example>

      <div className="flex flex-col gap-4">
        <div className="flex max-w-2xl flex-col gap-1">
          <h3 className="type-h5">Recommended illustrations</h3>
          <p className="type-body-sm text-muted-foreground">
            Picked from unDraw for OJPH moments. Search the title on unDraw, set
            the color to #003399, download the SVG and save it under the file
            name shown.
          </p>
        </div>
        {illustrationGroups.map(({ group, picks }) => (
          <div key={group} className="overflow-hidden rounded-xl border">
            <div className="border-b bg-secondary px-5 py-3 type-label">{group}</div>
            <ul className="divide-y">
              {picks.map((p) => (
                <li
                  key={p.file}
                  className="grid gap-x-6 gap-y-1 px-5 py-3 md:grid-cols-[5rem_13rem_minmax(0,1fr)_12rem_2.5rem] md:items-center"
                >
                  <Art file={p.file} className="h-12" label="Missing" />
                  {p.custom ? (
                    <span className="inline-flex items-center gap-2 type-label">
                      {p.title}
                      <Badge variant="outline">Custom</Badge>
                    </span>
                  ) : (
                    <a
                      href={undrawSearchUrl(p.title)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 type-label text-primary underline-offset-4 hover:underline"
                    >
                      {p.title}
                      <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
                      <span className="sr-only">(opens unDraw)</span>
                    </a>
                  )}
                  <span className="type-body-sm">{p.useFor}</span>
                  <code className="font-mono text-[13px] text-muted-foreground">{p.file}</code>
                  <Badge variant="neutral" className="w-fit">{p.size}</Badge>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <ul className="grid gap-3 md:grid-cols-2">
        <Rule kind="do">
          Use one illustration per screen, paired with a heading, one sentence
          and (if there is one) the next step.
        </Rule>
        <Rule kind="dont">
          Put illustrations in dense UI — tables, list rows, forms, toasts,
          inline errors. Small lists use the icon empty state.
        </Rule>
        <Rule kind="do">
          Recolor to #003399 in unDraw before downloading, and keep the same
          piece for the same moment everywhere.
        </Rule>
        <Rule kind="dont">
          Recolor to green or add a second accent, place art on brand blue, or
          mix in 3D, photo or other illustration styles.
        </Rule>
        <Rule kind="do">
          Leave <code>alt=&quot;&quot;</code> — the heading carries the meaning.
          No attribution is needed.
        </Rule>
        <Rule kind="dont">
          Add unDraw files to the registry or share them as a pack — their
          license only covers using them in your own product.
        </Rule>
      </ul>
    </DocSection>
  )
}
