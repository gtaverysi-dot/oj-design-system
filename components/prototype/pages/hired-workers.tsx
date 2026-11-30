"use client"

import * as React from "react"
import {
  BriefcaseIcon,
  CalendarIcon,
  CheckIcon,
  CircleDollarSignIcon,
  ClockIcon,
  LockIcon,
  MapPinIcon,
  MessageSquareIcon,
  MoreHorizontalIcon,
  WalletIcon,
} from "lucide-react"
import { toast } from "sonner"

import { maria } from "@/components/prototype/data"
import { EmployerShell } from "@/components/prototype/shells"
import { notInPrototype } from "@/components/prototype/offer"
import { useProto, type Offer } from "@/components/prototype/store"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { DetailItem, DetailList } from "@/components/ui/detail-list"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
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
import { Illustration } from "@/components/ui/illustration"
import { Separator } from "@/components/ui/separator"

/* -------------------------------------------------------------------------- */
/* Pieces                                                                     */
/* -------------------------------------------------------------------------- */

function PageHeader({ company }: { company: string }) {
  return (
    <header className="flex flex-col gap-2">
      <h1 className="type-h3 text-foreground">Hired workers</h1>
      <p className="max-w-2xl type-body text-muted-foreground">
        Everyone working for {company}. You pay them directly — OnlineJobs.ph
        takes no cut.
      </p>
    </header>
  )
}

