"use client"

import * as React from "react"
import { ArchiveIcon, InboxIcon } from "lucide-react"

import { ApplyPointsBadge } from "@/components/ui/apply-points-badge"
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message"
import { MessageComposer } from "@/components/ui/message-composer"
import { MessageRow } from "@/components/ui/message-row"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import { Rating } from "@/components/ui/rating"
import { DocSection, Example, Rule } from "@/components/docs/doc-section"
import { SiteHeader } from "@/components/ui/site-header"

export function TopNavSection() {
  return (
    <DocSection
      id="top-nav"
      eyebrow="Components"
      title="Top navigation"
      description="SiteHeader — one component: logged out, employer (Pro or Premium), and jobseeker. Gray links that turn blue when current, one solid action per state, and a menu sheet when narrow. It responds to its own width, so the talent/job search only appears when there’s room. Every header uses the official logo."
    >
      <Example
        title="Logged out"
        description="Soft buttons for the two audiences — blue for employers, green for jobseekers — and text buttons for Log in / Sign up. “How it works” opens a menu."
        className="block p-0 [&_header]:rounded-t-xl"
        clip={false}
        code={`<SiteHeader audience="public" />`}
      >
        <SiteHeader audience="public" href="#top-nav" />
      </Example>
      <Example
        title="Employer · Pro"
        description="Official logo, “Search for talent”, Messages with unread count, solid “Post a job”, then a divider and a text-only Account menu. Pricing stays in the nav so Pro employers can upgrade."
        className="block p-0 [&_header]:rounded-t-xl"
        clip={false}
        code={`<SiteHeader audience="employer" plan="pro" active="Messages" messagesCount={9} />`}
      >
        <SiteHeader audience="employer" plan="pro" active="Messages" messagesCount={9} href="#top-nav" />
      </Example>
      <Example
        title="Employer · Premium"
        description="Same layout as Pro, without Pricing — they’re already on the top plan. The Account menu shows a purple Premium badge."
        className="block p-0 [&_header]:rounded-t-xl"
        clip={false}
        code={`<SiteHeader audience="employer" plan="premium" active="Messages" messagesCount={9} />`}
      >
        <SiteHeader audience="employer" plan="premium" active="Messages" messagesCount={9} href="#top-nav" />
      </Example>
      <Example
        title="Jobseeker"
        description="Job search, Messages with unread count, solid green “Job board” (green is the jobseeker side), outline “Payments”. When narrow, unread messages put a red dot on the menu button."
        className="block p-0 [&_header]:rounded-t-xl"
        clip={false}
        code={`<SiteHeader audience="jobseeker" userName="Maria Santos" messagesCount={1} />`}
      >
        <SiteHeader audience="jobseeker" userName="Maria Santos" messagesCount={1} href="#top-nav" />
      </Example>
      <ul className="grid gap-3 md:grid-cols-2">
        <Rule kind="do">
          Mark the current section with <code>active</code> — it gets{" "}
          <code>aria-current=&quot;page&quot;</code> and the blue tint.
        </Rule>
        <Rule kind="dont">
          Show a count badge at zero — hide it until there&rsquo;s something
          unread.
        </Rule>
      </ul>
    </DocSection>
  )
}

