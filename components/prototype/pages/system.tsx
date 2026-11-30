"use client"

import * as React from "react"
import { CloudIcon, HomeIcon, RotateCwIcon, SearchIcon } from "lucide-react"
import { toast } from "sonner"

import { PublicShell } from "@/components/prototype/shells"
import { useProto } from "@/components/prototype/store"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia } from "@/components/ui/empty"
import { Illustration } from "@/components/ui/illustration"

/** Full-page state: large illustration, page title, one sentence, actions. */
function SystemState({
  illustration,
  code,
  title,
  description,
  actions,
  note,
}: {
  illustration: string
  code: string
  title: string
  description: string
  actions: React.ReactNode
  note?: React.ReactNode
}) {
  return (
    <PublicShell>
      <Empty className="px-4 py-16 md:py-24">
        <EmptyMedia>
          <Illustration src={illustration} size="lg" />
        </EmptyMedia>
        <EmptyHeader className="max-w-lg gap-3">
          <span className="type-label text-muted-foreground">{code}</span>
          <h1 className="type-h1 text-foreground">{title}</h1>
          <EmptyDescription className="type-body-lg">{description}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="mt-4 max-w-lg gap-6">
          <div className="flex w-full flex-col justify-center gap-3 sm:flex-row">{actions}</div>
          {note}
        </EmptyContent>
      </Empty>
    </PublicShell>
  )
}

export function NotFoundPage() {
  const p = useProto()
  return (
    <SystemState
      illustration="/assets/illustrations/page-not-found.svg"
      code="Error 404"
      title="We can’t find that page"
      description="The link may be old, or the job post may have been filled and taken down."
      actions={
        <>
          <Button size="lg" onClick={() => p.navigate("landing")}>
            <HomeIcon data-icon="inline-start" />
            Go to home
          </Button>
          {/* Logged-out visitors start at sign up, not inside the jobseeker app. */}
          <Button size="lg" variant="outline" onClick={() => p.navigate("signup", { state: "jobseeker" })}>
            <SearchIcon data-icon="inline-start" />
            Find work
          </Button>
        </>
      }
    />
  )
}

export function ServerErrorPage() {
  const p = useProto()
  return (
    <SystemState
      illustration="/assets/illustrations/server-down.svg"
      code="Error 500"
      title="Something went wrong on our side"
      description="It’s not you — our servers hit a problem. Your account and messages are safe."
      actions={
        <>
          <Button size="lg" onClick={() => toast("Still down — we're on it")}>
            <RotateCwIcon data-icon="inline-start" />
            Try again
          </Button>
          <Button size="lg" variant="ghost" onClick={() => p.navigate("landing")}>
            Go to home
          </Button>
        </>
      }
      note={
        <p className="type-body-sm text-muted-foreground">
          Our team was alerted automatically. Most outages are fixed within 30 minutes.
        </p>
      }
    />
  )
}

export function OfflinePage() {
  return (
    <SystemState
      illustration="/assets/illustrations/connection-lost.svg"
      code="No connection"
      title="You’re offline"
      description="Check your Wi-Fi or mobile data, then try again."
      actions={
        <Button
          size="lg"
          onClick={() => toast.error("Still offline", { description: "We’ll reconnect as soon as your internet is back." })}
        >
          <RotateCwIcon data-icon="inline-start" />
          Try again
        </Button>
      }
      note={
        <Alert variant="info">
          <CloudIcon />
          <AlertTitle>Your drafts are saved</AlertTitle>
          <AlertDescription>
            Cover letters, messages and job posts you were writing are kept on this device and sync when you’re back
            online.
          </AlertDescription>
        </Alert>
      }
    />
  )
}
