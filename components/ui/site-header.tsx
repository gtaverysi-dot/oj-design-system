"use client"

import * as React from "react"
import {
  BanknoteIcon,
  BookmarkIcon,
  ChevronDownIcon,
  CircleHelpIcon,
  FileTextIcon,
  HeartIcon,
  HomeIcon,
  LogOutIcon,
  MessageSquareTextIcon,
  MenuIcon,
  NewspaperIcon,
  PinIcon,
  PlusIcon,
  ReceiptIcon,
  RefreshCwIcon,
  SearchIcon,
  SettingsIcon,
  TimerIcon,
  UserCheckIcon,
  UserIcon,
} from "lucide-react"
import { cn } from "cn"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

/**
 * SiteHeader — the OnlineJobs.ph top bar in its three states.
 *
 *   audience="public"     logged out: nav + Post a job / Find jobs + Log in / Sign up
 *   audience="employer"   logo, talent search, Pricing + Messages (with count), Post a job, Account
 *     plan="pro"          (default) nav includes Pricing
 *     plan="premium"      same, minus Pricing — they’re already on the top plan
 *                         (Timeproof lives in the Account menu, not the bar)
 *   audience="jobseeker"  job search, How it works + Messages (with count), Job board, Payments, Account
 *
 * Jobseeker Account menu: name + role, then Dashboard · My Profile · My applications ·
 * Saved jobs · Account Settings · Support, then Log out.
 * Responds to its own width (container queries): nav links from 64rem; the
 * search appears with them (64rem for both jobseeker and employer); below
 * that everything moves into a menu sheet.
 * Below 64rem, `messagesCount > 0` puts a red dot on the menu trigger (and
 * names the count in its label), since Messages is hidden in the sheet.
 * `href` overrides every link (useful for demos); omit it for real routes.
 * `logoSrc` points at the official logo (every header). The registry
 * can't ship images — copy `public/assets/brand/onlinejobs-logo.svg` into your app.
 */
type Audience = "public" | "employer" | "jobseeker"

type MenuLink = { label: string; href: string; icon: React.ComponentType }

type NavLink = {
  label: string
  href: string
  children?: { label: string; href: string; description: string }[]
}

// Current page = primary text + a 2px underline the width of the label, no fill, so the selected link
// never reads as a button next to the header actions.
const activeLink =
  "data-active:rounded-none data-active:bg-transparent data-active:hover:bg-transparent data-active:[&_[data-slot=nav-label]]:shadow-[inset_0_-2px_0_0_var(--color-primary)]"

const howItWorks: NavLink = {
  label: "How it works",
  href: "/how-it-works",
  children: [
    { label: "For employers", href: "/how-it-works/employers", description: "Post a job, review applicants, hire directly." },
    { label: "For jobseekers", href: "/how-it-works/jobseekers", description: "Build a profile and apply to remote jobs." },
    { label: "Learn to Outsource", href: "/learn-to-outsource", description: "Guides to hiring and working with remote staff." },
  ],
}

const config: Record<
  Audience,
  // searchAt: container width at which the search field appears (full class
  // string so Tailwind can see it). Fewer links = room for search sooner.
  // account: groups of menu links, separated in the Account dropdown.
  { links: NavLink[]; search?: string; searchAt?: string; account?: MenuLink[][] }
> = {
  public: {
    links: [howItWorks, { label: "Pricing", href: "/pricing" }, { label: "Real results", href: "/real-results" }],
  },
  employer: {
    search: "Search for talent",
    searchAt: "@5xl/topnav:block",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Messages", href: "/messages" },
    ],
    account: [
      [{ label: "Need help hiring?", href: "/help/hiring", icon: CircleHelpIcon }],
      [
        { label: "Job posts", href: "/job-posts", icon: NewspaperIcon },
        { label: "Pinned workers", href: "/pinned", icon: PinIcon },
        { label: "My hired workers", href: "/hired", icon: UserCheckIcon },
        { label: "Timeproof", href: "/timeproof", icon: TimerIcon },
        { label: "Easypay", href: "/easypay", icon: BanknoteIcon },
      ],
      [
        { label: "Billing", href: "/billing", icon: ReceiptIcon },
        { label: "Update plan / features", href: "/plans", icon: RefreshCwIcon },
        { label: "Referral program", href: "/referrals", icon: HeartIcon },
        { label: "Account settings", href: "/settings", icon: SettingsIcon },
      ],
    ],
  },
  jobseeker: {
    search: "Search for a job title or company",
    searchAt: "@5xl/topnav:block",
    links: [
      { label: "How it works", href: "/how-it-works" },
      { label: "Messages", href: "/messages" },
    ],
    account: [
      [
        { label: "Dashboard", href: "/dashboard", icon: HomeIcon },
        { label: "My Profile", href: "/profile", icon: UserIcon },
        { label: "My applications", href: "/applications", icon: FileTextIcon },
        { label: "Saved jobs", href: "/saved-jobs", icon: BookmarkIcon },
        { label: "Account Settings", href: "/settings", icon: SettingsIcon },
        { label: "Support", href: "/support", icon: MessageSquareTextIcon },
      ],
    ],
  },
}

