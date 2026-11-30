import * as React from "react"
import { cn } from "cn"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

/**
 * DataList — row lists of people or records that must work on phones:
 * Pinned workers (compact view), Hired workers, applicants, team lists.
 *
 * Unlike <Table>, it never scrolls sideways. From 48rem of its own width it
 * lines cells up in columns; below that each row stacks:
 *
 *   ┌ main cell (person) ─────────────┬ aside cell (icon button) ┐
 *   │ full cells, one per line; half cells two per line           │
 *
 * - `columns`: CSS grid-template-columns for the wide layout, e.g.
 *   "minmax(0,1fr) 6.5rem 5rem 12.5rem". Header and rows share it, so they line
 *   line up — use fixed or fr widths, never `auto` (each row would size it
 *   from its own content).
 * - `labels`: "header" → column labels in <DataListHeader>; cell labels are
 *   screen-reader only on wide screens. "inline" → no header; each cell shows
 *   its label above the value (Hired workers). Phones always show labels inline.
 * - `mobile` on a cell: "main" (top-left), "aside" (top-right), "full"
 *   (own line, default), "half" (two side by side) or "hidden".
 * - Make the whole row a link with <PersonCell href>; buttons in the row stay
 *   clickable above it.
 */
type DataListLabels = "header" | "inline"

const DataListContext = React.createContext<{ labels: DataListLabels }>({
  labels: "header",
})

function DataList({
  columns,
  labels = "header",
  className,
  style,
  ...props
}: React.ComponentProps<"div"> & {
  columns: string
  labels?: DataListLabels
}) {
  return (
    <DataListContext.Provider value={{ labels }}>
      <div
        role="list"
        data-slot="data-list"
        data-labels={labels}
        className={cn(
          "@container/list overflow-hidden rounded-xl border bg-card text-card-foreground",
          className
        )}
        style={{ "--data-list-cols": columns, ...style } as React.CSSProperties}
        {...props}
      />
    </DataListContext.Provider>
  )
}

/** Column labels. Visual only (cells carry their own labels for screen readers). */
function DataListHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      data-slot="data-list-header"
      className={cn(
        "hidden h-11 items-center gap-x-4 border-b bg-gray-50 px-6 @3xl/list:grid @3xl/list:grid-cols-(--data-list-cols) @5xl/list:gap-x-6",
        className
      )}
      {...props}
    />
  )
}

function DataListHead({
  className,
  align = "start",
  ...props
}: React.ComponentProps<"div"> & { align?: "start" | "end" }) {
  return (
    <div
      data-slot="data-list-head"
      className={cn(
        "truncate type-caption font-semibold tracking-wide text-muted-foreground uppercase",
        align === "end" && "text-right",
        className
      )}
      {...props}
    />
  )
}

function DataListRow({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="listitem"
      data-slot="data-list-row"
      className={cn(
        "relative flex flex-wrap items-center gap-x-3 gap-y-3 border-b px-4 py-4 transition-colors duration-(--duration-fast) last:border-b-0",
        "@3xl/list:grid @3xl/list:grid-cols-(--data-list-cols) @3xl/list:gap-x-4 @3xl/list:px-6 @5xl/list:gap-x-6",
        // A stretched row link (PersonCell href) sits under every other control.
        "has-[a[data-stretched]]:hover:bg-muted/40 [&_:is(a,button,input,label):not([data-stretched])]:relative [&_:is(a,button,input,label):not([data-stretched])]:z-10",
        className
      )}
      {...props}
    />
  )
}

const mobilePlacement = {
  // Full line, unless an aside cell shares it.
  main: "order-1 grow basis-full [&:has(~[data-mobile=aside])]:basis-0",
  aside: "order-2 ml-auto shrink-0",
  full: "order-3 basis-full",
  half: "order-3 grow basis-[calc(50%-0.375rem)]",
  hidden: "order-3 @max-3xl/list:hidden",
} as const

