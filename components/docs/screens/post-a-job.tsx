import { CircleHelpIcon, InfoIcon, MailIcon } from "lucide-react"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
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

export function PostAJobScreen() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <h2 className="type-h2 text-center">Post a Job</h2>

      <Alert variant="warning">
        <InfoIcon />
        <AlertDescription>
          With a free account you will be able to see applications to your
          job. You can gauge very well if you&rsquo;ll be able to find
          someone suitable. It&rsquo;s sort-of like a free trial. You will{" "}
          <strong className="font-semibold">NOT</strong> be able to see
          contact information in those job applications.{" "}
          <a href="#" className="font-semibold">
            Upgrade
          </a>{" "}
          to see contact information.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle>Job Information</CardTitle>
          <Button variant="outline" size="xs">
            <CircleHelpIcon data-icon="inline-start" />
            Need help hiring?
          </Button>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="grid gap-4 md:grid-cols-2">
              <Field>
                <FieldLabel
                  htmlFor="job-title"
                  required
                  info="Keep it specific — “Social Media Manager” gets better applicants than “Marketing Person”."
                >
                  Job title
                </FieldLabel>
                <Input id="job-title" placeholder="Who do you need?" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="employment-type" required>
                  Type of employment
                </FieldLabel>
                <Select defaultValue="any">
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

            <Field>
              <FieldLabel
                htmlFor="job-description"
                required
                info="Cover daily tasks, tools you use, and working hours. Longer, clearer descriptions get better applicants."
              >
                Job description
              </FieldLabel>
              <Textarea
                id="job-description"
                placeholder="Describe the job to be done"
                className="min-h-36"
                required
              />
            </Field>

            <div className="grid gap-4 md:grid-cols-2">
              <Field>
                <FieldLabel
                  htmlFor="wage"
                  required
                  info="Include the currency and pay period, e.g. Php 20,000/mo or $400/mo."
                >
                  Wage / Salary
                </FieldLabel>
                <Input
                  id="wage"
                  placeholder="Indicate currency (e.g. Php 20,000/mo, $400/mo)"
                  required
                />
              </Field>
              <Field>
                <FieldLabel
                  htmlFor="id-proof"
                  info="ID Proof Score reflects how verified a worker's identity is. Higher scores mean more verification steps passed."
                >
                  Required ID proof greater than
                </FieldLabel>
                <Select>
                  <SelectTrigger id="id-proof">
                    <SelectValue placeholder="Select ID Proof Score" />
                  </SelectTrigger>
                  <SelectContent position="popper">
                    <SelectGroup>
                      <SelectItem value="0">No minimum</SelectItem>
                      <SelectItem value="1">1+</SelectItem>
                      <SelectItem value="2">2+</SelectItem>
                      <SelectItem value="3">3+</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="email" required>
                  Email
                </FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <MailIcon />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="email"
                    type="email"
                    placeholder="name@mail.com"
                    required
                  />
                </InputGroup>
              </Field>
              <Field>
                <FieldLabel htmlFor="contact-person" required>
                  Contact person
                </FieldLabel>
                <Input id="contact-person" placeholder="John Doe" required />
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
            <Field>
              <FieldLabel htmlFor="primary-skill" required>
                Primary skill
              </FieldLabel>
              <Select>
                <SelectTrigger id="primary-skill" className="w-full">
                  <SelectValue placeholder="Select Primary Skill" />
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

        <CardFooter className="flex-col gap-3 pt-(--card-spacing)">
          <Button type="submit" className="w-full sm:w-auto sm:min-w-80">
            Submit job (for approval)
          </Button>
          <span className="type-caption text-muted-foreground">or</span>
          <Button
            type="submit"
            variant="outline"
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
      </Card>
    </div>
  )
}
