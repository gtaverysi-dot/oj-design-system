"use client"

import * as React from "react"
import {
  BadgeCheckIcon,
  BriefcaseBusinessIcon,
  CameraIcon,
  ClockIcon,
  CheckCircle2Icon,
  CircleIcon,
  EyeIcon,
  EyeOffIcon,
  FileSearchIcon,
  LockKeyholeIcon,
  MailIcon,
  SearchIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UserRoundIcon,
} from "lucide-react"
import { toast } from "sonner"

import { initials } from "@/components/docs/screens/job-search"
import {
  clearSignupEdit,
  lastResetEmail,
  PasswordChecklist,
  passwordRules,
  readSignupEdit,
  saveSignupDraft,
} from "@/components/prototype/pages/account"
import { flows } from "@/components/prototype/flows"
import { FocusShell, JobseekerShell, PublicShell } from "@/components/prototype/shells"
import { useProto } from "@/components/prototype/store"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { Illustration } from "@/components/ui/illustration"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

/* -------------------------------------------------------------------------- */
/* Shared helpers                                                             */
/* -------------------------------------------------------------------------- */

type Role = "jobseeker" | "employer"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function asRole(key: string): Role {
  return key === "employer" ? "employer" : "jobseeker"
}

/** Inline text link that routes inside the prototype. */
function ProtoLink({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <a
      href="#proto"
      data-proto-ignore
      className="font-medium text-primary underline-offset-4 hover:underline"
      onClick={(e) => {
        e.preventDefault()
        onClick()
      }}
    >
      {children}
    </a>
  )
}

