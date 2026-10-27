"use client"

import * as React from "react"
import {
  ArchiveIcon,
  BriefcaseIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  InboxIcon,
  ListFilterIcon,
  MailIcon,
  MailOpenIcon,
  PinIcon,
  PlusIcon,
  SearchIcon,
  SendIcon,
  TagIcon,
  UserIcon,
} from "lucide-react"

import { ApplyPointsBadge } from "@/components/ui/apply-points-badge"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { MessageRow } from "@/components/ui/message-row"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { SiteHeader } from "@/components/ui/site-header"

/* -------------------------------------------------------------------------- */
/* Sample data                                                                */
/* -------------------------------------------------------------------------- */

const labels = ["Follow up", "Waiting for response"] as const
type Label = (typeof labels)[number]

const jobs: Record<string, string> = {
  react: "Frontend Developer (React)",
  smm: "Social Media Manager",
  va: "Virtual Assistant (US hours)",
}

export type InboxMessage = {
  id: string
  name: string
  preview: string
  time: string
  /** Key of the job post (see the screen's `jobOptions`). */
  job?: string
  applications?: number
  labels: Label[]
  unread: boolean
  /** Unread messages in the conversation; shows a count badge when above 0 (default 1 while unread). */
  unreadCount?: number
  /** Extra chips after the name, e.g. a hiring status. */
  extraBadges?: React.ReactNode
  pinned: boolean
  archived: boolean
  system?: boolean
}

export const inboxMessages: InboxMessage[] = [
  { id: "m0", name: "OnlineJobs.ph", system: true, preview: "Your account is limited to receiving 15 applications per job post.", time: "Jun 26", labels: [], unread: true, pinned: false, archived: false },
  { id: "m1", name: "Jaimie Ruth Rosario", job: "react", applications: 1, preview: "I want to work with you! I’ve shipped two React dashboards this year.", time: "10:24 AM", labels: ["Follow up"], unread: true, pinned: true, archived: false },
  { id: "m2", name: "Mark Villanueva", job: "smm", applications: 1, preview: "Hi! I’ve attached my portfolio with 3 recent campaigns.", time: "9:02 AM", labels: [], unread: true, pinned: false, archived: false },
  { id: "m3", name: "Kristine Bautista", job: "va", applications: 2, preview: "Available for a quick call tomorrow at 9 AM EST?", time: "Yesterday", labels: ["Waiting for response"], unread: false, pinned: true, archived: false },
  { id: "m4", name: "Paolo Santos", job: "react", applications: 1, preview: "Thanks for considering me. Here’s my GitHub with the projects we discussed.", time: "Mon", labels: [], unread: false, pinned: false, archived: false },
  { id: "m5", name: "Angela Cruz", job: "va", applications: 1, preview: "I have 4 years of experience as an executive assistant for US clients.", time: "Jun 21", labels: ["Follow up"], unread: true, pinned: false, archived: false },
  { id: "m6", name: "Joshua Ramos", job: "smm", applications: 1, preview: "Following up on my application — happy to do a paid test task.", time: "Jun 20", labels: [], unread: false, pinned: false, archived: false },
  { id: "m7", name: "Bea Mercado", job: "react", applications: 1, preview: "Is this role open to part-time?", time: "Jun 14", labels: [], unread: false, pinned: false, archived: true },
]

export type Folder = "inbox" | "pinned" | "sent" | "job-posts" | "archive" | "search" | Label

const folders: { id: Folder; label: string; icon: React.ComponentType }[] = [
  { id: "inbox", label: "Inbox", icon: InboxIcon },
  { id: "pinned", label: "Pinned", icon: PinIcon },
  { id: "sent", label: "Sent", icon: SendIcon },
  { id: "job-posts", label: "Job posts", icon: BriefcaseIcon },
  { id: "archive", label: "Archive", icon: ArchiveIcon },
  { id: "search", label: "Search", icon: SearchIcon },
]

function folderLabel(f: Folder) {
  return folders.find((x) => x.id === f)?.label ?? f
}

function inFolder(m: InboxMessage, f: Folder) {
  switch (f) {
    case "inbox":
      return !m.archived
    case "pinned":
      return m.pinned && !m.archived
    case "job-posts":
      return !!m.job && !m.archived
    case "archive":
      return m.archived
    case "sent":
    case "search":
      return false
    default:
      return m.labels.includes(f) && !m.archived
  }
}

