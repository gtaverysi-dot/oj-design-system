"use client"

import * as React from "react"
import { CircleCheckIcon, CircleHelpIcon, InfoIcon, MailIcon } from "lucide-react"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"

const skillOptions = ["Virtual Assistant", "Graphic Design", "Web Development", "Content Writing"]

export type PostAJobValues = {
  title: string
  salary: string
  skill: string
  description: string
  email: string
  contactPerson: string
}

/** free = "Submit job (for approval)", upgrade = "Submit and upgrade", post = paid plan's "Post job". */
export type PostAJobSubmitMode = "free" | "upgrade" | "post"

type Required = keyof PostAJobValues

const requiredMessages: Record<Required, string> = {
  title: "Enter a job title.",
  description: "Describe the job.",
  salary: "Enter the wage, with currency and period.",
  email: "Enter an email address.",
  contactPerson: "Enter a contact person.",
  skill: "Pick the primary skill.",
}

/**
 * Post a Job form. Without props it's the static docs screen. Pass `onSubmit`
 * to validate and submit it (prototype); `upgradedPlan` swaps the two submit
 * buttons for a single instant "Post job".
 */
export function PostAJobScreen({
  onSubmit,
  defaultValues,
  upgradedPlan,
  onUpgrade,
  onHelp,
  titleAs: Title = "h2",
  notice,
  submitLabel,
  submitNote,
  validate,
  pageTitle = "Post a Job",
  defaultEmploymentType = "any",
  salaryPlaceholder = "Indicate currency (e.g. Php 20,000/mo, $400/mo)",
  salaryInfo = "Include the currency and pay period, e.g. Php 20,000/mo or $400/mo.",
  upgradeVariant = "outline",
  idProof,
}: {
  onSubmit?: (mode: PostAJobSubmitMode, data: PostAJobValues) => void
  defaultValues?: Partial<PostAJobValues>
  /** Plan name (e.g. "Premium") when the account is upgraded: the job posts instantly. */
  upgradedPlan?: string
  /** The "Upgrade" link in the free-account notice. */
  onUpgrade?: () => void
  /** The "Need help hiring?" button. */
  onHelp?: () => void
  titleAs?: "h1" | "h2"
  /** Replaces the plan notice at the top (e.g. a reviewer's note when fixing a post). */
  notice?: React.ReactNode
  /** One submit button with this label (mode "free") instead of the plan's buttons. */
  submitLabel?: string
  /** Helper line under the single `submitLabel` button. */
  submitNote?: string
  /** Extra checks after the required fields; return field errors to block submit. */
  validate?: (data: PostAJobValues) => Partial<Record<keyof PostAJobValues, string>>
  /** Page heading, e.g. "Edit job post" when fixing an existing post. */
  pageTitle?: string
  /** Starting "Type of employment" (an existing post keeps its own). */
  defaultEmploymentType?: "any" | "full" | "part" | "gig"
  /** Wage / Salary placeholder and its info tip (e.g. USD only). */
  salaryPlaceholder?: string
  salaryInfo?: string
  /** "Submit and upgrade" button style; `highlight` marks it as the upgrade CTA. */
  upgradeVariant?: "outline" | "highlight"
  /** Overrides the ID Proof field's label and options (e.g. scores out of 100). */
  idProof?: { label: string; options: { value: string; label: string }[] }
} = {}) {
  const [skill, setSkill] = React.useState(defaultValues?.skill ?? "")
  const [errors, setErrors] = React.useState<Partial<Record<Required, string>>>({})
  const skills =
    defaultValues?.skill && !skillOptions.includes(defaultValues.skill)
      ? [defaultValues.skill, ...skillOptions]
      : skillOptions

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!onSubmit) return
    const form = new FormData(e.currentTarget)
    const get = (k: string) => String(form.get(k) ?? "").trim()
    const data: PostAJobValues = {
      title: get("title"),
      salary: get("salary"),
      skill,
      description: get("description"),
      email: get("email"),
      contactPerson: get("contactPerson"),
    }
    const next: Partial<Record<Required, string>> = {}
    for (const key of Object.keys(requiredMessages) as Required[]) {
      if (!data[key]) next[key] = requiredMessages[key]
    }
    if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) next.email = "Enter a valid email address."
    if (validate) {
      for (const [key, msg] of Object.entries(validate(data)) as [Required, string | undefined][]) {
        if (msg && !next[key]) next[key] = msg
      }
    }
    setErrors(next)
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0]
      e.currentTarget.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus()
      return
    }
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    onSubmit((submitter?.value as PostAJobSubmitMode) || "free", data)
  }

  const clear = (key: Required) => () => {
    if (errors[key]) setErrors((errs) => ({ ...errs, [key]: undefined }))
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-3xl flex-col gap-6"
    >
      <Title className="type-h2 text-center">{pageTitle}</Title>

      {notice ? (
        notice
      ) : upgradedPlan ? (
        <Alert variant="success">
          <CircleCheckIcon />
          <AlertDescription>
            You&rsquo;re on <strong className="font-semibold">{upgradedPlan}</strong>, so
            this job skips the approval queue and goes live the moment you post
            it. You&rsquo;ll see every applicant&rsquo;s contact details.
          </AlertDescription>
        </Alert>
      ) : (
        <Alert variant="warning">
          <InfoIcon />
          <AlertDescription>
            With a free account you will be able to see applications to your
            job. You can gauge very well if you&rsquo;ll be able to find
            someone suitable. It&rsquo;s sort-of like a free trial. You will{" "}
            <strong className="font-semibold">NOT</strong> be able to see
            contact information in those job applications.{" "}
            <a
              href="#"
              className="font-semibold"
              onClick={
                onUpgrade
                  ? (e) => {
                      e.preventDefault()
                      onUpgrade()
                    }
                  : undefined
              }
            >
              Upgrade
            </a>{" "}
            to see contact information.
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle>Job Information</CardTitle>
          <Button type="button" variant="outline" size="xs" onClick={onHelp}>
            <CircleHelpIcon data-icon="inline-start" />
            Need help hiring?
          </Button>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="grid gap-4 md:grid-cols-2">
              <Field data-invalid={!!errors.title || undefined}>
                <FieldLabel
                  htmlFor="job-title"
                  required
                  info="Keep it specific — “Social Media Manager” gets better applicants than “Marketing Person”."
                >
                  Job title
                </FieldLabel>
                <Input
                  id="job-title"
                  name="title"
                  data-field="title"
                  placeholder="Who do you need?"
                  defaultValue={defaultValues?.title}
                  aria-invalid={!!errors.title || undefined}
                  onChange={clear("title")}
                  required
                />
                <FieldError>{errors.title}</FieldError>
              </Field>
              <Field>
                <FieldLabel htmlFor="employment-type" required>
                  Type of employment
                </FieldLabel>
                <Select defaultValue={defaultEmploymentType}>
                  <SelectTrigger id="employment-type">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent position="popper">
                    <SelectGroup>
                      <SelectItem value="any">Any</SelectItem>
                      <SelectItem value="full">Full-time</SelectItem>
                      <SelectItem value="part">Part-time</SelectItem>
                      <SelectItem value="gig">Gig / project</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <Field data-invalid={!!errors.description || undefined}>
              <FieldLabel
                htmlFor="job-description"
                required
                info="Cover daily tasks, tools you use, and working hours. Longer, clearer descriptions get better applicants."
              >
                Job description
              </FieldLabel>
              <Textarea
                id="job-description"
                name="description"
                data-field="description"
                placeholder="Describe the job to be done"
                className="min-h-36"
                defaultValue={defaultValues?.description}
                aria-invalid={!!errors.description || undefined}
                onChange={clear("description")}
                required
              />
              <FieldError>{errors.description}</FieldError>
            </Field>

            <div className="grid gap-4 md:grid-cols-2">
              <Field data-invalid={!!errors.salary || undefined}>
                <FieldLabel
                  htmlFor="wage"
                  required
                  info={salaryInfo}
                >
                  Wage / Salary
                </FieldLabel>
                <Input
                  id="wage"
                  name="salary"
                  data-field="salary"
                  placeholder={salaryPlaceholder}
                  defaultValue={defaultValues?.salary}
                  aria-invalid={!!errors.salary || undefined}
                  onChange={clear("salary")}
                  required
                />
                <FieldError>{errors.salary}</FieldError>
              </Field>
              <Field>
                <FieldLabel
                  htmlFor="id-proof"
                  info="ID Proof Score reflects how verified a worker's identity is. Higher scores mean more verification steps passed."
                >
                  {idProof?.label ?? "Required ID proof greater than"}
                </FieldLabel>
                <Select>
                  <SelectTrigger id="id-proof">
                    <SelectValue placeholder="Select ID Proof Score" />
                  </SelectTrigger>
                  <SelectContent position="popper">
                    <SelectGroup>
                      {idProof ? (
                        idProof.options.map((o) => (
                          <SelectItem key={o.value} value={o.value}>
                            {o.label}
                          </SelectItem>
                        ))
                      ) : (
                        <>
                          <SelectItem value="0">No minimum</SelectItem>
                          <SelectItem value="1">1+</SelectItem>
                          <SelectItem value="2">2+</SelectItem>
                          <SelectItem value="3">3+</SelectItem>
                        </>
                      )}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Field data-invalid={!!errors.email || undefined}>
                <FieldLabel htmlFor="email" required>
                  Email
                </FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <MailIcon />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="email"
                    name="email"
                    data-field="email"
                    type="email"
                    placeholder="name@mail.com"
                    defaultValue={defaultValues?.email}
                    aria-invalid={!!errors.email || undefined}
                    onChange={clear("email")}
                    required
                  />
                </InputGroup>
                <FieldError>{errors.email}</FieldError>
              </Field>
              <Field data-invalid={!!errors.contactPerson || undefined}>
                <FieldLabel htmlFor="contact-person" required>
                  Contact person
                </FieldLabel>
                <Input
                  id="contact-person"
                  name="contactPerson"
                  data-field="contactPerson"
                  placeholder="John Doe"
                  defaultValue={defaultValues?.contactPerson}
                  aria-invalid={!!errors.contactPerson || undefined}
                  onChange={clear("contactPerson")}
                  required
                />
                <FieldError>{errors.contactPerson}</FieldError>
              </Field>
            </div>
          </FieldGroup>
        </CardContent>

        <div className="px-(--card-spacing)">
          <Separator />
        </div>

        <CardHeader>
          <CardTitle>Skills Requirement</CardTitle>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field data-invalid={!!errors.skill || undefined}>
              <FieldLabel htmlFor="primary-skill" required>
                Primary skill
              </FieldLabel>
              <Select
                value={skill}
                onValueChange={(v) => {
                  setSkill(v)
                  clear("skill")()
                }}
              >
                <SelectTrigger
                  id="primary-skill"
                  data-field="skill"
                  className="w-full"
                  aria-invalid={!!errors.skill || undefined}
                >
                  <SelectValue placeholder="Select Primary Skill" />
                </SelectTrigger>
                <SelectContent position="popper">
                  <SelectGroup>
                    {skills.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              <FieldError>{errors.skill}</FieldError>
            </Field>

            {/* One label over both selects so they share a baseline. */}
            <Field>
              <FieldLabel htmlFor="secondary-skill-1">Secondary skill</FieldLabel>
              <div className="grid gap-4 md:grid-cols-2">
                <Select>
                  <SelectTrigger id="secondary-skill-1">
                    <SelectValue placeholder="Select Secondary Skill" />
                  </SelectTrigger>
                  <SelectContent position="popper">
                    <SelectGroup>
                      <SelectItem value="va">Virtual Assistant</SelectItem>
                      <SelectItem value="design">Graphic Design</SelectItem>
                      <SelectItem value="dev">Web Development</SelectItem>
                      <SelectItem value="writing">Content Writing</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger aria-label="Secondary skill 2">
                    <SelectValue placeholder="Select Secondary Skill" />
                  </SelectTrigger>
                  <SelectContent position="popper">
                    <SelectGroup>
                      <SelectItem value="va">Virtual Assistant</SelectItem>
                      <SelectItem value="design">Graphic Design</SelectItem>
                      <SelectItem value="dev">Web Development</SelectItem>
                      <SelectItem value="writing">Content Writing</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </Field>
          </FieldGroup>
        </CardContent>

        <div className="px-(--card-spacing)">
          <Separator />
        </div>

        {submitLabel ? (
          <CardFooter className="flex-col gap-3 pt-(--card-spacing)">
            <Button type="submit" value="free" className="w-full sm:w-auto sm:min-w-80">
              {submitLabel}
            </Button>
            {submitNote && (
              <p className="type-body-sm mt-2 text-center text-muted-foreground">{submitNote}</p>
            )}
          </CardFooter>
        ) : upgradedPlan ? (
          <CardFooter className="flex-col gap-3 pt-(--card-spacing)">
            <Button type="submit" value="post" className="w-full sm:w-auto sm:min-w-80">
              Post job
            </Button>
            <p className="type-body-sm mt-2 text-center text-muted-foreground">
              Your job goes live as soon as you post it — no approval wait.
            </p>
          </CardFooter>
        ) : (
          <CardFooter className="flex-col gap-3 pt-(--card-spacing)">
            <Button type="submit" value="free" className="w-full sm:w-auto sm:min-w-80">
              Submit job (for approval)
            </Button>
            <span className="type-caption text-muted-foreground">or</span>
            <Button
              type="submit"
              value="upgrade"
              variant={upgradeVariant}
              className="w-full sm:w-auto sm:min-w-80"
            >
              Submit and upgrade (for immediate posting)
            </Button>

            <p className="type-body-sm mt-2 text-center text-muted-foreground">
              Approvals typically take 2 working days. If you upgrade your
              account, your job post will be approved instantly!
            </p>
            <p className="type-caption text-center text-muted-foreground italic">
              Note: The job post will stay up for as long as you have an active
              account or until you delete the job posting in your account page.
            </p>
          </CardFooter>
        )}
      </Card>
    </form>
  )
}
