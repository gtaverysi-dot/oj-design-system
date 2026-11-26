import {
  BadgeCheckIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  MapPinIcon,
  TriangleAlertIcon,
} from "lucide-react"

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { CodeToggle } from "@/components/docs/code-block"
import { DocSection, Example, Rule } from "@/components/docs/doc-section"
import {
  ConfirmDeleteDemo,
  ConfirmSmallDemo,
  FormDialogDemo,
  ToastDemo,
} from "@/components/docs/demos"

export function SelectionSection() {
  return (
    <DocSection
      id="selection"
      eyebrow="Components"
      title="Checkbox, radio & switch"
      description="20px controls filled with brand blue when selected. Group related options with FieldSet + FieldLegend."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Example className="items-start">
          <FieldSet>
            <FieldLegend variant="label">Skills</FieldLegend>
            <Field orientation="horizontal">
              <Checkbox id="c-1" defaultChecked />
              <FieldLabel htmlFor="c-1">Graphic design</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <Checkbox id="c-2" />
              <FieldLabel htmlFor="c-2">Video editing</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <Checkbox id="c-5" checked="indeterminate" />
              <FieldLabel htmlFor="c-5">Some selected (indeterminate)</FieldLabel>
            </Field>
            <Field orientation="horizontal" data-disabled>
              <Checkbox id="c-3" disabled />
              <FieldLabel htmlFor="c-3">Unavailable</FieldLabel>
            </Field>
            <Field orientation="horizontal" data-disabled>
              <Checkbox id="c-4" disabled defaultChecked />
              <FieldLabel htmlFor="c-4">Locked on</FieldLabel>
            </Field>
          </FieldSet>
        </Example>
        <Example className="items-start">
          <FieldSet>
            <FieldLegend variant="label">Availability</FieldLegend>
            <RadioGroup defaultValue="full">
              <Field orientation="horizontal">
                <RadioGroupItem value="full" id="r-1" />
                <FieldLabel htmlFor="r-1">Full-time</FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <RadioGroupItem value="part" id="r-2" />
                <FieldLabel htmlFor="r-2">Part-time</FieldLabel>
              </Field>
              <Field orientation="horizontal" data-disabled>
                <RadioGroupItem value="gig" id="r-3" disabled />
                <FieldLabel htmlFor="r-3">Gig (coming soon)</FieldLabel>
              </Field>
            </RadioGroup>
          </FieldSet>
        </Example>
        <Example className="items-start">
          <FieldSet className="w-full">
            <FieldLegend variant="label">Notifications</FieldLegend>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="sw-1">New applicants</FieldLabel>
                <FieldDescription>Email me when someone applies.</FieldDescription>
              </FieldContent>
              <Switch id="sw-1" defaultChecked />
            </Field>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="sw-2">Weekly digest</FieldLabel>
              </FieldContent>
              <Switch id="sw-2" />
            </Field>
          </FieldSet>
        </Example>
      </div>
    </DocSection>
  )
}

export function CardsSection() {
  return (
    <DocSection
      id="cards"
      eyebrow="Components"
      title="Card"
      description="12px radius, #EEEEEE border, 24px padding. Use the secondary variant (#F2F6FD) for tinted sections. Always compose Header / Title / Description / Content / Footer."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Avatar className="size-12">
                <AvatarFallback className="bg-secondary type-label text-primary">MS</AvatarFallback>
              </Avatar>
              <div className="flex min-w-0 flex-col">
                <CardTitle className="flex items-center gap-1.5">
                  Maria Santos
                  <BadgeCheckIcon className="size-5 text-primary" aria-label="ID verified" />
                </CardTitle>
                <CardDescription className="flex items-center gap-1">
                  <MapPinIcon className="size-3.5" /> Cebu City
                </CardDescription>
              </div>
            </div>
            <CardAction>
              <Badge variant="highlight">Top rated</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <p className="type-body-sm text-muted-foreground">
              Graphic designer with 6 years of experience in brand identity,
              social media, and Canva/Figma workflows.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Figma</Badge>
              <Badge variant="secondary">Branding</Badge>
              <Badge variant="secondary">Canva</Badge>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="flex-1">Hire Maria</Button>
            <Button variant="secondary" className="flex-1">Message</Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Card title</CardTitle>
            <CardDescription>Optional one-line description.</CardDescription>
            <CardAction>
              <Badge variant="neutral">Action slot</Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="type-body-sm text-muted-foreground">
              Anatomy: CardHeader (title, description, action), CardContent,
              CardFooter. Buttons in the footer use the default 48px size.
            </p>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="flex-1">Secondary</Button>
            <Button className="flex-1">Primary</Button>
          </CardFooter>
        </Card>

        <Card variant="secondary">
          <CardHeader>
            <CardTitle>Upgrade to Pro</CardTitle>
            <CardDescription>Contact unlimited workers and view full profiles.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 type-body-sm">
            {["Unlimited messages", "ID-verified workers", "Background data checks"].map((f) => (
              <span key={f} className="flex items-center gap-2">
                <CircleCheckIcon className="size-4 text-success" /> {f}
              </span>
            ))}
          </CardContent>
          <CardFooter className="mt-auto">
            <Button variant="highlight" className="w-full">Upgrade now</Button>
          </CardFooter>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card size="sm">
          <CardHeader>
            <CardTitle>Small card</CardTitle>
            <CardDescription>size=&quot;sm&quot; · 16px padding, H6 title. For dense grids and sidebars.</CardDescription>
          </CardHeader>
        </Card>
        <Card size="sm">
          <CardContent className="flex flex-col gap-3">
            <Skeleton className="h-5 w-2/5" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-3/5" />
          </CardContent>
        </Card>
      </div>
    </DocSection>
  )
}

