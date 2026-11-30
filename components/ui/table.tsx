import * as React from "react"
import { cn } from "cn"

/**
 * Table — timesheets, billing history, applicant lists.
 *
 * - `density`: compact 40px · default 48px · comfortable 56px rows.
 * - `header`: "plain" (white, grey labels) or "tinted" (#F2F6FD band).
 * - `striped`: zebra rows for wide, dense tables.
 * - Put `numeric` on TableHead/TableCell for numbers, money and durations:
 *   right-aligned with tabular figures so columns line up.
 * Wraps in a horizontally scrolling container, so wide tables never break the
 * page on mobile.
 */
function Table({
  className,
  density = "default",
  header = "plain",
  striped = false,
  stickyHeader = false,
  ...props
}: React.ComponentProps<"table"> & {
  density?: "compact" | "default" | "comfortable"
  header?: "plain" | "tinted"
  striped?: boolean
  /** Keeps the header row visible while the container scrolls (set a max-height on the container). */
  stickyHeader?: boolean
}) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        data-density={density}
        data-header={header}
        data-striped={striped || undefined}
        data-sticky={stickyHeader || undefined}
        className={cn("group/table w-full caption-bottom type-body", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn(
        "[&_tr]:border-b group-data-[header=tinted]/table:bg-secondary group-data-sticky/table:sticky group-data-sticky/table:top-0 group-data-sticky/table:z-10 group-data-sticky/table:bg-background group-data-[header=tinted]/table:group-data-sticky/table:bg-secondary",
        className
      )}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn(
        "[&_tr:last-child]:border-0 group-data-striped/table:[&>tr:nth-child(even)]:bg-muted/60",
        className
      )}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t bg-secondary font-semibold [&>tr]:last:border-b-0", className)}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b transition-colors duration-(--duration-fast) hover:bg-muted/40 has-aria-expanded:bg-muted/40 data-[state=selected]:bg-accent",
        className
      )}
      {...props}
    />
  )
}

const cellHeight =
  "group-data-[density=compact]/table:h-10 group-data-[density=default]/table:h-12 group-data-[density=comfortable]/table:h-14"

function TableHead({
  className,
  numeric,
  ...props
}: React.ComponentProps<"th"> & { numeric?: boolean }) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        cellHeight,
        "px-4 text-left align-middle type-label whitespace-nowrap text-muted-foreground first:pl-6 last:pr-6 [&:has([role=checkbox])]:w-10 [&:has([role=checkbox])]:pr-0",
        numeric && "text-right",
        className
      )}
      {...props}
    />
  )
}

function TableCell({
  className,
  numeric,
  ...props
}: React.ComponentProps<"td"> & { numeric?: boolean }) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        cellHeight,
        "px-4 align-middle whitespace-nowrap first:pl-6 last:pr-6 [&:has([role=checkbox])]:pr-0",
        numeric && "text-right tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 type-body-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
