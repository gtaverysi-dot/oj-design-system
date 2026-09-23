"use client"

import * as React from "react"
import {
  ArchiveIcon,
  BriefcaseIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  InboxIcon,
  ListFilterIcon,
  MailOpenIcon,
  PinIcon,
  PlusIcon,
  SearchIcon,
  SendIcon,
  TagIcon,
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

const jobs = {
  react: "Frontend Developer (React)",
  smm: "Social Media Manager",
  va: "Virtual Assistant (US hours)",
} as const
type JobId = keyof typeof jobs

type Message = {
  id: string
  name: string
  preview: string
  time: string
  job?: JobId
  applications?: number
  labels: Label[]
  unread: boolean
  pinned: boolean
  archived: boolean
  system?: boolean
}

const initialMessages: Message[] = [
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

function inFolder(m: Message, f: Folder) {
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

export function EmployerInboxScreen() {
  const [messages, setMessages] = React.useState(initialMessages)
  const [folder, setFolder] = React.useState<Folder>("inbox")
  const [job, setJob] = React.useState<"all" | JobId>("all")
  const [selected, setSelected] = React.useState<Set<string>>(new Set())

  const visible = messages.filter(
    (m) => inFolder(m, folder) && (job === "all" || m.job === job)
  )
  const selectedVisible = visible.filter((m) => selected.has(m.id))
  const allChecked =
    visible.length > 0 && selectedVisible.length === visible.length
      ? true
      : selectedVisible.length > 0
        ? "indeterminate"
        : false

  const update = (ids: string[], patch: (m: Message) => Partial<Message>) =>
    setMessages((ms) => ms.map((m) => (ids.includes(m.id) ? { ...m, ...patch(m) } : m)))

  const changeFolder = (f: Folder) => {
    setFolder(f)
    setSelected(new Set())
  }

  const unread = (f: Folder) =>
    messages.filter((m) => inFolder(m, f) && m.unread).length
  const counts = { inbox: unread("inbox"), "job-posts": unread("job-posts") }
  const selectedIds = [...selected]

  return (
    <div className="@container/inbox overflow-hidden rounded-xl border bg-background">
      <SiteHeader audience="employer" active="Messages" messagesCount={counts.inbox} href="#employer-inbox" />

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
                    update(selectedIds, (m) => ({ archived: !m.archived }))
                    setSelected(new Set())
                  }}
                >
                  <ArchiveIcon data-icon="inline-start" />
                  {folder === "archive" ? "Unarchive" : "Archive"}
                </Button>
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => update(selectedIds, () => ({ unread: false }))}
                >
                  <MailOpenIcon data-icon="inline-start" />
                  Mark as read
                </Button>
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
                            update(selectedIds, (m) => ({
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
                <h3 className="hidden type-h4 @4xl/inbox:block">{folderLabel(folder)}</h3>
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
                <Select value={job} onValueChange={(v) => setJob(v as "all" | JobId)}>
                  <SelectTrigger size="sm" aria-label="Filter by job post" className="w-auto">
                    <ListFilterIcon className="text-muted-foreground" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent position="popper" align="end">
                    <SelectGroup>
                      <SelectItem value="all">All job posts</SelectItem>
                      {(Object.keys(jobs) as JobId[]).map((id) => (
                        <SelectItem key={id} value={id}>
                          {jobs[id]}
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
              {visible.map((m) => (
                <MessageRow
                  key={m.id}
                  name={m.name}
                  avatarFallback={m.system ? "OJ" : undefined}
                  preview={m.preview}
                  time={m.time}
                  href="#employer-inbox"
                  unread={m.unread}
                  pinned={m.pinned}
                  onPinnedChange={(p) => update([m.id], () => ({ pinned: p }))}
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
                      {m.applications ? (
                        <ApplyPointsBadge points={m.applications} />
                      ) : null}
                      {m.labels.map((l) => (
                        <Badge key={l} variant="neutral">
                          {l}
                        </Badge>
                      ))}
                    </>
                  }
                />
              ))}
            </div>
          )}
        </div>
      </SidebarProvider>
    </div>
  )
}