/** Official OnlineJobs.ph logo in brand blue #003399 (SVG, 836×190, shown 40px tall). */
function OjLogo({ src = "/assets/brand/onlinejobs-logo.svg" }: { src?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- registry component, framework-agnostic
    <img src={src} alt="OnlineJobs.ph" width={176} height={40} className="h-10 w-auto" />
  )
}

/** Text wordmark fallback, e.g. inside the narrow-screen menu sheet. */
function OjWordmark() {
  return (
    <span className="flex items-center gap-1.5 font-heading text-xl font-semibold text-primary">
      OnlineJobs
      <span aria-hidden="true" className="h-5 w-px bg-primary" />
      <span className="font-normal">ph</span>
    </span>
  )
}

/** Compact monogram stand-in for logged-in headers. */
function OjMark() {
  return (
    <span className="flex size-10 items-center justify-center rounded-full bg-primary font-heading text-sm font-semibold text-primary-foreground">
      OJ
    </span>
  )
}

function Search({ id, placeholder }: { id: string; placeholder: string }) {
  return (
    <InputGroup data-density="compact">
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput id={id} aria-label={placeholder} placeholder={placeholder} />
    </InputGroup>
  )
}

function LinkLabel({ label, count }: { label: string; count?: number }) {
  return (
    <>
      <span data-slot="nav-label" className="flex h-full items-center">
        {label}
      </span>
      {label === "Messages" && count ? (
        <Badge variant="count">
          {count}
          <span className="sr-only"> unread</span>
        </Badge>
      ) : null}
    </>
  )
}

/** Small red dot on the menu trigger while Messages has unread conversations. */
function UnreadDot() {
  return (
    <span
      aria-hidden="true"
      data-slot="site-header-unread-dot"
      className="absolute top-2 right-2 size-2 rounded-full bg-destructive ring-2 ring-background"
    />
  )
}

function Actions({
  audience,
  link,
  stacked = false,
}: {
  audience: Audience
  link: (href: string) => string
  stacked?: boolean
}) {
  const w = stacked ? "w-full" : undefined
  if (audience === "public") {
    return (
      <>
        <Button size="sm" variant="secondary" className={w} asChild>
          <a href={link("/post-a-job")}>Post a job</a>
        </Button>
        <Button size="sm" variant="highlight-subtle" className={w} asChild>
          <a href={link("/jobs")}>Find jobs</a>
        </Button>
        {!stacked && <Separator orientation="vertical" className="h-6 data-vertical:self-center" />}
        <Button size="sm" variant="ghost" className={w} asChild>
          <a href={link("/login")}>Log in</a>
        </Button>
        <Button size="sm" variant="ghost" className={w} asChild>
          <a href={link("/signup")}>Sign up</a>
        </Button>
      </>
    )
  }
  if (audience === "employer") {
    return (
      <Button size="sm" className={w} asChild>
        <a href={link("/post-a-job")}>
          <PlusIcon data-icon="inline-start" />
          Post a job
        </a>
      </Button>
    )
  }
  return (
    <>
      <Button size="sm" variant="highlight" className={w} asChild>
        <a href={link("/jobs")}>Job board</a>
      </Button>
      <Button size="sm" variant="outline" className={w} asChild>
        <a href={link("/payments")}>Payments</a>
      </Button>
    </>
  )
}

