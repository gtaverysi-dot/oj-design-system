"use client"

import * as React from "react"
import {
  ArchiveIcon,
  ArrowLeftIcon,
  BriefcaseIcon,
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleDollarSignIcon,
  EyeIcon,
  GraduationCapIcon,
  MoreHorizontalIcon,
  PinIcon,
  ShieldCheckIcon,
  TagIcon,
  UserCheckIcon,
  XIcon,
} from "lucide-react"
import { toast } from "sonner"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { ApplyPointsBadge } from "@/components/ui/apply-points-badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message"
import { MessageComposer } from "@/components/ui/message-composer"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import { Rating } from "@/components/ui/rating"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { IdProofBadge } from "@/components/ui/worker-profile-card"
import { InboxSidebar } from "@/components/docs/screens/employer-inbox"
import { SiteHeader } from "@/components/ui/site-header"

/* -------------------------------------------------------------------------- */
/* Sample data                                                                */
/* -------------------------------------------------------------------------- */

const worker = {
  name: "Jaimie Ruth Rosario",
  initials: "JR",
  title: "Data Entry and Customer Service with Amazon",
  idProof: 98,
  applyPoints: 3,
  contact:
    "Henry Cruz\nGitHub: github.com/ihenvyr\nTwitter: twitter.com/ihenvyr\n\nOther info:\nFacebook: facebook.com/ihenvyr",
  details: [
    { icon: CircleDollarSignIcon, label: "Looking for", value: "Full-time work (8 hours/day) at $6.25/hour ($1,100/month)" },
    { icon: CalendarIcon, label: "Last active", value: "Yesterday" },
    { icon: GraduationCapIcon, label: "Education", value: "High school diploma" },
    {
      icon: BriefcaseIcon,
      label: "Experience",
      value:
        "4 years in graphic design, data entry, ClickFunnels, email support and virtual assistance. I’ve worked with many companies, from startups to large corporations, and I have a lot of project experience across e-commerce and SaaS teams.",
    },
  ],
}

type ThreadMessage = { id: string; from: "worker" | "you"; body: string; time: string }

const initialThread: ThreadMessage[] = [
  {
    id: "t1",
    from: "worker",
    time: "1 week ago",
    body: `Hi John,

I saw your post for a Frontend Developer and I’d love to be considered. For the past four years I’ve handled data entry and customer service for an Amazon seller, and over the last two I’ve been building internal tools in React — order dashboards, a returns tracker, and a small inventory app the team still uses every day.

I’m comfortable working US hours, I reply fast, and I write clear handover notes so nothing gets lost between shifts. I’ve attached links to two projects in my profile, and I’m happy to do a short paid test task so you can see how I work.

Thank you for your time — I really want to work with you!

Regards,
Jaimie`,
  },
]

const allLabels = ["Follow up", "Waiting for response"]

/* -------------------------------------------------------------------------- */
/* Pieces                                                                     */
/* -------------------------------------------------------------------------- */

function ActionButton({
  icon: Icon,
  label,
  ...props
}: React.ComponentProps<typeof Button> & {
  icon: React.ComponentType<{ className?: string }>
  label: string
}) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className="h-auto flex-1 flex-col gap-1 px-1 py-2 text-xs font-medium aria-pressed:bg-accent"
      {...props}
    >
      <Icon />
      {label}
    </Button>
  )
}