/** Password input with a show/hide toggle inside the field. */
function PasswordInput({
  id,
  value,
  onChange,
  invalid,
  autoComplete,
  describedBy,
}: {
  id: string
  value: string
  onChange: (v: string) => void
  invalid?: boolean
  autoComplete: string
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
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        required
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          size="icon-xs"
          aria-label={shown ? "Hide password" : "Show password"}
          aria-pressed={shown}
          onClick={() => setShown((s) => !s)}
        >
          {shown ? <EyeOffIcon /> : <EyeIcon />}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}

/* -------------------------------------------------------------------------- */
/* Landing                                                                    */
/* -------------------------------------------------------------------------- */

const stats = [
  { value: "2M+", label: "Filipino jobseekers with full profiles" },
  { value: "$0", label: "to post a job and read the applications" },
  { value: "0%", label: "of workers’ pay — OnlineJobs.ph takes no cut" },
]

const steps: Record<Role, { title: string; body: string }[]> = {
  employer: [
    { title: "Post a job for free", body: "Describe the role and the monthly pay. We review free posts, usually within 2 working days." },
    { title: "Read applications", body: "Workers apply with a cover letter and apply points, so the keenest ones rise to the top. Names and contact details unlock when you upgrade." },
    { title: "Hire directly", body: "Upgrade to see who applied, message them and hire. You pay the worker directly — no markup on their salary." },
  ],
  jobseeker: [
    { title: "Build your profile", body: "Add your skills, experience and the monthly pay you expect. It takes about 10 minutes." },
    { title: "Apply with apply points", body: "You get 12 apply points a month. Spend more on the jobs you want most to stand out." },
    { title: "Get hired and paid", body: "Talk to employers directly and keep 100% of your salary. We never charge you to apply." },
  ],
}

const trust = [
  { icon: BadgeCheckIcon, title: "ID Proof on every profile", body: "Workers verify their identity with government ID, so employers know who they're talking to." },
  { icon: ShieldCheckIcon, title: "Scam protection", body: "Every free job post is reviewed by a person before it goes live, and reported posts come down fast." },
  { icon: LockKeyholeIcon, title: "Never pay to get a job", body: "Real employers never ask for fees. If one does, report it and we'll step in." },
]

const testimonials = [
  {
    quote: "We hired our first VA in eight days. Two years later Joy runs our whole customer inbox and we've added three more people from the site.",
    name: "Rachel Morgan",
    role: "Owner, Harbor & Pine Candles · Portland, US",
    result: "4 hires",
  },
  {
    quote: "I used to juggle three gigs. Now I'm full-time with one Australian client at $900 a month, working from home in Iloilo.",
    name: "Joy Villanueva",
    role: "Customer Support Specialist · Iloilo, PH",
    result: "$900/mo",
  },
  {
    quote: "The apply points make a real difference — the applications we get are from people who actually read the post.",
    name: "Tom Fletcher",
    role: "Director, Fletcher Property Group · Brisbane, AU",
    result: "Hired in 2 weeks",
  },
]

function useLandingActions() {
  const p = useProto()
  return {
    hire: () => (p.flow.id === "signup-employer" ? p.proceed() : p.navigate("signup", { state: "employer" })),
    findWork: () => (p.flow.id === "signup-jobseeker" ? p.proceed() : p.navigate("signup", { state: "jobseeker" })),
    logIn: () => (p.flow.id === "login" ? p.proceed() : p.navigate("login")),
    defaultTab: (p.flow.id === "signup-jobseeker" ? "jobseeker" : "employer") as Role,
  }
}

export function LandingPage() {
  const { hire, findWork, logIn, defaultTab } = useLandingActions()

  return (
    <PublicShell>
      {/* Hero */}
      <section className="@container px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid w-full max-w-6xl gap-12 @4xl:grid-cols-[1fr_360px] @4xl:items-center">
          <div className="flex flex-col items-start gap-6">
            <Badge variant="secondary">The original Philippine remote job board</Badge>
            <h1 className="type-display text-balance text-foreground">
              Hire great Filipino remote workers. Find remote work you’re proud of.
            </h1>
            <p className="max-w-xl type-body-lg text-muted-foreground">
              Small businesses in the US, Australia and the UK hire full-time Filipino virtual assistants, designers and
              developers here — directly, with no agency in the middle.
            </p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button size="lg" onClick={hire}>
                <BriefcaseBusinessIcon data-icon="inline-start" />
                Hire talent
              </Button>
              <Button size="lg" variant="highlight-subtle" onClick={findWork}>
                <SearchIcon data-icon="inline-start" />
                Find work
              </Button>
            </div>
            <p className="type-body-sm text-muted-foreground">
              Already have an account? <ProtoLink onClick={logIn}>Log in</ProtoLink>
            </p>
          </div>

          <Card variant="secondary" className="gap-0 py-0">
            <ul className="flex flex-col divide-y divide-background">
              {stats.map((s) => (
                <li key={s.value} className="flex flex-col gap-1 p-6">
                  <span className="type-h2 text-primary">{s.value}</span>
                  <span className="type-body-sm text-muted-foreground">{s.label}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      {/* How it works */}
      <section data-surface="tinted" className="@container bg-secondary px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
          <div className="flex flex-col gap-2">
            <h2 className="type-h2 text-foreground">How it works</h2>
            <p className="max-w-xl type-body-lg text-muted-foreground">Three steps, whichever side you’re on.</p>
          </div>
          <Tabs defaultValue={defaultTab} className="gap-8">
            <TabsList variant="outline">
              <TabsTrigger value="employer">For employers</TabsTrigger>
              <TabsTrigger value="jobseeker">For jobseekers</TabsTrigger>
            </TabsList>
            {(Object.keys(steps) as Role[]).map((role) => (
              <TabsContent key={role} value={role}>
                <ol className="grid gap-6 @3xl:grid-cols-3">
                  {steps[role].map((s, i) => (
                    <li key={s.title} className="flex flex-col gap-3 rounded-xl bg-background p-6">
                      <span
                        aria-hidden="true"
                        className="flex size-10 items-center justify-center rounded-full bg-secondary type-h6 text-primary"
                      >
                        {i + 1}
                      </span>
                      <h3 className="type-h5 text-foreground">{s.title}</h3>
                      <p className="type-body-sm text-muted-foreground">{s.body}</p>
                    </li>
                  ))}
                </ol>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Trust */}
      <section className="@container px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid w-full max-w-6xl gap-12 @4xl:grid-cols-[320px_1fr] @4xl:items-center">
          <div className="flex flex-col items-start gap-4">
            <Illustration src="/assets/illustrations/security-on.svg" size="md" />
            <h2 className="type-h2 text-foreground">Safe hiring, both ways</h2>
            <p className="type-body text-muted-foreground">
              We check people and posts so you can spend your time on the work, not on wondering who’s real.
            </p>
          </div>
          <ul className="grid gap-8 @2xl:grid-cols-3 @4xl:grid-cols-1 @5xl:grid-cols-3">
            {trust.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-4 @2xl:flex-col @4xl:flex-row @5xl:flex-col">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="type-h6 text-foreground">{title}</h3>
                  <p className="type-body-sm text-muted-foreground">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Results */}
      <section data-surface="tinted" className="@container bg-secondary px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
          <h2 className="type-h2 text-foreground">Real hires, real paychecks</h2>
          <ul className="grid gap-6 @3xl:grid-cols-3">
            {testimonials.map((t) => (
              <li key={t.name} className="flex">
                <Card className="w-full">
                  <CardContent className="flex flex-1 flex-col gap-6">
                    <Badge variant="success">{t.result}</Badge>
                    <blockquote className="flex-1 type-body text-foreground">“{t.quote}”</blockquote>
                    <div className="flex items-center gap-3">
                      <Avatar size="lg">
                        <AvatarFallback>{initials(t.name)}</AvatarFallback>
                      </Avatar>
                      <div className="flex min-w-0 flex-col">
                        <span className="type-label text-foreground">{t.name}</span>
                        <span className="type-caption text-muted-foreground">{t.role}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-6 text-center">
          <h2 className="type-h2 text-balance text-foreground">Your next hire — or your next job — is already here.</h2>
          <p className="type-body-lg text-muted-foreground">Creating an account is free for employers and jobseekers.</p>
          <div className="flex w-full flex-col justify-center gap-3 sm:flex-row">
            <Button size="lg" onClick={hire}>
              Hire talent
            </Button>
            <Button size="lg" variant="highlight-subtle" onClick={findWork}>
              Find work
            </Button>
          </div>
        </div>
      </section>
    </PublicShell>
  )
}

/* -------------------------------------------------------------------------- */
/* Sign up                                                                    */
/* -------------------------------------------------------------------------- */

const countries = ["Philippines", "United States", "Australia", "United Kingdom", "Canada", "Other"]

type SignupErrors = Partial<Record<"name" | "email" | "password" | "country" | "company" | "terms", string>>

function validateSignup(role: Role, v: { name: string; email: string; password: string; country: string; company: string; terms: boolean }) {
  const e: SignupErrors = {}
  if (v.name.trim().length < 2) e.name = "Enter your full name."
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter a valid email address, like name@gmail.com."
  if (!passwordRules(v.password).every((r) => r.met)) e.password = "Use at least 8 characters, including a number."
  if (role === "jobseeker" && !v.country) e.country = "Choose the country you live in."
  if (role === "employer" && v.company.trim().length < 2) e.company = "Enter your company or business name."
  if (!v.terms) e.terms = "Please accept the terms to continue."
  return e
}

const roleOptions: { value: Role; title: string; body: string; icon: typeof UserRoundIcon }[] = [
  { value: "jobseeker", title: "I want to work", body: "Find remote jobs", icon: UserRoundIcon },
  { value: "employer", title: "I want to hire", body: "Find Filipino talent", icon: BriefcaseBusinessIcon },
]

export function SignupPage() {
  const p = useProto()
  const role = asRole(p.pageState())
  // Back from Verify email ("Use a different email"): reopen with what was typed.
  const [edit] = React.useState(readSignupEdit)
  const [form, setForm] = React.useState(() => {
    const blank = { name: "", email: "", password: "", country: "", company: "", terms: false }
    if (!edit) return blank
    const { draft } = edit
    return {
      ...blank,
      name: p.people[role].name,
      email: p.people[role].email,
      company: role === "employer" ? p.people.employer.company : "",
      password: draft.role === role ? edit.password : "",
      country: draft.country ?? "",
      terms: draft.terms ?? false,
    }
  })
  React.useEffect(() => {
    if (!edit) return
    clearSignupEdit()
    const input = document.getElementById("signup-email") as HTMLInputElement | null
    input?.focus()
    input?.select()
  }, [edit])
  const [errors, setErrors] = React.useState<SignupErrors>({})
  const [submitted, setSubmitted] = React.useState(false)

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    const next = { ...form, [key]: value }
    setForm(next)
    // After the first submit, re-validate as the user fixes things.
    if (submitted) setErrors(validateSignup(role, next))
  }

  const changeRole = (key: string) => {
    p.setPageState(key)
    if (submitted) setErrors(validateSignup(asRole(key), form))
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    const errs = validateSignup(role, form)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`signup-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    const name = form.name.trim()
    const email = form.email.trim()
    saveSignupDraft({ role, name, email, country: form.country, company: form.company.trim(), terms: form.terms }, form.password)
    if (role === "employer") p.setPeople({ employer: { name, email, company: form.company.trim() } })
    else p.setPeople({ jobseeker: { name, email } })
    toast.success("Account created", { description: `We sent a confirmation link to ${email}.` })
    // Both sign-up flows continue with Verify email. If the role picked isn't
    // this flow's, switch to the matching flow so the rest of the road fits.
    const flowId = `signup-${role}`
    if (p.flow.id === flowId) p.proceed("verify-email")
    else {
      const target = flows.find((f) => f.id === flowId)
      const i = target?.steps.findIndex((st) => st.page === "verify-email") ?? -1
      if (i >= 0) p.goTo(flowId, i)
      else p.navigate("verify-email", { state: "pending" })
    }
  }

  return (
    <FocusShell
      area="public"
      backLabel="Back to home"
      onBack={() => (p.hasPrev ? p.back() : p.navigate("landing"))}
    >
      <Card className="w-full max-w-lg">
        <CardHeader>
          <h1 className="type-h3 text-foreground">Create your free account</h1>
          <CardDescription>
            {role === "employer"
              ? "Post a job and read the applications for free — no card needed."
              : "Apply to remote jobs from employers worldwide. It’s free, always."}
          </CardDescription>
        </CardHeader>
        <form noValidate onSubmit={submit}>
          <CardContent>
            <FieldGroup>
              <FieldSet>
                <FieldLegend variant="label">I’m joining as</FieldLegend>
                <RadioGroup value={role} onValueChange={changeRole} className="grid-cols-2">
                  {roleOptions.map(({ value, title, body, icon: Icon }) => (
                    <FieldLabel key={value} htmlFor={`role-${value}`}>
                      <Field orientation="horizontal">
                        <FieldContent>
                          <Icon className="mb-1 size-5 text-primary" aria-hidden="true" />
                          <FieldTitle>{title}</FieldTitle>
                          <FieldDescription>{body}</FieldDescription>
                        </FieldContent>
                        <RadioGroupItem value={value} id={`role-${value}`} />
                      </Field>
                    </FieldLabel>
                  ))}
                </RadioGroup>
              </FieldSet>

              <Field data-invalid={!!errors.name || undefined}>
                <FieldLabel htmlFor="signup-name" required>
                  Full name
                </FieldLabel>
                <Input
                  id="signup-name"
                  autoComplete="name"
                  placeholder={role === "employer" ? "e.g. Rachel Morgan" : "e.g. Ana Reyes"}
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  aria-invalid={!!errors.name || undefined}
                  required
                />
                <FieldError>{errors.name}</FieldError>
              </Field>

              {role === "employer" && (
                <Field data-invalid={!!errors.company || undefined}>
                  <FieldLabel htmlFor="signup-company" required>
                    Company name
                  </FieldLabel>
                  <Input
                    id="signup-company"
                    autoComplete="organization"
                    placeholder="e.g. Harbor & Pine Candles"
                    value={form.company}
                    onChange={(e) => set("company", e.target.value)}
                    aria-invalid={!!errors.company || undefined}
                    required
                  />
                  <FieldError>{errors.company}</FieldError>
                </Field>
              )}

              <Field data-invalid={!!errors.email || undefined}>
                <FieldLabel htmlFor="signup-email" required>
                  Email
                </FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <MailIcon />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="signup-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    aria-invalid={!!errors.email || undefined}
                    required
                  />
                </InputGroup>
                <FieldError>{errors.email}</FieldError>
              </Field>

              <Field data-invalid={!!errors.password || undefined}>
                <FieldLabel htmlFor="signup-password" required>
                  Password
                </FieldLabel>
                <PasswordInput
                  id="signup-password"
                  autoComplete="new-password"
                  value={form.password}
                  onChange={(v) => set("password", v)}
                  invalid={!!errors.password}
                  describedBy="signup-password-rules"
                />
                <FieldError>{errors.password}</FieldError>
                <PasswordChecklist id="signup-password-rules" rules={passwordRules(form.password)} />
              </Field>

              {role === "jobseeker" && (
                <Field data-invalid={!!errors.country || undefined}>
                  <FieldLabel htmlFor="signup-country" required>
                    Country you live in
                  </FieldLabel>
                  <Select value={form.country} onValueChange={(v) => set("country", v)}>
                    <SelectTrigger id="signup-country" className="w-full" aria-invalid={!!errors.country || undefined}>
                      <SelectValue placeholder="Choose a country" />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FieldError>{errors.country}</FieldError>
                </Field>
              )}

              <Field data-invalid={!!errors.terms || undefined}>
                <Field orientation="horizontal">
                  <Checkbox
                    id="signup-terms"
                    checked={form.terms}
                    onCheckedChange={(c) => set("terms", c === true)}
                    aria-invalid={!!errors.terms || undefined}
                  />
                  <FieldLabel htmlFor="signup-terms" className="font-normal">
                    I agree to the Terms of Service and Privacy Policy
                  </FieldLabel>
                </Field>
                <FieldError>{errors.terms}</FieldError>
              </Field>
            </FieldGroup>
          </CardContent>
          <CardFooter className="mt-6 flex-col items-stretch gap-4">
            <Button type="submit" className="w-full">
              {role === "employer" ? "Create employer account" : "Create account"}
            </Button>
            <p className="text-center type-body-sm text-muted-foreground">
              Already have an account? <ProtoLink onClick={() => p.navigate("login")}>Log in</ProtoLink>
            </p>
          </CardFooter>
        </form>
      </Card>
    </FocusShell>
  )
}

/* -------------------------------------------------------------------------- */
/* Log in                                                                     */
/* -------------------------------------------------------------------------- */

export function LoginPage() {
  const p = useProto()
  const notice = p.pageState()
  // A timed-out session, or a password just reset, already knows who you are.
  const knownEmail = (n: string) =>
    n === "session-expired" ? p.people.jobseeker.email : n === "password-updated" ? lastResetEmail() || p.people.jobseeker.email : ""
  const roleFor = (em: string): Role => (em && em === p.people.employer.email ? "employer" : "jobseeker")
  const [email, setEmail] = React.useState(() => knownEmail(notice))
  const [role, setRole] = React.useState<Role>(() => roleFor(knownEmail(notice)))
  const [password, setPassword] = React.useState("")
  // Never pre-ticked: it's a choice about this device.
  const [remember, setRemember] = React.useState(false)
  // The control panel can switch the notice without remounting: prefill then too.
  const [shownNotice, setShownNotice] = React.useState(notice)
  if (notice !== shownNotice) {
    setShownNotice(notice)
    const known = knownEmail(notice)
    if (known && !email) {
      setEmail(known)
      setRole(roleFor(known))
    }
  }
  const [errors, setErrors] = React.useState<{ email?: string; password?: string }>({})
  const [submitted, setSubmitted] = React.useState(false)

  const validate = (em: string, pw: string) => {
    const e: { email?: string; password?: string } = {}
    if (!EMAIL_RE.test(em.trim())) e.email = "Enter the email you signed up with."
    if (!pw) e.password = "Enter your password."
    return e
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    const errs = validate(email, password)
    setErrors(errs)
    if (errs.email) return document.getElementById("login-email")?.focus()
    if (errs.password) return document.getElementById("login-password")?.focus()
    if (role === "employer") p.navigate("employer-dashboard")
    // Only the Log in flow continues to the job board as its next step.
    else if (p.flow.id === "login") p.proceed("job-search")
    else p.navigate("job-search")
  }

  const forgot = () => p.navigate("forgot-password", { state: "form" })

  return (
    <FocusShell area="public" backLabel="Back to home" onBack={() => (p.hasPrev ? p.back() : p.navigate("landing"))}>
      <Card className="w-full max-w-md">
        <CardHeader>
          <h1 className="type-h3 text-foreground">Welcome back</h1>
          <CardDescription>
            {role === "employer"
              ? "Log in to your employer account — you’ll land on your dashboard."
              : "Log in to your jobseeker account — you’ll land on the job board."}
          </CardDescription>
        </CardHeader>
        <form noValidate onSubmit={submit}>
          <CardContent>
            <FieldGroup>
              {notice === "session-expired" && (
                <Alert variant="info">
                  <ClockIcon />
                  <AlertDescription>
                    You were signed out after 30 minutes of inactivity. Log in again to continue.
                  </AlertDescription>
                </Alert>
              )}
              {notice === "password-updated" && (
                <Alert variant="success">
                  <CheckCircle2Icon />
                  <AlertDescription>Password updated. Log in with your new password.</AlertDescription>
                </Alert>
              )}
              <Tabs value={role} onValueChange={(v) => setRole(asRole(v))}>
                <TabsList variant="outline" aria-label="I’m logging in as" className="w-full">
                  <TabsTrigger value="jobseeker">Jobseeker</TabsTrigger>
                  <TabsTrigger value="employer">Employer</TabsTrigger>
                </TabsList>
              </Tabs>
              <Field data-invalid={!!errors.email || undefined}>
                <FieldLabel htmlFor="login-email">Email</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <MailIcon />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (submitted) setErrors(validate(e.target.value, password))
                    }}
                    aria-invalid={!!errors.email || undefined}
                    required
                  />
                </InputGroup>
                <FieldError>{errors.email}</FieldError>
              </Field>
              <Field data-invalid={!!errors.password || undefined}>
                <div className="flex items-center justify-between gap-4">
                  <FieldLabel htmlFor="login-password">Password</FieldLabel>
                  <Button type="button" variant="link" size="xs" className="h-auto px-0" onClick={forgot}>
                    Forgot password?
                  </Button>
                </div>
                <PasswordInput
                  id="login-password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(v) => {
                    setPassword(v)
                    if (submitted) setErrors(validate(email, v))
                  }}
                  invalid={!!errors.password}
                />
                <FieldError>{errors.password}</FieldError>
              </Field>
              <Field orientation="horizontal">
                <Checkbox id="login-remember" checked={remember} onCheckedChange={(c) => setRemember(c === true)} />
                <FieldLabel htmlFor="login-remember" className="font-normal">
                  Keep me logged in on this device
                </FieldLabel>
              </Field>
            </FieldGroup>
          </CardContent>
          <CardFooter className="mt-6 flex-col items-stretch gap-4">
            <Button type="submit" className="w-full">
              Log in
            </Button>
            {/* A returning user (timed out, or just reset their password) already has an account. */}
            {notice !== "session-expired" && notice !== "password-updated" && (
              <p className="text-center type-body-sm text-muted-foreground">
                New to OnlineJobs.ph? <ProtoLink onClick={() => p.navigate("signup")}>Create a free account</ProtoLink>
              </p>
            )}
          </CardFooter>
        </form>
      </Card>
    </FocusShell>
  )
}

/* -------------------------------------------------------------------------- */
/* Onboarding: build your profile                                             */
/* -------------------------------------------------------------------------- */

const skillOptions = [
  "Virtual Assistance",
  "Customer Service",
  "Social Media Marketing",
  "Graphic Design",
  "Content Writing",
  "Bookkeeping",
  "Data Entry",
  "SEO",
  "Video Editing",
  "Web Development",
  "Email Marketing",
  "Project Management",
]

const experienceOptions = ["Less than 1 year", "1–2 years", "3–5 years", "6–10 years", "More than 10 years"]

const availabilityOptions = [
  { value: "Full-time", body: "8 hours a day, 5 days a week" },
  { value: "Part-time", body: "About 4 hours a day" },
  { value: "Gig", body: "Short projects, paid per task" },
]

type Profile = {
  title: string
  skills: string[]
  experience: string
  salary: string
  availability: string
  about: string
  photo: boolean
}

type ProfileErrors = Partial<Record<"title" | "skills" | "experience" | "salary" | "availability" | "about", string>>

const ABOUT_MIN = 80

function validateProfile(v: Profile): ProfileErrors {
  const e: ProfileErrors = {}
  if (v.title.trim().length < 3) e.title = "Add a title, like “Virtual Assistant”."
  if (v.skills.length < 3) e.skills = `Pick at least 3 skills (${v.skills.length} picked).`
  if (!v.experience) e.experience = "Choose how long you’ve been doing this work."
  const salary = Number(v.salary)
  if (!v.salary || Number.isNaN(salary)) e.salary = "Enter the monthly pay you expect, in US dollars."
  else if (salary < 100 || salary > 10000) e.salary = "Enter an amount between $100 and $10,000."
  if (!v.availability) e.availability = "Choose how much time you can give."
  if (v.about.trim().length < ABOUT_MIN) e.about = `Write at least ${ABOUT_MIN} characters so employers get a feel for you.`
  return e
}

/** Checklist items shown in the side note; each maps to part of the form. */
function profileChecklist(v: Profile) {
  return [
    { label: "Photo", done: v.photo },
    { label: "Professional title", done: v.title.trim().length >= 3 },
    { label: "3 or more skills", done: v.skills.length >= 3 },
    { label: "Experience", done: !!v.experience },
    { label: "Expected pay", done: Number(v.salary) >= 100 && Number(v.salary) <= 10000 },
    { label: "Availability", done: !!v.availability },
    { label: "About you", done: v.about.trim().length >= ABOUT_MIN },
  ]
}

export function OnboardingProfilePage() {
  const p = useProto()
  const [v, setV] = React.useState<Profile>({
    title: "",
    skills: [],
    experience: "",
    salary: "",
    availability: "",
    about: "",
    photo: false,
  })
  const [errors, setErrors] = React.useState<ProfileErrors>({})
  const [submitted, setSubmitted] = React.useState(false)

  const update = (patch: Partial<Profile>) => {
    const next = { ...v, ...patch }
    setV(next)
    if (submitted) setErrors(validateProfile(next))
  }

  const toggleSkill = (skill: string, on: boolean) =>
    update({ skills: on ? [...v.skills, skill] : v.skills.filter((s) => s !== skill) })

  const checklist = profileChecklist(v)
  const done = checklist.filter((c) => c.done).length
  const percent = Math.round((done / checklist.length) * 100)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    const errs = validateProfile(v)
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      document.getElementById(`profile-${first}`)?.focus()
      return
    }
    toast.success("Profile saved", { description: "Employers can now find you in Find talent." })
    p.proceed("welcome")
  }

  const skip = () => {
    toast("Profile saved as a draft", { description: "Finish it any time from My Profile." })
    p.proceed("welcome")
  }

  return (
    <JobseekerShell showSearch={false}>
      <div className="@container mx-auto flex w-full max-w-5xl flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="type-h2 text-foreground">Build your profile</h1>
          <p className="type-body text-muted-foreground">
            This is what employers see when they find you. You can change it later.
          </p>
        </div>

        <div className="grid items-start gap-6 @4xl:grid-cols-[1fr_300px]">
          <Card>
            <CardHeader>
              <CardTitle>Your profile is {percent}% complete</CardTitle>
              <CardDescription>
                {done} of {checklist.length} sections done
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Progress value={percent} aria-label="Profile completeness" />
            </CardContent>

            <Separator />

            <form noValidate onSubmit={submit} className="flex flex-col gap-6">
              <CardContent>
                <FieldGroup className="gap-8">
                  {/* Photo */}
                  <div className="flex items-center gap-4">
                    <Avatar className="size-16">
                      <AvatarFallback className="type-h5">
                        {v.photo ? initials(p.people.jobseeker.name) : <CameraIcon className="size-6" aria-hidden="true" />}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col items-start gap-2">
                      <div className="flex flex-col">
                        <span className="type-label text-foreground">Profile photo</span>
                        <span className="type-body-sm text-muted-foreground">A clear, friendly headshot. JPG or PNG.</span>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          update({ photo: true })
                          toast.success("Photo uploaded", { description: "headshot.jpg" })
                        }}
                      >
                        {v.photo ? "Change photo" : "Upload photo"}
                      </Button>
                    </div>
                  </div>

                  <Field data-invalid={!!errors.title || undefined}>
                    <FieldLabel htmlFor="profile-title" required>
                      Professional title
                    </FieldLabel>
                    <Input
                      id="profile-title"
                      placeholder="e.g. Virtual Assistant & Customer Support"
                      value={v.title}
                      onChange={(e) => update({ title: e.target.value })}
                      aria-invalid={!!errors.title || undefined}
                      required
                    />
                    <FieldError>{errors.title}</FieldError>
                  </Field>

                  <FieldSet data-invalid={!!errors.skills || undefined}>
                    <FieldLegend>
                      Skills <span className="font-normal text-muted-foreground">({v.skills.length} of 8)</span>
                    </FieldLegend>
                    <FieldDescription>Pick 3 to 8 skills you’re confident doing for a client.</FieldDescription>
                    <div className="grid gap-3 @md:grid-cols-2 @2xl:grid-cols-3" id="profile-skills" tabIndex={-1}>
                      {skillOptions.map((skill) => {
                        const id = `skill-${skill.replace(/\W+/g, "-").toLowerCase()}`
                        const checked = v.skills.includes(skill)
                        return (
                          <Field key={skill} orientation="horizontal" data-disabled={(!checked && v.skills.length >= 8) || undefined}>
                            <Checkbox
                              id={id}
                              checked={checked}
                              disabled={!checked && v.skills.length >= 8}
                              onCheckedChange={(c) => toggleSkill(skill, c === true)}
                            />
                            <FieldLabel htmlFor={id} className="font-normal">
                              {skill}
                            </FieldLabel>
                          </Field>
                        )
                      })}
                    </div>
                    <FieldError>{errors.skills}</FieldError>
                  </FieldSet>

                  <div className="grid gap-5 @2xl:grid-cols-2">
                    <Field data-invalid={!!errors.experience || undefined}>
                      <FieldLabel htmlFor="profile-experience" required>
                        Years of experience
                      </FieldLabel>
                      <Select value={v.experience} onValueChange={(experience) => update({ experience })}>
                        <SelectTrigger
                          id="profile-experience"
                          className="w-full"
                          aria-invalid={!!errors.experience || undefined}
                        >
                          <SelectValue placeholder="Choose one" />
                        </SelectTrigger>
                        <SelectContent>
                          {experienceOptions.map((o) => (
                            <SelectItem key={o} value={o}>
                              {o}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FieldError>{errors.experience}</FieldError>
                    </Field>

                    <Field data-invalid={!!errors.salary || undefined}>
                      <FieldLabel htmlFor="profile-salary" required>
                        Expected monthly salary
                      </FieldLabel>
                      <InputGroup>
                        <InputGroupAddon>
                          <InputGroupText>$</InputGroupText>
                        </InputGroupAddon>
                        <InputGroupInput
                          id="profile-salary"
                          inputMode="numeric"
                          placeholder="600"
                          value={v.salary}
                          onChange={(e) => update({ salary: e.target.value.replace(/[^\d]/g, "") })}
                          aria-invalid={!!errors.salary || undefined}
                          required
                        />
                        <InputGroupAddon align="inline-end">
                          <InputGroupText>USD / month</InputGroupText>
                        </InputGroupAddon>
                      </InputGroup>
                      {errors.salary ? (
                        <FieldError>{errors.salary}</FieldError>
                      ) : (
                        <FieldDescription>Full-time VAs here usually ask $400–$800.</FieldDescription>
                      )}
                    </Field>
                  </div>

                  <FieldSet data-invalid={!!errors.availability || undefined}>
                    <FieldLegend>Availability</FieldLegend>
                    <RadioGroup
                      id="profile-availability"
                      value={v.availability}
                      onValueChange={(availability) => update({ availability })}
                      className="@2xl:grid-cols-3"
                      aria-invalid={!!errors.availability || undefined}
                    >
                      {availabilityOptions.map((o) => (
                        <FieldLabel key={o.value} htmlFor={`avail-${o.value}`}>
                          <Field orientation="horizontal">
                            <RadioGroupItem value={o.value} id={`avail-${o.value}`} />
                            <FieldContent>
                              <FieldTitle>{o.value}</FieldTitle>
                              <FieldDescription>{o.body}</FieldDescription>
                            </FieldContent>
                          </Field>
                        </FieldLabel>
                      ))}
                    </RadioGroup>
                    <FieldError>{errors.availability}</FieldError>
                  </FieldSet>

                  <Field data-invalid={!!errors.about || undefined}>
                    <FieldLabel htmlFor="profile-about" required>
                      About you
                    </FieldLabel>
                    <Textarea
                      id="profile-about"
                      rows={5}
                      placeholder="What do you do best, who have you worked with, and what are you looking for next?"
                      value={v.about}
                      onChange={(e) => update({ about: e.target.value })}
                      aria-invalid={!!errors.about || undefined}
                      required
                    />
                    {errors.about ? (
                      <FieldError>{errors.about}</FieldError>
                    ) : (
                      <FieldDescription>
                        {v.about.trim().length < ABOUT_MIN
                          ? `${ABOUT_MIN - v.about.trim().length} more characters to go`
                          : "Looks good."}
                      </FieldDescription>
                    )}
                  </Field>
                </FieldGroup>
              </CardContent>

              <CardFooter className="flex-col-reverse items-stretch border-t sm:flex-row sm:justify-end">
                <Button type="button" variant="ghost" onClick={skip}>
                  Skip for now
                </Button>
                <Button type="submit">Save and continue</Button>
              </CardFooter>
            </form>
          </Card>

          <Card className="@4xl:sticky @4xl:top-6">
            <CardContent className="flex flex-col gap-4">
              <Illustration src="/assets/illustrations/online-resume.svg" size="sm" className="self-start" />
              <div className="flex flex-col gap-1">
                <h2 className="type-h5 text-foreground">Complete profiles get more replies</h2>
                <p className="type-body-sm text-muted-foreground">
                  Employers search by skill and pay first. A full profile shows up in more searches and gets messaged
                  before half-finished ones.
                </p>
              </div>
              <ul className="flex flex-col gap-2" aria-label="Profile checklist">
                {checklist.map((c) => (
                  <li key={c.label} className="flex items-center gap-2 type-body-sm">
                    {c.done ? (
                      <CheckCircle2Icon className="size-4 shrink-0 text-success" aria-hidden="true" />
                    ) : (
                      <CircleIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                    )}
                    <span className={c.done ? "text-foreground" : "text-muted-foreground"}>{c.label}</span>
                    <span className="sr-only">{c.done ? "(done)" : "(to do)"}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </JobseekerShell>
  )
}

/* -------------------------------------------------------------------------- */
/* Welcome                                                                    */
/* -------------------------------------------------------------------------- */

function NextSteps({ items }: { items: { icon: typeof SearchIcon; title: string; body: React.ReactNode }[] }) {
  return (
    <Card className="w-full text-left">
      <CardContent>
        <ol className="flex flex-col gap-6">
          {items.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="type-h6 text-foreground">{title}</h2>
                <div className="type-body-sm text-muted-foreground">{body}</div>
              </div>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  )
}

export function WelcomePage() {
  const p = useProto()
  const role = asRole(p.pageState())
  const first = (name: string) => name.trim().split(/\s+/)[0]

  return (
    <FocusShell area={role}>
      <div className="flex w-full max-w-xl flex-col items-center gap-8 text-center">
        <Illustration src="/assets/illustrations/welcome-aboard.svg" size="lg" />
        {role === "jobseeker" ? (
          <>
            <div className="flex flex-col gap-3">
              <h1 className="type-h1 text-foreground">Welcome, {first(p.people.jobseeker.name)}</h1>
              <p className="type-body-lg text-muted-foreground">
                Your account is ready. Here’s how to land your first remote job.
              </p>
            </div>
            <NextSteps
              items={[
                {
                  icon: SearchIcon,
                  title: "Browse jobs that fit your skills",
                  body: "Filter by skill, job type and monthly pay. New posts go up every day.",
                },
                {
                  icon: SparklesIcon,
                  title: `Apply with your ${p.jobseeker.balance} apply points`,
                  body: (
                    <>
                      You get <strong className="font-semibold text-foreground">12 apply points every month</strong>.
                      Each application costs 1 to 5 points — spend more on the jobs you want most and you’ll appear
                      higher in that employer’s list. Points refill on the 1st.
                    </>
                  ),
                },
                {
                  icon: ShieldCheckIcon,
                  title: "Never pay to get a job",
                  body: "Real employers never ask you for money. If one does, report the post.",
                },
              ]}
            />
            <Button size="lg" className="w-full sm:w-auto" onClick={() => p.proceed("job-search")}>
              Find jobs
            </Button>
          </>
        ) : (
          <>
            <div className="flex flex-col gap-3">
              <h1 className="type-h1 text-foreground">Welcome, {first(p.people.employer.name)}</h1>
              <p className="type-body-lg text-muted-foreground">
                Your employer account is ready and you’re on the free plan. Here’s what you can do now, and what upgrading adds.
              </p>
            </div>
            <NextSteps
              items={[
                {
                  icon: BriefcaseBusinessIcon,
                  title: "Post a job — free",
                  body: "Free posts are reviewed by our team, usually within 2 working days.",
                },
                {
                  icon: FileSearchIcon,
                  title: "Read applications",
                  body: "Read each cover letter and profile as it comes in. Names and contact details stay hidden on the free plan.",
                },
                {
                  icon: MailIcon,
                  title: "Upgrade to contact and hire",
                  body: "A paid plan shows names and contact details, unlocks messaging and hiring, and posts your jobs instantly.",
                },
              ]}
            />
            {/* Posting the first job is the next step. In the sign-up flow it's step 6 (Next in the panel still visits the dashboard first). */}
            <div className="flex w-full flex-col justify-center gap-3 sm:flex-row">
              <Button size="lg" onClick={() => p.navigate("post-job")}>
                Post a job
              </Button>
              <Button size="lg" variant="outline" onClick={() => p.proceed("employer-dashboard")}>
                Go to dashboard
              </Button>
            </div>
          </>
        )}
      </div>
    </FocusShell>
  )
}
