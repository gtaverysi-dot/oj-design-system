"use client"

import * as React from "react"
import { CheckIcon, CircleIcon, EyeIcon, EyeOffIcon, Link2OffIcon, LockKeyholeIcon, MailIcon } from "lucide-react"
import { toast } from "sonner"
import { cn } from "cn"

import type { PageId } from "@/components/prototype/flows"
import { FocusShell } from "@/components/prototype/shells"
import { useProto, type Proto } from "@/components/prototype/store"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Illustration } from "@/components/ui/illustration"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"

/* -------------------------------------------------------------------------- */
/* Shared helpers                                                             */
/* -------------------------------------------------------------------------- */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const RESEND_SECONDS = 30

/*
 * The address the reset link went to. Pages remount per step, so it lives
 * outside React to survive "form" → "sent" → "reset".
 */
let resetEmail = ""

/** The address the last reset link went to (Log in prefills it after "Password updated"). */
export function lastResetEmail(): string {
  return resetEmail
}

/* Sign-up draft: what was typed on Sign up, so "Use a different email" on Verify email doesn't wipe it. */

export type SignupDraft = {
  role: "jobseeker" | "employer"
  name: string
  email: string
  country: string
  company: string
  terms: boolean
}

const SIGNUP_DRAFT_KEY = "ojph-proto-signup-draft"
const SIGNUP_EDIT_KEY = "ojph-proto-signup-edit"
/** The password stays in memory only (never in storage). */
let signupPassword = ""

export function saveSignupDraft(draft: SignupDraft, password: string) {
  signupPassword = password
  try {
    sessionStorage.setItem(SIGNUP_DRAFT_KEY, JSON.stringify(draft))
  } catch {}
}

/** Verify email → Sign up: reopen the form with the draft. */
function markSignupEdit() {
  try {
    sessionStorage.setItem(SIGNUP_EDIT_KEY, "1")
  } catch {}
}

/** The draft to reopen Sign up with, when the person came back to change their email (else null). */
export function readSignupEdit(): { draft: Partial<SignupDraft>; password: string } | null {
  try {
    if (sessionStorage.getItem(SIGNUP_EDIT_KEY) !== "1") return null
    const draft = JSON.parse(sessionStorage.getItem(SIGNUP_DRAFT_KEY) ?? "{}") as Partial<SignupDraft>
    return { draft, password: signupPassword }
  } catch {
    return null
  }
}

export function clearSignupEdit() {
  try {
    sessionStorage.removeItem(SIGNUP_EDIT_KEY)
  } catch {}
}

/** OJPH password rule, shared by Sign up and Set a new password: 8+ characters and a number. */
export function passwordRules(password: string) {
  return [
    { label: "At least 8 characters", met: password.length >= 8 },
    { label: "Includes a number", met: /\d/.test(password) },
  ]
}

/**
 * Show `state` of `page`: open the flow step that shows it when there is one
 * (so the control panel follows along), otherwise switch state in place or
 * follow the link.
 */
function goToState(p: Proto, page: PageId, state: string) {
  const i = p.flow.steps.findIndex((s) => s.page === page && s.state === state)
  if (i >= 0 && i !== p.stepIndex) p.goTo(p.flow.id, i)
  else if (page === p.page) p.setPageState(state)
  else p.navigate(page, { state })
}

/** Counts down from `seconds` after `start()`; 0 means ready. Clears its timer on unmount. */
function useCountdown(seconds: number, startRunning = false) {
  const [left, setLeft] = React.useState(startRunning ? seconds : 0)
  React.useEffect(() => {
    if (left <= 0) return
    const t = window.setTimeout(() => setLeft((n) => n - 1), 1000)
    return () => window.clearTimeout(t)
  }, [left])
  return { left, start: () => setLeft(seconds) }
}

/**
 * Centered illustration (or icon) + heading + one sentence: the top of the
 * status cards (link sent, expired). Form cards (Log in, Reset, New password)
 * are left-aligned like any form. Dead-end link states use an icon: no unDraw piece means
 * "expired link", and Time Management already means Timeproof.
 */
