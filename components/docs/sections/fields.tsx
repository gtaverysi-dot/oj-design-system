import { AtSignIcon, MailIcon, SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldInfo,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { DocSection, Example, Rule } from "@/components/docs/doc-section"
import { PasswordField } from "@/components/docs/demos"

function StateCell({
  state,
  spec,
  children,
}: {
  state: string
  spec: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border p-5">
      <div className="flex flex-col">
        <span className="type-label">{state}</span>
        <span className="type-caption text-muted-foreground">{spec}</span>
      </div>
      {children}
    </div>
  )
}

export function FieldsSection() {
  return (
    <DocSection
      id="text-fields"
      eyebrow="Components"
      title="Text fields"
      description="48px tall, #F7F7F7 fill, 1px black-at-5% border, 12px radius. Compose with Field for label, helper text, and errors."
    >
      <div className="flex flex-col gap-3">
        <h3 className="type-h5">States</h3>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <StateCell state="Default" spec="bg #F7F7F7 · border black/5%">
            <Field>
              <FieldLabel htmlFor="s-default">Email address</FieldLabel>
              <Input id="s-default" placeholder="you@company.com" />
            </Field>
          </StateCell>

          <StateCell state="Hover" spec="border black/16%">
            <Field>
              <FieldLabel htmlFor="s-hover">Email address</FieldLabel>
              <Input
                id="s-hover"
                placeholder="you@company.com"
                className="border-field-border-hover"
                tabIndex={-1}
              />
            </Field>
          </StateCell>

          <StateCell state="Focused (clicked)" spec="bg white · border #003399 · 2px blue/10% ring">
            <Field>
              <FieldLabel htmlFor="s-focus">Email address</FieldLabel>
              <Input
                id="s-focus"
                defaultValue="maria@"
                className="border-primary bg-background ring-2 ring-ring/10"
                tabIndex={-1}
              />
            </Field>
          </StateCell>

          <StateCell state="Filled" spec="value in #1A1A1A">
            <Field>
              <FieldLabel htmlFor="s-filled">Email address</FieldLabel>
              <Input id="s-filled" defaultValue="maria@onlinejobs.ph" />
            </Field>
          </StateCell>

          <StateCell state="Required" spec="red asterisk · required on the input">
            <Field>
              <FieldLabel htmlFor="s-required" required>
                Job title
              </FieldLabel>
              <Input id="s-required" placeholder="e.g. Virtual Assistant" required />
            </Field>
          </StateCell>

          <StateCell state="Optional" spec="muted “(Optional)” suffix">
            <Field>
              <FieldLabel htmlFor="s-optional" optional>
                Company website
              </FieldLabel>
              <Input id="s-optional" placeholder="https://" />
            </Field>
          </StateCell>

          <StateCell state="Error" spec="border #D92D20 · message with icon">
            <Field data-invalid>
              <FieldLabel htmlFor="s-error" required>
                Email address
              </FieldLabel>
              <Input id="s-error" defaultValue="maria@onlinejobs" aria-invalid required />
              <FieldError>Enter a valid email address.</FieldError>
            </Field>
          </StateCell>

          <StateCell state="Disabled" spec="bg #EEEEEE · no border · muted text">
            <Field data-disabled>
              <FieldLabel htmlFor="s-disabled">Email address</FieldLabel>
              <Input id="s-disabled" defaultValue="maria@onlinejobs.ph" disabled />
              <FieldDescription>Contact support to change your email.</FieldDescription>
            </Field>
          </StateCell>

          <StateCell state="Read-only" spec="white · #EEEEEE border · selectable">
            <Field>
              <FieldLabel htmlFor="s-readonly">Account ID</FieldLabel>
              <Input id="s-readonly" defaultValue="OJ-2048-7731" readOnly />
            </Field>
          </StateCell>

          <StateCell state="Helper icon (label)" spec="(i) tooltip beside the label">
            <Field>
              <FieldLabel
                htmlFor="s-info"
                required
                info="Shown to applicants on your job post. Use the currency you’ll pay in."
              >
                Monthly salary
              </FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <InputGroupText>$</InputGroupText>
                </InputGroupAddon>
                <InputGroupInput id="s-info" placeholder="800" inputMode="numeric" required />
                <InputGroupAddon align="inline-end">
                  <InputGroupText>USD</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
            </Field>
          </StateCell>

          <StateCell state="Helper icon (in field)" spec="(i) tooltip as a trailing addon">
            <Field>
              <FieldLabel htmlFor="s-info-in">Skype / WhatsApp</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <AtSignIcon />
                </InputGroupAddon>
                <InputGroupInput id="s-info-in" placeholder="username" />
                <InputGroupAddon align="inline-end">
                  <FieldInfo>Only visible to employers you’ve messaged.</FieldInfo>
                </InputGroupAddon>
              </InputGroup>
            </Field>
          </StateCell>

          <StateCell state="Helper text" spec="Figtree 14/20 · #6B6B6B">
            <Field>
              <FieldLabel htmlFor="s-help">Username</FieldLabel>
              <Input id="s-help" placeholder="mariasantos" />
              <FieldDescription>Letters and numbers only, 4–20 characters.</FieldDescription>
            </Field>
          </StateCell>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Example
          title="Icons & actions"
          className="flex-col flex-nowrap items-stretch"
          code={`<InputGroup>
  <InputGroupAddon>
    <SearchIcon />
  </InputGroupAddon>
  <InputGroupInput placeholder="Search jobs, skills, or companies" />
</InputGroup>`}
        >
          <InputGroup>
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput aria-label="Search" placeholder="Search jobs, skills, or companies" />
          </InputGroup>
          <PasswordField />
        </Example>

        <Example
          title="Select & textarea"
          className="flex-col flex-nowrap items-stretch"
          code={`<Select>
  <SelectTrigger id="type">
    <SelectValue placeholder="Select employment type" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectItem value="full">Full-time</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>`}
        >
          <Field>
            <FieldLabel htmlFor="demo-type" required>
              Employment type
            </FieldLabel>
            <Select>
              <SelectTrigger id="demo-type">
                <SelectValue placeholder="Select employment type" />
              </SelectTrigger>
              <SelectContent position="popper">
                <SelectGroup>
                  <SelectItem value="full">Full-time</SelectItem>
                  <SelectItem value="part">Part-time</SelectItem>
                  <SelectItem value="gig">Gig / project</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel htmlFor="demo-desc">Job description</FieldLabel>
            <Textarea id="demo-desc" placeholder="Describe the role, daily tasks, and the tools you use…" />
            <FieldDescription>Minimum 100 characters.</FieldDescription>
          </Field>
        </Example>
      </div>

      <Example
        title="Density — default 48px vs compact 40px"
        description='Wrap filter sidebars, toolbars, and dense forms in data-density="compact" — every Input, Select, Textarea and InputGroup inside becomes 40px. Pair with size="sm" buttons.'
        className="grid items-start gap-6 md:grid-cols-2"
        code={`<FieldGroup data-density="compact">
  <Field>
    <FieldLabel htmlFor="type">Employment type</FieldLabel>
    <Select>…</Select>
  </Field>
  <Button size="sm">Refine search results</Button>
</FieldGroup>`}
      >
        <FieldGroup>
          <span className="type-caption font-semibold tracking-wider text-muted-foreground uppercase">
            Default · 48px
          </span>
          <Field>
            <FieldLabel htmlFor="d-default-input">Job title</FieldLabel>
            <Input id="d-default-input" placeholder="Who do you need?" />
          </Field>
          <Field>
            <FieldLabel htmlFor="d-default-select">Employment type</FieldLabel>
            <Select defaultValue="any">
              <SelectTrigger id="d-default-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper">
                <SelectGroup>
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="full">Full-time</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <Button className="w-fit">Search</Button>
        </FieldGroup>
        <FieldGroup data-density="compact">
          <span className="type-caption font-semibold tracking-wider text-muted-foreground uppercase">
            Compact · 40px
          </span>
          <Field>
            <FieldLabel htmlFor="d-compact-input">Job title</FieldLabel>
            <Input id="d-compact-input" placeholder="Who do you need?" />
          </Field>
          <Field>
            <FieldLabel htmlFor="d-compact-select">Employment type</FieldLabel>
            <Select defaultValue="any">
              <SelectTrigger id="d-compact-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper">
                <SelectGroup>
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="full">Full-time</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <Button size="sm" className="w-fit">
            Search
          </Button>
        </FieldGroup>
      </Example>

      <Example
        title="In a form"
        description="Forms use FieldGroup + Field — never raw divs with space-y."
        className="bg-gray-50"
        code={`<Card>
  <CardHeader>
    <CardTitle>Contact details</CardTitle>
  </CardHeader>
  <CardContent>
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="name" required>Full name</FieldLabel>
        <Input id="name" required />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="email" required>Email</FieldLabel>
        <Input id="email" aria-invalid required />
        <FieldError>Enter a valid email address.</FieldError>
      </Field>
    </FieldGroup>
  </CardContent>
  <CardFooter>
    <Button>Save changes</Button>
  </CardFooter>
</Card>`}
      >
        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle>Contact details</CardTitle>
            <CardDescription>Employers see this after you apply.</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="f-name" required>
                  Full name
                </FieldLabel>
                <Input id="f-name" defaultValue="Maria Santos" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="f-email" required>
                  Email
                </FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <MailIcon />
                  </InputGroupAddon>
                  <InputGroupInput id="f-email" type="email" placeholder="you@company.com" required />
                </InputGroup>
              </Field>
            </FieldGroup>
          </CardContent>
          <CardFooter>
            <Button>Save changes</Button>
            <Button variant="ghost">Cancel</Button>
          </CardFooter>
        </Card>
      </Example>

      <ul className="grid gap-3 md:grid-cols-2">
        <Rule kind="do">Set <code>aria-invalid</code> on the control and <code>data-invalid</code> on the Field for errors.</Rule>
        <Rule kind="do">Mark required fields with <code>FieldLabel required</code> <em>and</em> <code>required</code> on the input.</Rule>
        <Rule kind="dont">Put icons or buttons inside a raw Input — use InputGroup + InputGroupAddon.</Rule>
        <Rule kind="dont">Use placeholder text as the label.</Rule>
      </ul>
    </DocSection>
  )
}
