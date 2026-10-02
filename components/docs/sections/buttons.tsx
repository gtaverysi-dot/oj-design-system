import {
  ArrowRightIcon,
  PlusIcon,
  SearchIcon,
  SparklesIcon,
  Trash2Icon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Spinner } from "@/components/ui/spinner"
import { DocSection, Example, Rule } from "@/components/docs/doc-section"

const variants = [
  { v: "default", label: "Primary", hover: "bg-primary-hover", pressed: "bg-primary-active", focus: "ring-ring/20" },
  { v: "secondary", label: "Secondary", hover: "bg-secondary-hover", pressed: "bg-blue-200", focus: "ring-ring/20" },
  { v: "outline", label: "Outline", hover: "bg-secondary", pressed: "bg-secondary-hover", focus: "ring-ring/20" },
  { v: "ghost", label: "Ghost", hover: "bg-secondary", pressed: "bg-secondary-hover", focus: "ring-ring/20" },
  { v: "highlight", label: "Highlight", hover: "bg-highlight-hover", pressed: "bg-green-800", focus: "ring-highlight/30" },
  { v: "destructive", label: "Destructive", hover: "bg-destructive-hover", pressed: "bg-destructive-hover", focus: "ring-destructive/20" },
] as const

export function ButtonsSection() {
  return (
    <DocSection
      id="buttons"
      eyebrow="Components"
      title="Button"
      description="12px radius CTAs in Figtree SemiBold. Pick the size by context: 56px when the button stands alone in a page section, 48px when it lives inside a card, modal, or form."
    >
      <Example
        title="Sizes"
        description="lg and md are the CTA sizes. sm and xs are for secondary and dense UI."
        code={`<Button size="lg">Post a job</Button>   {/* 56px — standalone in a section */}
<Button>Apply now</Button>              {/* 48px — default, inside cards/modals */}
<Button size="sm">View profile</Button> {/* 40px */}
<Button size="xs">Edit</Button>         {/* 32px, 8px radius */}`}
        className="items-end"
      >
        {(["lg", "md", "sm", "xs"] as const).map((size) => (
          <div key={size} className="flex flex-col items-center gap-2">
            <Button size={size}>
              {size === "lg" ? "Post a job" : size === "md" ? "Apply now" : size === "sm" ? "View profile" : "Edit"}
            </Button>
            <span className="type-caption text-muted-foreground">
              {size} · {{ lg: 56, md: 48, sm: 40, xs: 32 }[size]}px
            </span>
          </div>
        ))}
      </Example>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="type-h5">Variants & states</h3>
          <p className="type-body-sm text-muted-foreground">
            Hover, pressed and focus are shown forced for reference — hover the
            first column to see them live.
          </p>
        </div>
        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full min-w-[820px] text-left">
            <thead className="bg-gray-50 type-label text-muted-foreground">
              <tr>
                {["Variant", "Default", "Hover", "Pressed", "Focus", "Disabled"].map((h) => (
                  <th key={h} className="px-4 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {variants.map(({ v, label, hover, pressed, focus }) => (
                <tr key={v} className="border-t">
                  <td className="px-4 py-4">
                    <div className="flex flex-col">
                      <span className="type-label">{label}</span>
                      <code className="type-caption text-primary">variant=&quot;{v}&quot;</code>
                    </div>
                  </td>
                  <td className="px-4 py-4"><Button variant={v}>Button</Button></td>
                  <td className="px-4 py-4"><Button variant={v} className={hover} tabIndex={-1}>Button</Button></td>
                  <td className="px-4 py-4"><Button variant={v} className={pressed} tabIndex={-1}>Button</Button></td>
                  <td className="px-4 py-4"><Button variant={v} className={`ring-2 ${focus}`} tabIndex={-1}>Button</Button></td>
                  <td className="px-4 py-4"><Button variant={v} disabled>Button</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Example
          title="With icons"
          code={`<Button>
  <PlusIcon data-icon="inline-start" />
  Post a job
</Button>
<Button variant="secondary">
  Browse talent
  <ArrowRightIcon data-icon="inline-end" />
</Button>
<Button variant="outline" size="icon" aria-label="Search">
  <SearchIcon />
</Button>`}
        >
          <Button>
            <PlusIcon data-icon="inline-start" />
            Post a job
          </Button>
          <Button variant="secondary">
            Browse talent
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
          <Button variant="outline" size="icon" aria-label="Search">
            <SearchIcon />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Delete">
            <Trash2Icon />
          </Button>
        </Example>

        <Example
          title="Loading"
          description="No isLoading prop — compose a Spinner and disable the button."
          code={`<Button disabled>
  <Spinner data-icon="inline-start" />
  Submitting…
</Button>`}
        >
          <Button disabled>
            <Spinner data-icon="inline-start" />
            Submitting…
          </Button>
          <Button variant="highlight">
            <SparklesIcon data-icon="inline-start" />
            Upgrade to Pro
          </Button>
        </Example>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Example
          title="In a section — 56px"
          className="flex-col items-start gap-4 bg-secondary"
        >
          <h3 className="type-h2">Ready to hire?</h3>
          <p className="type-body-lg text-muted-foreground">
            Post your first job in under 5 minutes.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg">Post a job</Button>
            <Button size="lg" variant="outline">See pricing</Button>
          </div>
        </Example>
        <Example
          title="On a dark surface — inverse"
          description="White with blue text when the background is brand blue (banners, promo sections). Never a green or blue button on blue."
          className="flex-col items-start gap-4 bg-primary"
          code={`<Button variant="inverse">Upgrade my account</Button>`}
        >
          <h3 className="type-h4 text-white">Unlock messaging</h3>
          <div data-surface="tinted" className="flex flex-wrap gap-3">
            <Button variant="inverse">Upgrade my account</Button>
            <Button variant="inverse" disabled>Upgrade my account</Button>
          </div>
        </Example>
        <Example title="In a card — 48px" className="bg-gray-50">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Senior Graphic Designer</CardTitle>
              <CardDescription>Full-time · $800–$1,200 / month</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button>Apply now</Button>
              <Button variant="secondary">Save</Button>
            </CardFooter>
          </Card>
        </Example>
      </div>

      <ul className="grid gap-3 md:grid-cols-2">
        <Rule kind="do">One primary (blue) button per view. Pair it with secondary or outline.</Rule>
        <Rule kind="dont">Use size=&quot;lg&quot; inside cards or modals — use the default md (48px).</Rule>
        <Rule kind="do">Use <code>destructive</code> only for the confirming action of a delete/irreversible flow.</Rule>
        <Rule kind="dont">Override colors with className — add a variant instead.</Rule>
      </ul>
    </DocSection>
  )
}