function StateHeader({
  src,
  icon: Icon,
  title,
  children,
}: {
  src?: string
  icon?: React.ComponentType
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      {src ? (
        <Illustration src={src} size="sm" />
      ) : Icon ? (
        <span aria-hidden="true" className="flex size-16 items-center justify-center rounded-full bg-warning-subtle text-warning [&_svg]:size-8">
          <Icon />
        </span>
      ) : null}
      <div className="flex flex-col gap-2">
        <h1 className="type-h3 text-foreground">{title}</h1>
        <div className="type-body text-muted-foreground">{children}</div>
      </div>
    </div>
  )
}

/** Small prototype-only shortcut standing in for clicking a link in an email. */
function ProtoShortcut({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <Button variant="link" size="xs" className="h-auto self-center px-0 text-muted-foreground" onClick={onClick}>
      {children}
    </Button>
  )
}

/**
 * An email address in running text. It may wrap only before the "@" (and,
 * if one half still can't fit, inside it) — never mid-word like "maria. / santos@…".
 */
export function Email({ children }: { children: string }) {
  const at = children.lastIndexOf("@")
  return (
    <span className="font-medium break-words text-foreground">
      {at > 0 ? (
        <>
          {children.slice(0, at)}
          <wbr />
          {children.slice(at)}
        </>
      ) : (
        children
      )}
    </span>
  )
}

/* -------------------------------------------------------------------------- */
/* Forgot password                                                            */
/* -------------------------------------------------------------------------- */

function ResetRequestForm() {
  const p = useProto()
  const [email, setEmail] = React.useState(resetEmail)
  const [error, setError] = React.useState<string>()
  const [submitted, setSubmitted] = React.useState(false)
  const validate = (v: string) => (EMAIL_RE.test(v.trim()) ? undefined : "Enter the email you signed up with.")

  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="type-h3 text-foreground">Reset your password</h1>
        <p className="type-body text-muted-foreground">
          Enter your account email and we’ll send you a link to set a new password.
        </p>
      </div>
      <form
        noValidate
        className="flex flex-col gap-6"
        onSubmit={(e) => {
          e.preventDefault()
          setSubmitted(true)
          const err = validate(email)
          setError(err)
          if (err) return document.getElementById("reset-email")?.focus()
          resetEmail = email.trim()
          goToState(p, "forgot-password", "sent")
        }}
      >
        <FieldGroup>
          <Field data-invalid={!!error || undefined}>
            <FieldLabel htmlFor="reset-email" required>
              Email
            </FieldLabel>
            <InputGroup>
              <InputGroupAddon>
                <MailIcon />
              </InputGroupAddon>
              <InputGroupInput
                id="reset-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (submitted) setError(validate(e.target.value))
                }}
                aria-invalid={!!error || undefined}
                required
              />
            </InputGroup>
            <FieldError>{error}</FieldError>
          </Field>
        </FieldGroup>
        <div className="flex flex-col items-center gap-3">
          <Button type="submit" className="w-full">
            Send reset link
          </Button>
          <Button type="button" variant="ghost" className="w-full" onClick={() => goToState(p, "login", "default")}>
            Back to log in
          </Button>
        </div>
      </form>
    </>
  )
}

function ResetLinkSent() {
  const p = useProto()
  const email = resetEmail || p.people.jobseeker.email
  const resend = useCountdown(RESEND_SECONDS, true)
  return (
    <>
      <StateHeader src="/assets/illustrations/message-sent.svg" title="Check your email">
        If an account exists for <Email>{email}</Email>, we’ve sent a reset link. It expires in 1 hour.
      </StateHeader>
      <div className="flex flex-col gap-3">
        <Button
          className="w-full"
          disabled={resend.left > 0}
          onClick={() => {
            resend.start()
            toast.success("Reset link sent again", { description: `Check ${email}.` })
          }}
        >
          {resend.left > 0 ? `Resend link in ${resend.left}s` : "Resend link"}
        </Button>
        <Button variant="ghost" className="w-full" onClick={() => goToState(p, "forgot-password", "form")}>
          Use a different email
        </Button>
      </div>
      <p className="text-center type-body-sm text-muted-foreground">
        Nothing after a few minutes? Check your spam or promotions folder.
      </p>
      <ProtoShortcut onClick={() => goToState(p, "forgot-password", "reset")}>
        Open the reset link (prototype)
      </ProtoShortcut>
    </>
  )
}