/** HiredWorkerCard — one person on the team: who, what they were hired for, pay, start, actions. */
function HiredWorkerCard({ offer }: { offer: Offer }) {
  const p = useProto()
  const [endOpen, setEndOpen] = React.useState(false)
  const first = maria.first
  // Hired workers stay visible on any plan; messaging them needs a paid plan again.
  const locked = p.plan === "free"

  return (
    <Card>
      <CardContent className="@container/hired flex flex-col gap-6">
        <div className="flex items-start gap-4">
          <Avatar className="size-14">
            <AvatarFallback className="bg-blue-100 type-h5 text-primary">
              {/* Named on every plan (you hired her), so her initials show too. */}
              {maria.initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h3 className="type-h5 text-foreground">{maria.name}</h3>
              <Badge variant="success">
                <CheckIcon data-icon="inline-start" />
                Hired
              </Badge>
            </div>
            <p className="type-body-sm text-muted-foreground">{maria.title}</p>
            <p className="inline-flex items-center gap-1.5 type-caption text-muted-foreground">
              <MapPinIcon aria-hidden="true" className="size-3.5" />
              {maria.location}
            </p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="-mt-1 -mr-2 shrink-0" aria-label={`More actions for ${maria.name}`}>
                <MoreHorizontalIcon />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-56">
              <DropdownMenuGroup>
                <DropdownMenuItem onSelect={() => p.navigate("worker-profile")}>View profile</DropdownMenuItem>
                <DropdownMenuItem disabled className="flex-col items-start gap-0.5">
                  <span>Leave a review</span>
                  <span className="type-caption text-muted-foreground">Available after 30 days</span>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onSelect={() => setEndOpen(true)}>
                End contract
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Four across only when each column fits "Full-time · 40 hrs/week" on one line; 2×2 otherwise. */}
        <DetailList layout="grid" className="data-[layout=grid]:@5xl/hired:grid-cols-4">
          <DetailItem icon={BriefcaseIcon} label="Hired for">
            {offer.title}
          </DetailItem>
          <DetailItem icon={CircleDollarSignIcon} label="Pay">
            {offer.pay}
          </DetailItem>
          <DetailItem icon={ClockIcon} label="Hours">
            {offer.hours}
          </DetailItem>
          <DetailItem icon={CalendarIcon} label="Start date">
            {offer.start}
          </DetailItem>
        </DetailList>

        <Separator />

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          {locked ? (
            <Button variant="highlight" className="w-full sm:w-auto" onClick={() => p.startUpgrade("contact")}>
              <LockIcon data-icon="inline-start" />
              Upgrade to message
            </Button>
          ) : (
            <Button className="w-full sm:w-auto" onClick={() => p.navigate("message-thread")}>
              <MessageSquareIcon data-icon="inline-start" />
              Message
            </Button>
          )}
          <Button variant="outline" className="w-full sm:w-auto" onClick={notInPrototype("EasyPay")}>
            <WalletIcon data-icon="inline-start" />
            Pay with EasyPay
          </Button>
        </div>
        {locked && (
          <p className="-mt-4 type-caption text-muted-foreground">
            You’re on the Free plan. {first} stays on your team; upgrade to message her here.
          </p>
        )}
      </CardContent>

      <AlertDialog open={endOpen} onOpenChange={setEndOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>End {first}’s contract?</AlertDialogTitle>
            <AlertDialogDescription>
              {first} moves out of Hired workers and we let her know the contract has ended. Your conversation stays
              in your inbox. Settle any hours you still owe her directly — OnlineJobs.ph doesn’t handle final pay.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep {first}</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={() => toast("Not part of this prototype", { description: "End contract" })}>
              End contract
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  )
}

/** One quiet upsell for the tools that come after hiring. */
function TeamToolsCard() {
  const tools = [
    {
      icon: WalletIcon,
      name: "EasyPay",
      body: "Send salaries to the Philippines with a receipt for every payment.",
      cta: "Set up EasyPay",
    },
    {
      icon: ClockIcon,
      name: "Timeproof",
      body: "See logged hours and what got done each day, without micromanaging.",
      cta: "Try Timeproof",
    },
  ]
  return (
    <Card variant="secondary">
      <CardContent className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2 className="type-h5 text-foreground">Pay and track your team</h2>
          <p className="type-body-sm text-muted-foreground">Optional tools for employers — use them or your own.</p>
        </div>
        <ul className="grid gap-6 md:grid-cols-2">
          {tools.map((t) => (
            <li key={t.name} className="flex gap-4">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background text-primary"
              >
                <t.icon className="size-5" />
              </span>
              <div className="flex min-w-0 flex-col items-start gap-2">
                <div className="flex flex-col gap-1">
                  <h3 className="type-h6 text-foreground">{t.name}</h3>
                  <p className="type-body-sm text-muted-foreground">{t.body}</p>
                </div>
                <Button variant="link" size="sm" className="h-auto px-0" onClick={notInPrototype(t.name)}>
                  {t.cta}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

function NoHiredWorkers({ free }: { free: boolean }) {
  const p = useProto()
  return (
    <Card>
      <CardContent>
        <Empty>
          <EmptyHeader>
            <EmptyMedia>
              <Illustration src="/assets/illustrations/agreement.svg" size="md" />
            </EmptyMedia>
            <EmptyTitle>No hired workers yet</EmptyTitle>
            <EmptyDescription>
              {free
                ? "Free accounts can read applications but can’t message or send offers. Upgrade to hire through OnlineJobs.ph."
                : "When a worker accepts your offer, they show up here with their pay and start date."}
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent className="flex-row flex-wrap justify-center">
            {free ? (
              <>
                <Button variant="highlight" onClick={() => p.startUpgrade("contact")}>
                  See plans
                </Button>
                <Button variant="outline" onClick={() => p.navigate("applications")}>
                  Review applications
                </Button>
              </>
            ) : (
              <Button onClick={() => p.navigate("applications")}>Review applications</Button>
            )}
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

export function HiredWorkersPage() {
  const p = useProto()
  const offer = p.conversation.offer
  const free = p.plan === "free"
  // Someone you hired stays on your team on any plan (e.g. after a downgrade to Free).
  const showTeam = p.pageState() !== "empty" && p.hired && offer

  return (
    <EmployerShell active="Hired workers">
      <PageHeader company={p.people.employer.company} />
      {showTeam ? (
        <>
          {/* One hire: the card already says who, what, pay and start, so no stats strip. */}
          <section aria-labelledby="team-heading" className="flex flex-col gap-4">
            <h2 id="team-heading" className="type-h5 text-foreground">
              Your team
            </h2>
            <HiredWorkerCard offer={offer} />
          </section>
          <TeamToolsCard />
        </>
      ) : (
        <NoHiredWorkers free={free} />
      )}
    </EmployerShell>
  )
}