function DataListCell({
  label,
  mobile = "full",
  align = "start",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Column name. Shown inline on phones; above the value with labels="inline". */
  label?: React.ReactNode
  mobile?: keyof typeof mobilePlacement
  align?: "start" | "end"
}) {
  const { labels } = React.useContext(DataListContext)
  return (
    <div
      data-slot="data-list-cell"
      data-mobile={mobile}
      className={cn(
        "min-w-0 type-body-sm text-foreground",
        mobilePlacement[mobile],
        "@3xl/list:order-none @3xl/list:ml-0",
        align === "end" && "@3xl/list:justify-self-end @3xl/list:text-right",
        className
      )}
      {...props}
    >
      {label ? (
        <div
          className={cn(
            "flex min-w-0 items-baseline gap-2",
            labels === "header"
              ? "@3xl/list:block"
              : "@3xl/list:flex-col @3xl/list:items-start @3xl/list:gap-0.5"
          )}
        >
          <span
            className={cn(
              "shrink-0 type-caption text-muted-foreground",
              labels === "header" && "@3xl/list:sr-only"
            )}
          >
            {label}
            {labels === "header" ? <span className="sr-only">: </span> : null}
          </span>
          <div className="min-w-0">{children}</div>
        </div>
      ) : (
        children
      )}
    </div>
  )
}

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("")
}

/**
 * PersonCell — avatar, name (+ badge), title and an optional meta line.
 * 48px avatar; 40px when its DataList is in the stacked phone layout.
 * With `href`, the name is a link that covers the whole DataListRow.
 */
function PersonCell({
  name,
  title,
  meta,
  mobileMeta,
  avatarSrc,
  badge,
  href,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  name: string
  title?: React.ReactNode
  /** Small grey line under the title ("Since Nov 3, 2026 · Quezon City"). */
  meta?: React.ReactNode
  /** Meta line shown only in the stacked phone layout — facts whose columns are hidden there. */
  mobileMeta?: React.ReactNode
  avatarSrc?: string
  /** Shown right of the name: IdBadge, a status Badge… */
  badge?: React.ReactNode
  href?: string
}) {
  return (
    <div
      data-slot="person-cell"
      className={cn("flex min-w-0 items-center gap-3", className)}
      {...props}
    >
      <Avatar className="size-12 @max-3xl/list:size-10">
        {avatarSrc ? <AvatarImage src={avatarSrc} alt="" /> : null}
        <AvatarFallback className="bg-blue-100 font-heading type-body font-semibold text-primary @max-3xl/list:type-body-sm">
          {initialsOf(name)}
        </AvatarFallback>
      </Avatar>
      <div className="flex min-w-0 flex-col gap-0.5">
        <div className="flex min-w-0 items-center gap-2">
          {href ? (
            <a
              href={href}
              data-stretched=""
              className="truncate font-heading type-body font-semibold text-foreground outline-none after:absolute after:inset-0 after:rounded-[inherit] hover:text-primary focus-visible:after:ring-2 focus-visible:after:ring-ring/20 focus-visible:after:ring-inset"
            >
              {name}
            </a>
          ) : (
            <span className="truncate font-heading type-body font-semibold text-foreground">
              {name}
            </span>
          )}
          {badge}
        </div>
        {title ? (
          <p className="truncate type-body-sm text-muted-foreground">{title}</p>
        ) : null}
        {meta ? (
          <p className="truncate type-caption text-muted-foreground">{meta}</p>
        ) : null}
        {mobileMeta ? (
          <p className="truncate type-caption text-muted-foreground @3xl/list:hidden">
            {mobileMeta}
          </p>
        ) : null}
      </div>
    </div>
  )
}

/** Small green "72 ID" pill — the ID Proof score where a full IdProofBadge won't fit. */
function IdScoreBadge({ score, className }: { score: number; className?: string }) {
  return (
    <span
      data-slot="id-score-badge"
      className={cn(
        "inline-flex h-5 shrink-0 items-center rounded-full border border-success-border bg-highlight-subtle px-1.5 type-caption font-semibold text-highlight-subtle-foreground tabular-nums",
        className
      )}
    >
      {score} ID<span className="sr-only"> Proof score</span>
    </span>
  )
}

export {
  DataList,
  DataListHeader,
  DataListHead,
  DataListRow,
  DataListCell,
  PersonCell,
  IdScoreBadge,
}
