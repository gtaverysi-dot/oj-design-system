import { CodeBlock } from "@/components/docs/code-block"
import { DocSection } from "@/components/docs/doc-section"

const SITE_URL = (
  process.env.NEXT_PUBLIC_REGISTRY_URL ?? "https://oj-design-system.vercel.app"
).replace(/\/$/, "")

function Step({
  n,
  title,
  children,
}: {
  n: number
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-xl border p-5">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-primary type-label text-primary-foreground">
          {n}
        </span>
        <h3 className="type-h5">{title}</h3>
      </div>
      {children}
    </div>
  )
}

function Code({ code }: { code: string }) {
  return (
    <div className="overflow-hidden rounded-lg border [&>div]:border-t-0">
      <CodeBlock code={code} />
    </div>
  )
}

export function ForAiSection() {
  return (
    <DocSection
      id="for-ai"
      eyebrow="Adoption"
      title="Use it in a project (and with AI)"
      description={`Install the theme and components into any Next.js/React + Tailwind v4 app straight from ${SITE_URL.replace("https://", "")}. No account or repo access needed. AI agents get the same rules through the skill file.`}
    >
      <div className="grid gap-4 lg:grid-cols-3">
        <Step n={1} title="Point shadcn at the registry">
          <p className="type-body-sm text-muted-foreground">
            Add the <code>@ojph</code> namespace to the app’s{" "}
            <code>components.json</code>. Once per app.
          </p>
          <Code
            code={`"registries": {
  "@ojph": "${SITE_URL}/r/{name}.json"
}`}
          />
        </Step>
        <Step n={2} title="Install the components">
          <p className="type-body-sm text-muted-foreground">
            <code>@ojph/all</code> adds the theme, Figtree and every
            component. Or add one at a time, like <code>@ojph/button</code>.
          </p>
          <Code
            code={`npx shadcn@latest add @ojph/all
npx shadcn@latest add @ojph/button`}
          />
        </Step>
        <Step n={3} title="Give your AI the rules">
          <p className="type-body-sm text-muted-foreground">
            Download the skill so Claude Code, or any agent that reads skills,
            builds on-brand UI.
          </p>
          <Code
            code={`curl --create-dirs \\
  -o .claude/skills/ojph-design-system/SKILL.md \\
  ${SITE_URL}/skill/ojph-design-system/SKILL.md`}
          />
        </Step>
      </div>

      <div className="mt-4 flex flex-col gap-3 rounded-xl bg-secondary p-5">
        <h3 className="type-h5">After installing</h3>
        <ul className="flex list-disc flex-col gap-2 pl-5 type-body-sm text-foreground">
          <li>
            Add <code>{"<Toaster />"}</code> and{" "}
            <code>{"<TooltipProvider>"}</code> once in the root layout.
          </li>
          <li className="flex flex-col gap-2">
            <span>
              The registry can’t ship images. Download the logo into{" "}
              <code>public/assets/brand/</code>:
            </span>
            <div className="bg-background">
              <Code
                code={`curl --create-dirs -o public/assets/brand/onlinejobs-logo.svg \\
  ${SITE_URL}/assets/brand/onlinejobs-logo.svg`}
              />
            </div>
          </li>
          <li>
            Illustrations aren’t included either: each app downloads its own
            from undraw.co in #003399 (see Illustration below).
          </li>
          <li>
            To update, run the same <code>add</code> command again. It
            overwrites your local copy of each component, so review the diff
            before committing.
          </li>
        </ul>
      </div>
    </DocSection>
  )
}