export function ModalsSection() {
  return (
    <DocSection
      id="modals"
      eyebrow="Components"
      title="Modals"
      description="Black 50% overlay, 12px radius, 24px padding. Buttons inside modals use the default 48px size. Every modal needs a title."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Example title="Confirmation — destructive" description="AlertDialog: can’t be dismissed by clicking the overlay.">
          <ConfirmDeleteDemo />
        </Example>
        <Example title="Confirmation — small" description='AlertDialog size="sm": stacked, centered, two equal buttons.'>
          <ConfirmSmallDemo />
        </Example>
        <Example title="Form dialog" description="Dialog: closable via ×, Esc, or overlay click.">
          <FormDialogDemo />
        </Example>
      </div>
      <div className="overflow-hidden rounded-xl border [&>div:first-child]:border-t-0">
        <CodeToggle
          code={`<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="outline">Delete job post</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogMedia className="bg-destructive-subtle text-destructive">
        <Trash2Icon />
      </AlertDialogMedia>
      <AlertDialogTitle>Delete this job post?</AlertDialogTitle>
      <AlertDialogDescription>This can’t be undone.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`}
        />
      </div>
      <ul className="grid gap-3 md:grid-cols-2">
        <Rule kind="do">Use AlertDialog for confirmations; Dialog for forms and content.</Rule>
        <Rule kind="do">Name the action on the button (“Delete”, “Log out”) — not “OK” / “Yes”.</Rule>
      </ul>
    </DocSection>
  )
}

export function FeedbackSection() {
  return (
    <DocSection
      id="feedback"
      eyebrow="Components"
      title="Feedback & status"
      description="Alerts for persistent inline messages, toasts for transient confirmations, badges for status labels."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Alert variant="info">
          <InfoIcon />
          <AlertTitle>Complete your profile</AlertTitle>
          <AlertDescription>Profiles with a photo get 3× more views.</AlertDescription>
        </Alert>
        <Alert variant="success">
          <CircleCheckIcon />
          <AlertTitle>ID verified</AlertTitle>
          <AlertDescription>Your verification badge is now visible.</AlertDescription>
        </Alert>
        <Alert variant="warning">
          <TriangleAlertIcon />
          <AlertTitle>Subscription expires in 3 days</AlertTitle>
          <AlertDescription>Renew to keep messaging workers.</AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <CircleAlertIcon />
          <AlertTitle>Payment failed</AlertTitle>
          <AlertDescription>Update your card to restore access.</AlertDescription>
        </Alert>
        <Alert variant="warning" className="md:col-span-2">
          <TriangleAlertIcon />
          <AlertTitle>You&rsquo;ve reached the 3 job post limit</AlertTitle>
          <AlertDescription>Upgrade your account to post more jobs.</AlertDescription>
          <AlertAction>
            <Button size="xs">
              View plans
            </Button>
          </AlertAction>
        </Alert>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Example title="Badges">
          <Badge>New</Badge>
          <Badge variant="secondary">Figma</Badge>
          <Badge variant="highlight">Featured</Badge>
          <Badge variant="success">Hired</Badge>
          <Badge variant="warning">Pending</Badge>
          <Badge variant="destructive">Rejected</Badge>
          <Badge variant="info">Interview</Badge>
          <Badge variant="outline">Draft</Badge>
          <Badge variant="neutral">Archived</Badge>
          <Badge variant="count">3</Badge>
        </Example>
        <Example title="Toasts" description="Bottom-right, auto-dismiss. Use for confirmations of an action the user just took. An action (e.g. Undo) is a small ghost button in the toast’s tone.">
          <ToastDemo />
        </Example>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Example title="Tabs" description="Pill on a tinted track by default. On a blue-50 surface use the outline variant, which keeps the track visible.">
          <Tabs defaultValue="all" className="w-full">
            <TabsList>
              <TabsTrigger value="all">All jobs</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="archived">Archived</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="pt-2 type-body-sm text-muted-foreground">12 job posts</TabsContent>
            <TabsContent value="active" className="pt-2 type-body-sm text-muted-foreground">4 active</TabsContent>
            <TabsContent value="archived" className="pt-2 type-body-sm text-muted-foreground">8 archived</TabsContent>
          </Tabs>
          <div className="w-full rounded-xl bg-secondary p-4">
            <Tabs defaultValue="all">
              <TabsList variant="outline">
                <TabsTrigger value="all">
                  All <span className="font-normal text-muted-foreground">25</span>
                </TabsTrigger>
                <TabsTrigger value="new">
                  New <span className="font-normal text-muted-foreground">3</span>
                </TabsTrigger>
                <TabsTrigger value="pinned">
                  Pinned <span className="font-normal text-muted-foreground">4</span>
                </TabsTrigger>
                <TabsTrigger value="rejected">
                  Not a fit <span className="font-normal text-muted-foreground">2</span>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList variant="line">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="applicants">Applicants</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
          </Tabs>
        </Example>
        <Example title="Tooltip">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="sm">Hover me</Button>
            </TooltipTrigger>
            <TooltipContent>Only visible to Pro employers</TooltipContent>
          </Tooltip>
        </Example>
      </div>
    </DocSection>
  )
}