function SiteHeader({
  audience,
  plan = "pro",
  active,
  messagesCount = 0,
  userName = "John Doe",
  logoSrc,
  showSearch = true,
  href,
  className,
}: {
  audience: Audience
  /** Employer plan. Premium hides the Pricing link. */
  plan?: "pro" | "premium"
  active?: string
  /** Unread conversations, shown as a count on Messages (employer and jobseeker). */
  messagesCount?: number
  userName?: string
  /** Official logo URL. */
  logoSrc?: string
  /** Hide the header search on pages that have their own (e.g. job search). */
  showSearch?: boolean
  href?: string
  className?: string
}) {
  const { searchAt, account } = config[audience]
  const search = showSearch ? config[audience].search : undefined
  const links =
    audience === "employer" && plan === "premium"
      ? config.employer.links.filter((l) => l.label !== "Pricing")
      : config[audience].links
  const link = (to: string) => href ?? to
  const loggedIn = audience !== "public"
  // Messages is hidden in the menu sheet below 64rem, so the trigger carries the signal.
  const unread = links.some((l) => l.label === "Messages") ? messagesCount : 0
  const navRef = React.useRef<HTMLElement>(null)
  const initials = userName
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")

  return (
    <div data-slot="site-header" data-audience={audience} data-plan={audience === "employer" ? plan : undefined} className={cn("@container/topnav", className)}>
      <header className="flex h-16 items-center gap-3 border-b bg-background px-4 @3xl/topnav:gap-6 @3xl/topnav:px-6 @7xl/topnav:px-16">
        {/* Menu sheet for narrow widths */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={unread ? `Menu, ${unread} unread conversation${unread === 1 ? "" : "s"}` : "Open menu"}
              className="relative @5xl/topnav:hidden"
            >
              <MenuIcon />
              {unread ? <UnreadDot /> : null}
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="w-80"
            // Focus the first link, not the search field: on phones that
            // would pop the keyboard over the menu.
            onOpenAutoFocus={(e) => {
              e.preventDefault()
              navRef.current?.querySelector<HTMLElement>("a")?.focus()
            }}
          >
            <SheetHeader>
              <SheetTitle>
                <OjWordmark />
              </SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-4 px-4">
              {search && <Search id={`${audience}-search-mobile`} placeholder={search} />}
              <nav ref={navRef} aria-label="Main" className="flex flex-col gap-1">
                {links.flatMap((l): { label: string; href: string }[] => l.children ?? [l]).map((l) => (
                  <a
                    key={l.label}
                    href={link(l.href)}
                    aria-current={active === l.label ? "page" : undefined}
                    className="flex h-10 items-center gap-2 rounded-lg px-3 type-body-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground aria-[current=page]:rounded-none aria-[current=page]:bg-transparent aria-[current=page]:font-semibold aria-[current=page]:text-primary aria-[current=page]:[&_[data-slot=nav-label]]:shadow-[inset_0_-2px_0_0_var(--color-primary)]"
                  >
                    <LinkLabel label={l.label} count={messagesCount} />
                  </a>
                ))}
              </nav>
              <Separator />
              <div className="flex flex-col gap-2">
                <Actions audience={audience} link={link} stacked />
              </div>
            </div>
          </SheetContent>
        </Sheet>

        <a href={link("/")} aria-label="OnlineJobs.ph home" className="shrink-0">
          <OjLogo src={logoSrc} />
        </a>

        {search && (
          <div className={cn("hidden w-full max-w-xs", searchAt)}>
            <Search id={`${audience}-search`} placeholder={search} />
          </div>
        )}

        <div className="ml-auto flex items-center gap-3">
          <NavigationMenu viewport={false} className="hidden @5xl/topnav:flex">
            <NavigationMenuList className="gap-1">
              {links.map((l) => (
                <NavigationMenuItem key={l.label}>
                  {l.children ? (
                    <>
                      <NavigationMenuTrigger className={navigationMenuTriggerStyle()}>
                        {l.label}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <ul className="flex w-72 flex-col gap-1">
                          {l.children.map((c) => (
                            <li key={c.label}>
                              <NavigationMenuLink asChild>
                                <a href={link(c.href)} className="flex-col items-start gap-0.5 px-3 py-2">
                                  <span className="type-label">{c.label}</span>
                                  <span className="type-caption text-muted-foreground">{c.description}</span>
                                </a>
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <NavigationMenuLink asChild active={active === l.label} className={cn(navigationMenuTriggerStyle(), "py-0", activeLink)}>
                      <a href={link(l.href)} aria-current={active === l.label ? "page" : undefined}>
                        <LinkLabel label={l.label} count={messagesCount} />
                      </a>
                    </NavigationMenuLink>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="hidden items-center gap-3 @xl/topnav:flex">
            <Actions audience={audience} link={link} />
          </div>

          {loggedIn && account && (
            <>
              <Separator orientation="vertical" className="hidden h-6 data-vertical:self-center @xl/topnav:block" />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2 px-2">
                    {audience === "jobseeker" && (
                      <Avatar className="size-8">
                        <AvatarFallback className="bg-blue-100 type-caption font-semibold text-primary">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                    )}
                    <span className={audience === "jobseeker" ? "hidden @3xl/topnav:inline" : undefined}>Account</span>
                    <ChevronDownIcon />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-60">
                  {audience === "employer" ? (
                    <DropdownMenuLabel className="flex items-center gap-2 px-3 py-2">
                      <span className="type-h6 text-foreground">Employer</span>
                      <Badge variant={plan === "premium" ? "premium" : "default"}>
                        {plan === "premium" ? "Premium" : "Pro"}
                      </Badge>
                      <span className="sr-only">, signed in as {userName}</span>
                    </DropdownMenuLabel>
                  ) : (
                    <DropdownMenuLabel className="flex flex-col items-start gap-0.5 px-3 py-2">
                      <span className="type-h6 text-primary">{userName}</span>
                      <span className="type-body-sm font-normal text-muted-foreground">Jobseeker</span>
                    </DropdownMenuLabel>
                  )}
                  {account.map((group, i) => (
                    <React.Fragment key={i}>
                      <DropdownMenuSeparator />
                      <DropdownMenuGroup>
                        {group.map((item) => (
                          <DropdownMenuItem key={item.label} asChild>
                            <a href={link(item.href)}>
                              <item.icon />
                              {item.label}
                            </a>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuGroup>
                    </React.Fragment>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem asChild>
                      <a href={link("/logout")}>
                        <LogOutIcon />
                        Log out
                      </a>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}
        </div>
      </header>
    </div>
  )
}

export { SiteHeader, OjLogo, OjWordmark, OjMark, type Audience }
