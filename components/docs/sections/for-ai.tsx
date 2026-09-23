import { CodeBlock } from "@/components/docs/code-block"
import { DocSection } from "@/components/docs/doc-section"

const REGISTRY_URL =
  process.env.NEXT_PUBLIC_REGISTRY_URL ?? "https://YOUR-DEPLOYMENT.vercel.app"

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
    <div className="flex flex-col gap-3 rounded-xl border p-5">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-7 items-center justify-center rounded-full bg-primary type-label text-primary-foreground">
          {n}
        </span>
        <h3 className="type-h5">{title}</h3>
      </div>
      {children}
    </div>
  )
}

export function ForAiSection() {
  return (
    <DocSection
      id="for-ai"
      eyebrow="Adoption"
      title="Use it in a project (and with AI)"
      description="This repo is also a shadcn registry. Any Next.js/React + Tailwind v4 project can install the theme and components with one command, and AI agents get the same rules through the bundled skill."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        <Step n={1} title="Point shadcn at the registry">
          <p className="type-body-sm text-muted-foreground">
            Add the <code>@ojph</code> namespace to the app’s{" "}
            <code>components.json</code>.
          </p>
          <div className="overflow-hidden rounded-lg border [&>div]:border-t-0">
            <CodeBlock
              code={`"registries": {
  "@ojph": "${REGISTRY_URL}/r/{name}.json"
}`}
            />
          </div>
        </Step>
        <Step n={2} title="Install everything">
          <p className="type-body-sm text-muted-foreground">
            Theme tokens, fonts, and every OJPH component. Or add one at a
            time: <code>@ojph/button</code>.
          </p>
          <div className="overflow-hidden rounded-lg border [&>div]:border-t-0">
            <CodeBlock code={`npx shadcn@latest add @ojph/all`} />
          </div>
        </Step>
        <Step n={3} title="Give your AI the rules">
          <p className="type-body-sm text-muted-foreground">
            Copy the skill into the project so Claude Code (or any agent that
            reads skills) builds on-brand UI automatically.
          </p>
          <div className="overflow-hidden rounded-lg border [&>div]:border-t-0">
            <CodeBlock
              code={`cp -r skills/ojph-design-system \\
  <your-app>/.claude/skills/`}
            />
          </div>
        </Step>
      </div>
    </DocSection>
  )
}