export function MessageRowSection() {
  const [rows, setRows] = React.useState([
    { id: "a", name: "Jaimie Ruth Rosario", preview: "I want to work with you! I’ve shipped two React dashboards this year.", time: "10:24 AM", unread: true, pinned: true, selected: false, label: "Follow up", points: 1 },
    { id: "b", name: "Kristine Bautista", preview: "Available for a quick call tomorrow at 9 AM EST?", time: "Yesterday", unread: false, pinned: false, selected: true, label: "", points: 3 },
    { id: "c", name: "Paolo Santos", preview: "Thanks for considering me. Here’s my GitHub with the projects we discussed.", time: "Mon", unread: false, pinned: false, selected: false, label: "", points: 2 },
  ])
  const set = (id: string, patch: Partial<(typeof rows)[number]>) =>
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)))

  return (
    <DocSection
      id="message-row"
      eyebrow="Components"
      title="Message row"
      description="One conversation in an inbox list. Unread rows are tinted, with a semibold preview, blue time and a dot — never color alone. The whole row is clickable; checkbox, pin and badges stay separate controls."
    >
      <Example
        className="block p-0"
        code={`<div role="list">
  <MessageRow
    name="Jaimie Ruth Rosario"
    preview="I want to work with you!"
    time="10:24 AM"
    href="/inbox/123"
    unread
    pinned={pinned}          onPinnedChange={setPinned}
    selected={selected}      onSelectedChange={setSelected}
    badges={<>
      <ApplyPointsBadge points={1} />
      <Badge variant="neutral">Follow up</Badge>
    </>}
  />
</div>`}
      >
        <div role="list" className="[&>*:last-child]:border-b-0">
          {rows.map((r) => (
            <MessageRow
              key={r.id}
              name={r.name}
              preview={r.preview}
              time={r.time}
              href="#message-row"
              unread={r.unread}
              pinned={r.pinned}
              onPinnedChange={(pinned) => set(r.id, { pinned })}
              selected={r.selected}
              onSelectedChange={(selected) => set(r.id, { selected })}
              badges={
                <>
                  <ApplyPointsBadge points={r.points} />
                  {r.label && <Badge variant="neutral">{r.label}</Badge>}
                </>
              }
            />
          ))}
        </div>
      </Example>
      <ul className="grid gap-3 md:grid-cols-2">
        <Rule kind="do">
          Wrap rows in <code>role=&quot;list&quot;</code>; pair a select-all{" "}
          <code>Checkbox</code> (it supports{" "}
          <code>checked=&quot;indeterminate&quot;</code>) with bulk actions.
        </Rule>
        <Rule kind="dont">
          Wrap the row in a link yourself — the name is a stretched link, so
          checkbox, pin and badge tooltips stay separate controls.
        </Rule>
      </ul>
    </DocSection>
  )
}

export function EmptyStateSection() {
  return (
    <DocSection
      id="empty-state"
      eyebrow="Components"
      title="Empty state"
      description="For lists and folders with nothing in them yet (shadcn Empty). Icon in a tinted circle, a short title, one sentence of help, and an optional next step."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Example
          title="With an action"
          code={`<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon"><InboxIcon /></EmptyMedia>
    <EmptyTitle>No applications yet</EmptyTitle>
    <EmptyDescription>…</EmptyDescription>
  </EmptyHeader>
  <EmptyContent><Button>Share job post</Button></EmptyContent>
</Empty>`}
        >
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <InboxIcon />
              </EmptyMedia>
              <EmptyTitle>No applications yet</EmptyTitle>
              <EmptyDescription>
                New applicants for this job post will show up here.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button>Share job post</Button>
            </EmptyContent>
          </Empty>
        </Example>
        <Example title="Informational">
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <ArchiveIcon />
              </EmptyMedia>
              <EmptyTitle>Archive is empty</EmptyTitle>
              <EmptyDescription>
                Archived conversations are kept here, out of your inbox.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        </Example>
      </div>
    </DocSection>
  )
}

export function ApplyPointsSection() {
  return (
    <DocSection
      id="apply-points"
      eyebrow="Components"
      title="Apply points badge"
      description="How many apply points a worker spent on an application. Workers spend points to apply, so more points means higher intent. Hover or focus the badge for the explanation."
    >
      <Example
        code={`<ApplyPointsBadge points={3} />`}
        description="Hover or Tab to a badge to see the tooltip."
      >
        <ApplyPointsBadge points={1} />
        <ApplyPointsBadge points={3} />
        <ApplyPointsBadge points={5} />
      </Example>
      <ul className="grid gap-3 md:grid-cols-2">
        <Rule kind="do">
          Show it next to the worker&rsquo;s name wherever you list
          applications — inbox rows, applicant lists.
        </Rule>
        <Rule kind="dont">
          Spell out &ldquo;AP&rdquo; elsewhere without the badge — the tooltip is
          where the term is explained.
        </Rule>
      </ul>
    </DocSection>
  )
}

