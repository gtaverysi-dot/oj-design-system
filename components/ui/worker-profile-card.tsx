import * as React from "react"
import { EyeIcon, PinIcon } from "lucide-react"
import { cn } from "cn"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { FieldInfo } from "@/components/ui/field"

/**
 * WorkerProfileCard — one result in the worker profile search flow.
 *
 * Layout: avatar + ID Proof score on the left; a white header row with name,
 * title and actions, split from the details by a thin divider; then Looking
 * for / Education / Last active, a 2-line description, and top-skill chips.
 * No tinted band: it disappeared on light-blue (bg-secondary) pages.
 *
 *   nameHidden  blurs the name for free accounts (with an upgrade tooltip)
 *   pinned      pressed state of the Pin button (aria-pressed)
 */
type WorkerSkill = { name: string; experience: string }

type WorkerProfileCardProps = React.ComponentProps<"div"> & {
  name: string
  nameHidden?: boolean
  title: string
  avatarSrc?: string
  idProofScore: number
  lookingFor: React.ReactNode
  education: string
  lastActive: string
  description: string
  skills: WorkerSkill[]
  profileHref: string
  pinned?: boolean
  onPinnedChange?: (pinned: boolean) => void
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

function WorkerProfileCard({
  name,
  nameHidden = false,
  title,
  avatarSrc,
  idProofScore,
  lookingFor,
  education,
  lastActive,
  description,
  skills,
  profileHref,
  pinned = false,
  onPinnedChange,
  className,
  ...props
}: WorkerProfileCardProps) {
  return (
    <Card
      data-slot="worker-profile-card"
      className={cn("@container/worker gap-0 py-0", className)}
      {...props}
    >
      <div className="grid @xl/worker:grid-cols-[auto_1fr]">
        <div className="col-start-1 row-start-1 flex flex-col items-center gap-4 px-8 py-8 @xl/worker:row-end-3 @xl/worker:pr-8">
          <Avatar className="size-28 @3xl/worker:size-40">
            {avatarSrc && <AvatarImage src={avatarSrc} alt="" />}
            <AvatarFallback className="bg-blue-100 font-heading text-4xl font-semibold text-primary">
              {nameHidden ? "?" : initials(name)}
            </AvatarFallback>
          </Avatar>
          <IdProofBadge score={idProofScore} />
        </div>

        <div className="relative row-start-2 flex flex-wrap items-center justify-between gap-4 px-8 pt-0 pb-8 @xl/worker:pt-8 after:absolute after:inset-x-8 after:bottom-0 after:h-px after:bg-border @xl/worker:col-start-2 @xl/worker:row-start-1 @xl/worker:pl-0 @xl/worker:after:left-0">
          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex items-center gap-1.5">
              {nameHidden ? (
                <>
                  <span
                    aria-hidden="true"
                    className="type-h5 blur-[6px] select-none"
                  >
                    {name}
                  </span>
                  <span className="sr-only">Name hidden</span>
                  <FieldInfo label="Why is the name hidden?">
                    Upgrade to see worker names and contact details.
                  </FieldInfo>
                </>
              ) : (
                <span className="type-h5">{name}</span>
              )}
            </div>
            <h3 className="type-h4 text-foreground">{title}</h3>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              size="sm"
              aria-pressed={pinned}
              onClick={onPinnedChange ? () => onPinnedChange(!pinned) : undefined}
              className="aria-pressed:bg-secondary-hover"
            >
              <PinIcon
                data-icon="inline-start"
                className={cn(pinned && "fill-current")}
              />
              {pinned ? "Pinned" : "Pin"}
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href={profileHref}>
                <EyeIcon data-icon="inline-start" />
                View profile
              </a>
            </Button>
          </div>
        </div>

        <div className="row-start-3 flex flex-col gap-5 px-8 pt-6 pb-8 @xl/worker:col-start-2 @xl/worker:row-start-2 @xl/worker:pl-0">
          <dl className="grid gap-5 @lg/worker:grid-cols-2 @3xl/worker:grid-cols-[1.4fr_1fr_1fr]">
            <Detail label="Looking for">{lookingFor}</Detail>
            <Detail label="Education">{education}</Detail>
            <Detail label="Last active">{lastActive}</Detail>
          </dl>

          <dl>
            <Detail label="Profile description">
              <p className="line-clamp-2">{description}</p>
            </Detail>
          </dl>

          <div className="flex flex-col gap-2">
            <span className="type-caption font-semibold tracking-wider text-muted-foreground uppercase">
              Top skills
            </span>
            <ul className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill.name}
                  className="rounded-lg bg-muted px-3 py-1.5 type-body-sm"
                >
                  {skill.name}:{" "}
                  <span className="font-semibold">{skill.experience}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Card>
  )
}

function Detail({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="type-caption font-semibold tracking-wider text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="type-body text-foreground">{children}</dd>
    </div>
  )
}

/** Score circle + "ID Proof" pill in accent green. */
function IdProofBadge({ score }: { score: number }) {
  return (
    <span
      data-slot="id-proof-badge"
      className="inline-flex h-7 items-center gap-2 rounded-full border border-highlight bg-background pr-3 type-caption font-semibold tracking-wider text-highlight-hover uppercase"
    >
      <span className="-ml-px inline-flex size-7 items-center justify-center rounded-full bg-highlight text-highlight-foreground tabular-nums">
        {score}
      </span>
      ID Proof
    </span>
  )
}

export { WorkerProfileCard, IdProofBadge, type WorkerProfileCardProps }