/* -------------------------------------------------------------------------- */
/* Pieces                                                                     */
/* -------------------------------------------------------------------------- */

export function InboxSidebar({
  folder,
  onFolderChange,
  counts,
  extra,
  ...props
}: React.ComponentProps<typeof Sidebar> & {
  folder: Folder
  onFolderChange: (f: Folder) => void
  counts: Partial<Record<Folder, number>>
  /** Extra sidebar groups, e.g. a rating filter. */
  extra?: React.ReactNode
}) {
  return (
    <Sidebar {...props}>
      <SidebarContent className="pt-4">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {folders.map((f) => (
                <SidebarMenuItem key={f.id}>
                  <SidebarMenuButton
                    isActive={folder === f.id}
                    onClick={() => onFolderChange(f.id)}
                  >
                    <f.icon />
                    <span>{f.label}</span>
                  </SidebarMenuButton>
                  {counts[f.id] ? (
                    <SidebarMenuBadge>
                      {counts[f.id]}
                      <span className="sr-only"> unread</span>
                    </SidebarMenuBadge>
                  ) : null}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Labels</SidebarGroupLabel>
          <SidebarGroupAction title="Create label">
            <PlusIcon />
            <span className="sr-only">Create label</span>
          </SidebarGroupAction>
          <SidebarGroupContent>
            <SidebarMenu>
              {labels.map((l) => (
                <SidebarMenuItem key={l}>
                  <SidebarMenuButton isActive={folder === l} onClick={() => onFolderChange(l)}>
                    <TagIcon />
                    <span>{l}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        {extra}
      </SidebarContent>
    </Sidebar>
  )
}

function FolderEmpty({ folder }: { folder: Folder }) {
  if (folder === "search") {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <SearchIcon />
          </EmptyMedia>
          <EmptyTitle>Search your messages</EmptyTitle>
          <EmptyDescription>Find a conversation by worker name or keyword.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <InputGroup data-density="compact">
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput aria-label="Search messages" placeholder="Name or keyword" />
          </InputGroup>
        </EmptyContent>
      </Empty>
    )
  }
  const copy: Partial<Record<Folder, [string, string]>> = {
    sent: ["No sent messages", "Messages you send to workers will show up here."],
    archive: ["Archive is empty", "Archived conversations are kept here, out of your inbox."],
    pinned: ["Nothing pinned", "Pin a conversation to keep it at hand."],
  }
  const [title, description] = copy[folder] ?? ["No messages", "Nothing matches this view yet."]
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <InboxIcon />
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}

/* -------------------------------------------------------------------------- */
/* Screen                                                                     */
/* -------------------------------------------------------------------------- */

export function EmployerInboxScreen({
  showSiteHeader = true,
  headingLevel = 3,
  initialMessages = inboxMessages,
  onOpenConversation,
  liveRows,
  namesHidden = false,
  sort,
  onReadChange,
  readOnlyIds = [],
  jobOptions = jobs,
  onMetaChange,
  namesShownIds = [],
}: {
  /** Drop the top navigation when the host app already shows one. */
  showSiteHeader?: boolean
  /** Level of the folder heading (3 inside the docs, 2 under a page title). */
  headingLevel?: 2 | 3
  initialMessages?: InboxMessage[]
  /** Called with the message id when a conversation is opened (instead of following the link). */
  onOpenConversation?: (id: string) => void
  /** Fields that come from live data, by message id; they win over the list's own state (e.g. unread, preview). */
  liveRows?: Partial<Record<string, Partial<InboxMessage>>>
  /** Hide worker names and initials (free accounts); system rows keep theirs. */
  namesHidden?: boolean
  /** Order of the list, e.g. newest first by real time (default: the order given). */
  sort?: (a: InboxMessage, b: InboxMessage) => number
  /**
   * Read state lives outside the screen: called by "Mark as read" / "Mark as
   * unread" (the latter only shows when this is set). Pair with `liveRows`.
   */
  onReadChange?: (ids: string[], unread: boolean) => void
  /** Rows that can't be marked unread (e.g. a live conversation). */
  readOnlyIds?: string[]
  /** Job posts for the job filter, by the key rows use in `job`. */
  jobOptions?: Record<string, string>
  /**
   * Pin, labels and archive live outside the screen: called for each row a
   * pin, label or archive action changes. Pair with `liveRows` carrying them.
   */
  onMetaChange?: (id: string, patch: Partial<Pick<InboxMessage, "pinned" | "labels" | "archived">>) => void
  /** Rows whose name shows even when `namesHidden` (e.g. a worker you already hired). */
  namesShownIds?: string[]
} = {}) {
  const [ownMessages, setMessages] = React.useState(initialMessages)
  const messages = liveRows
    ? ownMessages.map((m) => (liveRows[m.id] ? { ...m, ...liveRows[m.id] } : m))
    : ownMessages
  const FolderHeading = headingLevel === 2 ? "h2" : "h3"
  const [folder, setFolder] = React.useState<Folder>("inbox")
  const [job, setJob] = React.useState("all")
  const [selected, setSelected] = React.useState<Set<string>>(new Set())

  const filtered = messages.filter(
    (m) => inFolder(m, folder) && (job === "all" || m.job === job)
  )
  const visible = sort ? [...filtered].sort(sort) : filtered
  const selectedVisible = visible.filter((m) => selected.has(m.id))
  const allChecked =
    visible.length > 0 && selectedVisible.length === visible.length
      ? true
      : selectedVisible.length > 0
        ? "indeterminate"
        : false

  const update = (ids: string[], patch: (m: InboxMessage) => Partial<InboxMessage>) =>
    setMessages((ms) => ms.map((m) => (ids.includes(m.id) ? { ...m, ...patch(m) } : m)))

  /** Pin, labels or archive: reported to the app when it owns them, otherwise kept here. */
  const updateMeta = (ids: string[], patch: (m: InboxMessage) => Partial<Pick<InboxMessage, "pinned" | "labels" | "archived">>) => {
    update(ids, patch)
    if (onMetaChange) messages.filter((m) => ids.includes(m.id)).forEach((m) => onMetaChange(m.id, patch(m)))
  }

  const changeFolder = (f: Folder) => {
    setFolder(f)
    setSelected(new Set())
  }

  const unread = (f: Folder) =>
    messages
      .filter((m) => inFolder(m, f) && m.unread)
      .reduce((n, m) => n + (m.unreadCount ?? 1), 0)
  const counts = { inbox: unread("inbox"), "job-posts": unread("job-posts") }
  const selectedIds = [...selected]
  const unreadable = selectedIds.filter((id) => !readOnlyIds.includes(id))

  return (
    <div className="@container/inbox overflow-hidden rounded-xl border bg-background">
      {showSiteHeader && (
        <SiteHeader audience="employer" active="Messages" messagesCount={counts.inbox} href="#employer-inbox" />
      )}

      <SidebarProvider className="min-h-[640px]">
        <InboxSidebar
          collapsible="none"
          folder={folder}
          onFolderChange={changeFolder}
          counts={counts}
          className="hidden border-r @4xl/inbox:flex"
        />

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Toolbar */}
          <div className="flex min-h-18 flex-wrap items-center gap-3 border-b px-3 py-3 md:px-6">
            <Checkbox
              checked={allChecked}
              disabled={visible.length === 0}
              onCheckedChange={(v) =>
                setSelected(v === true ? new Set(visible.map((m) => m.id)) : new Set())
              }
              aria-label="Select all conversations"
            />

            {selectedVisible.length > 0 ? (
              <div className="flex flex-wrap items-center gap-1">
                <span className="mr-2 type-label">{selectedVisible.length} selected</span>
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => {
                    updateMeta(selectedIds, (m) => ({ archived: !m.archived }))
                    setSelected(new Set())
                  }}
                >
                  <ArchiveIcon data-icon="inline-start" />
                  {folder === "archive" ? "Unarchive" : "Archive"}
                </Button>
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => {
                    update(selectedIds, () => ({ unread: false }))
                    onReadChange?.(selectedIds, false)
                  }}
                >
                  <MailOpenIcon data-icon="inline-start" />
                  Mark as read
                </Button>
                {onReadChange && unreadable.length > 0 && (
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => {
                      update(unreadable, () => ({ unread: true }))
                      onReadChange(unreadable, true)
                    }}
                  >
                    <MailIcon data-icon="inline-start" />
                    Mark as unread
                  </Button>
                )}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="xs">
                      <TagIcon data-icon="inline-start" />
                      Label
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start">
                    <DropdownMenuGroup>
                      {labels.map((l) => (
                        <DropdownMenuItem
                          key={l}
                          onSelect={() =>
                            updateMeta(selectedIds, (m) => ({
                              labels: m.labels.includes(l) ? m.labels : [...m.labels, l],
                            }))
                          }
                        >
                          {l}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <>
                <FolderHeading className="hidden type-h4 @4xl/inbox:block">{folderLabel(folder)}</FolderHeading>
                {/* Folder switcher replaces the sidebar when narrow. */}
                <div data-density="compact" className="@4xl/inbox:hidden">
                  <Select value={folder} onValueChange={(v) => changeFolder(v as Folder)}>
                    <SelectTrigger size="sm" aria-label="Folder" className="w-auto">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent position="popper">
                      <SelectGroup>
                        {folders.map((f) => (
                          <SelectItem key={f.id} value={f.id}>
                            {f.label}
                          </SelectItem>
                        ))}
                        {labels.map((l) => (
                          <SelectItem key={l} value={l}>
                            {l}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}

            <div className="ml-auto flex items-center gap-3">
              <div data-density="compact" className="hidden @2xl/inbox:block">
                <Select value={job} onValueChange={setJob}>
                  <SelectTrigger size="sm" aria-label="Filter by job post" className="w-auto">
                    <ListFilterIcon className="text-muted-foreground" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent position="popper" align="end">
                    <SelectGroup>
                      <SelectItem value="all">All job posts</SelectItem>
                      {Object.entries(jobOptions).map(([id, title]) => (
                        <SelectItem key={id} value={id}>
                          {title}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <span className="type-body-sm whitespace-nowrap text-muted-foreground">
                {visible.length ? `1–${visible.length} of ${visible.length}` : "0 of 0"}
              </span>
              <div className="flex">
                <Button variant="ghost" size="icon-xs" disabled aria-label="Previous page">
                  <ChevronLeftIcon />
                </Button>
                <Button variant="ghost" size="icon-xs" disabled aria-label="Next page">
                  <ChevronRightIcon />
                </Button>
              </div>
            </div>
          </div>

          {/* List */}
          {visible.length === 0 ? (
            <div className="flex flex-1 items-center justify-center p-6">
              <FolderEmpty folder={folder} />
            </div>
          ) : (
            <div role="list" aria-label={folderLabel(folder)}>
              {visible.map((m) => {
                const hidden = namesHidden && !m.system && !namesShownIds.includes(m.id)
                return (
                <MessageRow
                  key={m.id}
                  // Free accounts: a blurred placeholder, never the real name (MessageRow takes a string).
                  // The blur is a text-shadow, not a filter: a filter on the link would contain its
                  // row-wide ::after click area and leave only the name clickable.
                  name={hidden ? "Hidden Name" : m.name}
                  className={
                    hidden
                      ? "[&_a[href]]:text-transparent [&_a[href]]:[text-shadow:0_0_6px_var(--foreground)] [&_a[href]]:select-none"
                      : undefined
                  }
                  avatarFallback={m.system ? "OJ" : hidden ? <UserIcon aria-hidden="true" className="size-5" /> : undefined}
                  preview={m.preview}
                  time={m.time}
                  href="#employer-inbox"
                  onClick={
                    onOpenConversation
                      ? (e) => {
                          // Only the stretched name link opens the conversation.
                          if (!(e.target as HTMLElement).closest("a")) return
                          e.preventDefault()
                          update([m.id], () => ({ unread: false }))
                          onOpenConversation(m.id)
                        }
                      : undefined
                  }
                  unread={m.unread}
                  pinned={m.pinned}
                  onPinnedChange={(p) => updateMeta([m.id], () => ({ pinned: p }))}
                  selected={selected.has(m.id)}
                  onSelectedChange={(on) =>
                    setSelected((s) => {
                      const next = new Set(s)
                      if (on) next.add(m.id)
                      else next.delete(m.id)
                      return next
                    })
                  }
                  badges={
                    <>
                      {m.unread && m.unreadCount ? (
                        <Badge variant="count">
                          {m.unreadCount}
                          <span className="sr-only"> unread</span>
                        </Badge>
                      ) : null}
                      {m.applications ? (
                        <ApplyPointsBadge points={m.applications} />
                      ) : null}
                      {m.extraBadges}
                      {m.labels.map((l) => (
                        <Badge key={l} variant="neutral">
                          {l}
                        </Badge>
                      ))}
                    </>
                  }
                />
                )
              })}
            </div>
          )}
        </div>
      </SidebarProvider>
    </div>
  )
}
