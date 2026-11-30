import { cn } from "@/lib/utils"

/**
 * Top-level switch between the published docs and the review tab.
 * The review tab (/new) is local-only: production builds don't show it.
 */
export function DocsTabs({ active }: { active: "docs" | "new" }) {
  if (process.env.NODE_ENV === "production") return null
  const tab = (on: boolean) =>
    cn(
      "inline-flex h-9 items-center gap-2 rounded-lg px-3 type-label whitespace-nowrap transition-colors duration-(--duration-fast)",
      on ? "bg-secondary text-secondary-foreground" : "text-muted-foreground hover:text-foreground"
    )
  return (
    <nav aria-label="Sections" className="flex items-center gap-1">
      <a href="/" aria-current={active === "docs" ? "page" : undefined} className={tab(active === "docs")}>
        Design system
      </a>
      <a href="/new" aria-current={active === "new" ? "page" : undefined} className={tab(active === "new")}>
        New stuff
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-highlight px-1.5 type-caption font-semibold text-highlight-foreground">
          2
        </span>
      </a>
    </nav>
  )
}