function ApplicantPanel({
  labels,
  onToggleLabel,
  pinned,
  onPinnedChange,
}: {
  labels: string[]
  onToggleLabel: (l: string) => void
  pinned: boolean
  onPinnedChange: (p: boolean) => void
}) {
  const [rating, setRating] = React.useState(0)
  const [expanded, setExpanded] = React.useState(false)

  return (
    <aside
      aria-label="Applicant"
      data-surface="tinted"
      className="flex min-h-0 flex-col border-t bg-secondary @3xl/msg:w-88 @3xl/msg:shrink-0 @3xl/msg:border-t-0 @3xl/msg:border-l"
    >
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 *:shrink-0">
        <div className="flex flex-col items-center gap-2 pt-2 text-center">
          <Avatar className="size-16">
            <AvatarFallback className="bg-blue-100 type-h5 text-primary">
              {worker.initials}
            </AvatarFallback>
          </Avatar>
          <h3 className="type-h4">{worker.name}</h3>
          <p className="type-body-sm text-muted-foreground">{worker.title}</p>
        </div>

        <Card size="sm">
          <CardContent className="flex flex-wrap items-center justify-between gap-2">
            <span className="type-label" id="applicant-rating-label">
              Your rating
            </span>
            <Rating
              value={rating}
              onValueChange={(v) => {
                setRating(v)
                toast.success(`Rated ${v} of 5`)
              }}
              label="Your rating for this applicant"
            />
          </CardContent>
        </Card>

        <Card size="sm" className="py-2">
          <CardContent className="flex gap-1 px-2">
            <ActionButton
              icon={PinIcon}
              label={pinned ? "Pinned" : "Pin"}
              aria-pressed={pinned}
              onClick={() => onPinnedChange(!pinned)}
            />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <ActionButton icon={TagIcon} label="Label" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuGroup>
                  {allLabels.map((l) => (
                    <DropdownMenuCheckboxItem
                      key={l}
                      checked={labels.includes(l)}
                      onCheckedChange={() => onToggleLabel(l)}
                    >
                      {l}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <ActionButton icon={UserCheckIcon} label="Hire" />
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogMedia>
                    <UserCheckIcon />
                  </AlertDialogMedia>
                  <AlertDialogTitle>Mark Jaimie as hired?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Jaimie will move to Hired workers. You can then pay with
                    Easypay and track hours with Timeproof.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => toast.success("Jaimie marked as hired")}>
                    Mark as hired
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <ActionButton
              icon={ArchiveIcon}
              label="Archive"
              onClick={() =>
                toast("Conversation archived", {
                  action: { label: "Undo", onClick: () => toast("Moved back to inbox") },
                })
              }
            />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <ActionButton icon={MoreHorizontalIcon} label="More" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  <DropdownMenuItem>Download resume</DropdownMenuItem>
                  <DropdownMenuItem>Copy profile link</DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>Report applicant</DropdownMenuItem>
                  <DropdownMenuItem variant="destructive">Block applicant</DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardContent>
        </Card>

        <Card size="sm">
          <CardContent className="flex flex-col gap-2">
            <h4 className="type-label">Contact details</h4>
            <p className="rounded-lg bg-muted p-3 type-body-sm break-words whitespace-pre-line">
              {worker.contact}
            </p>
          </CardContent>
        </Card>

        <Card size="sm">
          <CardContent>
            <dl className="flex flex-col gap-4">
              {worker.details.map((d) => (
                <div key={d.label} className="flex gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <d.icon className="size-4" />
                  </span>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <dt className="type-caption font-semibold tracking-wider text-muted-foreground uppercase">
                      {d.label}
                    </dt>
                    <dd
                      className={
                        d.label === "Experience" && !expanded
                          ? "line-clamp-3 type-body-sm"
                          : "type-body-sm"
                      }
                    >
                      {d.value}
                    </dd>
                    {d.label === "Experience" && (
                      <Button
                        variant="link"
                        size="xs"
                        className="w-fit"
                        aria-expanded={expanded}
                        onClick={() => setExpanded((e) => !e)}
                      >
                        {expanded ? "Show less" : "Read more"}
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-3 border-t bg-secondary p-4">
        <Button variant="outline" className="w-full">
          <EyeIcon data-icon="inline-start" />
          View full profile
        </Button>
        <Button variant="highlight" className="w-full">
          <ShieldCheckIcon data-icon="inline-start" />
          Background data check
        </Button>
      </div>
    </aside>
  )
}

/* -------------------------------------------------------------------------- */
/* Screen                                                                     */
/* -------------------------------------------------------------------------- */

export function EmployerMessageScreen() {
  const [thread, setThread] = React.useState(initialThread)
  const [labels, setLabels] = React.useState<string[]>(["Follow up"])
  const [pinned, setPinned] = React.useState(true)
  const [ratingFilter, setRatingFilter] = React.useState(0)

  const toggleLabel = (l: string) =>
    setLabels((ls) => (ls.includes(l) ? ls.filter((x) => x !== l) : [...ls, l]))

  return (
    <div className="@container/msg overflow-hidden rounded-xl border bg-background">
      <SiteHeader audience="employer" active="Messages" messagesCount={4} href="#employer-message" />

      <SidebarProvider className="min-h-0 @3xl/msg:h-[880px]">
        <InboxSidebar
          collapsible="none"
          folder="inbox"
          onFolderChange={() => {}}
          counts={{ inbox: 4, "job-posts": 3 }}
          className="hidden border-r @5xl/msg:flex"
          extra={
            <SidebarGroup>
              <SidebarGroupLabel id="rating-filter-label">Filter by rating</SidebarGroupLabel>
              <SidebarGroupContent className="px-2">
                <Rating
                  size="sm"
                  value={ratingFilter}
                  onValueChange={setRatingFilter}
                  label="Show applicants rated at least"
                />
              </SidebarGroupContent>
            </SidebarGroup>
          }
        />

        <div className="flex min-w-0 flex-1 flex-col @3xl/msg:flex-row">
          {/* Conversation */}
          <section
            aria-label="Conversation"
            className="flex min-h-0 min-w-0 flex-1 flex-col"
          >
            <div className="flex items-center gap-3 border-b px-3 py-2 md:px-6">
              <Button variant="ghost" size="icon-sm" aria-label="Back to inbox" asChild>
                <a href="#employer-inbox">
                  <ArrowLeftIcon />
                </a>
              </Button>
              <span className="ml-auto type-body-sm text-muted-foreground">3 of 7</span>
              <div className="flex">
                <Button variant="ghost" size="icon-xs" aria-label="Previous conversation">
                  <ChevronLeftIcon />
                </Button>
                <Button variant="ghost" size="icon-xs" aria-label="Next conversation">
                  <ChevronRightIcon />
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b bg-secondary px-4 py-4 md:px-6">
              <h3 className="type-h4">I want to work with you!</h3>
              <IdProofBadge score={worker.idProof} />
              {labels.map((l) => (
                <Badge key={l} variant="neutral" className="pr-1">
                  {l}
                  <button
                    type="button"
                    aria-label={`Remove label ${l}`}
                    onClick={() => toggleLabel(l)}
                    className="inline-flex size-4 items-center justify-center rounded-full hover:bg-border"
                  >
                    <XIcon />
                  </button>
                </Badge>
              ))}
              <div className="ml-auto">
                <ApplyPointsBadge points={worker.applyPoints} />
              </div>
            </div>

            <MessageScrollerProvider>
              <MessageScroller className="min-h-80 flex-1">
                <MessageScrollerViewport>
                  <MessageScrollerContent className="gap-8 px-4 py-6 md:px-6">
                    {thread.map((m) => {
                      const you = m.from === "you"
                      return (
                        <MessageScrollerItem key={m.id} messageId={m.id} scrollAnchor={you}>
                          <Message className="gap-3">
                            <MessageAvatar className="self-start">
                              <Avatar className="size-10">
                                <AvatarFallback
                                  className={
                                    you
                                      ? "bg-primary type-label font-semibold text-primary-foreground"
                                      : "bg-blue-100 type-label font-semibold text-primary"
                                  }
                                >
                                  {you ? "JD" : worker.initials}
                                </AvatarFallback>
                              </Avatar>
                            </MessageAvatar>
                            <MessageContent className="gap-3">
                              <MessageHeader className="justify-between gap-3 px-0">
                                <span className="type-body font-semibold text-foreground">
                                  {you ? "You" : worker.name}
                                </span>
                                <span className="type-caption font-normal whitespace-nowrap">
                                  {m.time}
                                </span>
                              </MessageHeader>
                              <div className="max-w-prose type-body whitespace-pre-line text-foreground">
                                {m.body}
                              </div>
                            </MessageContent>
                          </Message>
                        </MessageScrollerItem>
                      )
                    })}
                  </MessageScrollerContent>
                </MessageScrollerViewport>
                <MessageScrollerButton />
              </MessageScroller>
            </MessageScrollerProvider>

            <div className="border-t px-4 py-4 md:px-6">
              <MessageComposer
                placeholder={`Reply to ${worker.name.split(" ")[0]}…`}
                onSend={(text) => {
                  setThread((t) => [
                    ...t,
                    { id: `t${t.length + 1}`, from: "you", body: text, time: "Just now" },
                  ])
                  toast.success("Message sent to Jaimie")
                }}
              />
            </div>
          </section>

          <ApplicantPanel
            labels={labels}
            onToggleLabel={toggleLabel}
            pinned={pinned}
            onPinnedChange={setPinned}
          />
        </div>
      </SidebarProvider>
    </div>
  )
}