/** Password field with a show/hide toggle. */
function PasswordField({
  id,
  label,
  value,
  onChange,
  invalid,
  describedBy,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  invalid?: boolean
  describedBy?: string
}) {
  const [shown, setShown] = React.useState(false)
  return (
    <InputGroup>
      <InputGroupAddon>
        <LockKeyholeIcon />
      </InputGroupAddon>
      <InputGroupInput
        id={id}
        type={shown ? "text" : "password"}
        autoComplete="new-password"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        required
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          size="icon-xs"
          aria-label={shown ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
          aria-pressed={shown}
          onClick={() => setShown((s) => !s)}
        >
          {shown ? <EyeOffIcon /> : <EyeIcon />}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}

/** New pattern: password rules as a checklist that ticks as you type (Sign up and Set a new password). */
export function PasswordChecklist({ id, rules }: { id: string; rules: { label: string; met: boolean }[] }) {
  return (
    <ul id={id} aria-label="Password rules" aria-live="polite" className="flex flex-col gap-1.5">
      {rules.map((r) => (
        <li key={r.label} className={cn("flex items-center gap-2 type-body-sm", r.met ? "text-success" : "text-muted-foreground")}>
          {r.met ? (
            <CheckIcon aria-hidden="true" className="size-4 shrink-0" />
          ) : (
            <CircleIcon aria-hidden="true" className="size-4 shrink-0" />
          )}
          {r.label}
          <span className="sr-only">{r.met ? " (done)" : " (not yet)"}</span>
        </li>
      ))}
    </ul>
  )
}

function NewPasswordForm() {
  const p = useProto()
  const [password, setPassword] = React.useState("")
  const [confirm, setConfirm] = React.useState("")
  const [submitted, setSubmitted] = React.useState(false)
  const rules = [...passwordRules(password), { label: "Both passwords match", met: !!confirm && password === confirm }]
  const strongEnough = rules[0].met && rules[1].met
  const ok = rules.every((r) => r.met)

  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="type-h3 text-foreground">Set a new password</h1>
        <p className="type-body text-muted-foreground">
          For <Email>{resetEmail || p.people.jobseeker.email}</Email>. You’ll use it to log in from now on.
        </p>
      </div>
      <form
        noValidate
        className="flex flex-col gap-6"
        onSubmit={(e) => {
          e.preventDefault()
          setSubmitted(true)
          if (!strongEnough) return document.getElementById("new-password")?.focus()
          if (!ok) return document.getElementById("confirm-password")?.focus()
          goToState(p, "login", "password-updated")
        }}
      >
        <FieldGroup>
          <Field data-invalid={(submitted && !strongEnough) || undefined}>
            <FieldLabel htmlFor="new-password" required>
              New password
            </FieldLabel>
            <PasswordField
              id="new-password"
              label="New password"
              value={password}
              onChange={setPassword}
              invalid={submitted && !strongEnough}
              describedBy="password-rules"
            />
          </Field>
          <Field data-invalid={(submitted && strongEnough && !ok) || undefined}>
            <FieldLabel htmlFor="confirm-password" required>
              Confirm new password
            </FieldLabel>
            <PasswordField
              id="confirm-password"
              label="Confirm new password"
              value={confirm}
              onChange={setConfirm}
              invalid={submitted && strongEnough && !ok}
            />
            {submitted && strongEnough && !ok && <FieldError>The passwords don’t match yet.</FieldError>}
          </Field>
          <PasswordChecklist id="password-rules" rules={rules} />
        </FieldGroup>
        <Button type="submit" className="w-full">
          Update password
        </Button>
      </form>
    </>
  )
}

function ResetLinkExpired() {
  const p = useProto()
  return (
    <>
      <StateHeader icon={Link2OffIcon} title="This link has expired">
        Reset links work for 1 hour and only once. Ask for a new one and use it straight away.
      </StateHeader>
      <div className="flex flex-col gap-3">
        <Button className="w-full" onClick={() => goToState(p, "forgot-password", "form")}>
          Send a new link
        </Button>
        <Button variant="ghost" className="w-full" onClick={() => goToState(p, "login", "default")}>
          Back to log in
        </Button>
      </div>
    </>
  )
}

export function ForgotPasswordPage() {
  const p = useProto()
  const state = p.pageState()
  return (
    <FocusShell area="public">
      <Card className="w-full max-w-md">
        <CardContent className="flex flex-col gap-6">
          {state === "sent" ? (
            <ResetLinkSent />
          ) : state === "reset" ? (
            <NewPasswordForm />
          ) : state === "expired" ? (
            <ResetLinkExpired />
          ) : (
            <ResetRequestForm />
          )}
        </CardContent>
      </Card>
    </FocusShell>
  )
}

/* -------------------------------------------------------------------------- */
/* Verify email                                                               */
/* -------------------------------------------------------------------------- */

export function VerifyEmailPage() {
  const p = useProto()
  // The sign-up flow says whose account this is; elsewhere, the role last picked on Sign up.
  const role =
    p.flow.id === "signup-employer"
      ? "employer"
      : p.flow.id === "signup-jobseeker"
        ? "jobseeker"
        : p.pageState("signup") === "employer"
          ? "employer"
          : "jobseeker"
  const email = p.people[role].email
  const expired = p.pageState() === "expired"
  const resend = useCountdown(RESEND_SECONDS, !expired)
  const { start: restartResend } = resend

  const verified = () => {
    toast.success("Email verified")
    if (p.flow.id === `signup-${role}`) p.proceed()
    else if (role === "jobseeker") p.navigate("onboarding-profile")
    else p.navigate("welcome", { state: "employer" })
  }

  return (
    <FocusShell area="public">
      <Card className="w-full max-w-md">
        <CardContent className="flex flex-col gap-6">
          {expired ? (
            <>
              <StateHeader icon={Link2OffIcon} title="That verification link has expired">
                Links work for 24 hours. We’ll send a fresh one to <Email>{email}</Email>.
              </StateHeader>
              <div className="flex flex-col gap-3">
                <Button
                  className="w-full"
                  onClick={() => {
                    toast.success("New link sent", { description: `Check ${email}.` })
                    p.setPageState("pending")
                    restartResend()
                  }}
                >
                  Send a new link
                </Button>
                <Button variant="ghost" className="w-full" onClick={() => goToState(p, "login", "default")}>
                  Back to log in
                </Button>
              </div>
            </>
          ) : (
            <>
              <StateHeader src="/assets/illustrations/message-sent.svg" title="Verify your email">
                We sent a link to <Email>{email}</Email>. Open it to finish setting up your account.
              </StateHeader>
              <div className="flex flex-col gap-3">
                <Button
                  className="w-full"
                  disabled={resend.left > 0}
                  onClick={() => {
                    resend.start()
                    toast.success("Verification email sent again", { description: `Check ${email}.` })
                  }}
                >
                  {resend.left > 0 ? `Resend email in ${resend.left}s` : "Resend email"}
                </Button>
                <Button
                  variant="ghost"
                  className="w-full"
                  onClick={() => {
                    // Sign up reopens with what was typed, the role kept and the email field focused.
                    markSignupEdit()
                    p.navigate("signup", { state: role })
                  }}
                >
                  Use a different email
                </Button>
              </div>
              <p className="text-center type-body-sm text-muted-foreground">
                Can’t find it? Check your spam or promotions folder, or search for “OnlineJobs.ph”.
              </p>
            </>
          )}
        </CardContent>
        {!expired && (
          <CardFooter className="justify-center border-t">
            <ProtoShortcut onClick={verified}>I’ve verified — continue (prototype)</ProtoShortcut>
          </CardFooter>
        )}
      </Card>
    </FocusShell>
  )
}