export function RatingSection() {
  const [value, setValue] = React.useState(3)
  return (
    <DocSection
      id="rating"
      eyebrow="Components"
      title="Rating"
      description="1–5 stars for rating applicants and filtering by rating. Filled stars are solid amber, empty ones gray outlines — readable by shape, not just color. Click, or focus and use the arrow keys."
    >
      <div className="grid gap-6 md:grid-cols-3">
        <Example
          title="Interactive"
          code={`<Rating value={value} onValueChange={setValue} label="Your rating" />`}
        >
          <Rating value={value} onValueChange={setValue} label="Your rating" />
          <span className="type-body-sm text-muted-foreground">{value} of 5</span>
        </Example>
        <Example title="Small (filters)" code={`<Rating size="sm" label="Minimum rating" />`}>
          <Rating size="sm" label="Minimum rating" />
        </Example>
        <Example title="Read-only" code={`<Rating value={4} readOnly />`}>
          <Rating value={4} readOnly label="Applicant rating" />
        </Example>
      </div>
    </DocSection>
  )
}

export function ThreadSection() {
  const [thread, setThread] = React.useState([
    { id: "1", you: false, body: "Hi John! I’d love to be considered for the Frontend Developer role.", time: "1 week ago" },
  ])
  return (
    <DocSection
      id="message-thread"
      eyebrow="Components"
      title="Message thread & composer"
      description="An email-style conversation: shadcn Message rows inside a MessageScroller (auto-scrolls to new replies), and the MessageComposer. The composer's toolbar inserts Markdown at the cursor and uses the browser's undo stack; Ctrl/⌘ + Enter sends."
    >
      <Example
        className="block p-0"
        code={`<MessageScrollerProvider>
  <MessageScroller>
    <MessageScrollerViewport>
      <MessageScrollerContent>
        {thread.map((m) => (
          <MessageScrollerItem key={m.id} messageId={m.id} scrollAnchor={m.fromYou}>
            <Message>
              <MessageAvatar className="self-start"><Avatar>…</Avatar></MessageAvatar>
              <MessageContent>
                <MessageHeader>…name · time…</MessageHeader>
                <div className="max-w-prose whitespace-pre-line">{m.body}</div>
              </MessageContent>
            </Message>
          </MessageScrollerItem>
        ))}
      </MessageScrollerContent>
    </MessageScrollerViewport>
    <MessageScrollerButton />
  </MessageScroller>
</MessageScrollerProvider>

<MessageComposer onSend={(text) => send(text)} placeholder="Reply to Jaimie…" />`}
      >
        <div className="flex h-[420px] flex-col">
          <MessageScrollerProvider>
            <MessageScroller className="min-h-0 flex-1">
              <MessageScrollerViewport>
                <MessageScrollerContent className="gap-6 p-6">
                  {thread.map((m) => (
                    <MessageScrollerItem key={m.id} messageId={m.id} scrollAnchor={m.you}>
                      <Message className="gap-3">
                        <MessageAvatar className="self-start">
                          <Avatar className="size-10">
                            <AvatarFallback
                              className={
                                m.you
                                  ? "bg-primary type-label font-semibold text-primary-foreground"
                                  : "bg-blue-100 type-label font-semibold text-primary"
                              }
                            >
                              {m.you ? "JD" : "JR"}
                            </AvatarFallback>
                          </Avatar>
                        </MessageAvatar>
                        <MessageContent className="gap-2">
                          <MessageHeader className="justify-between gap-3 px-0">
                            <span className="type-body font-semibold text-foreground">
                              {m.you ? "You" : "Jaimie Ruth Rosario"}
                            </span>
                            <span className="type-caption font-normal">{m.time}</span>
                          </MessageHeader>
                          <div className="max-w-prose type-body whitespace-pre-line">{m.body}</div>
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  ))}
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton />
            </MessageScroller>
          </MessageScrollerProvider>
          <div className="border-t p-4">
            <MessageComposer
              placeholder="Reply to Jaimie…"
              onSend={(text) =>
                setThread((t) => [...t, { id: String(t.length + 1), you: true, body: text, time: "Just now" }])
              }
            />
          </div>
        </div>
      </Example>
    </DocSection>
  )
}
