import { CheckIcon, ChevronRightIcon, InfoIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/ui/site-header"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "cn"

import {
  type Feature,
  type PlanVersion,
  faqs,
  freeFeatures,
  plans,
  premiumFeatures,
} from "./content"
import { Faq } from "./faq"
import { Testimonials } from "./testimonials"
import { CardStickyBar } from "./card-sticky-bar"

const link =
  "font-semibold text-primary underline underline-offset-2 hover:text-primary-hover"

/** "**Bold** rest" → <strong>Bold</strong> rest */
function RichText({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith("**") ? (
      <strong key={i} className="font-semibold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  )
}

function Info({ label, text, size = 4 }: { label: string; text: string; size?: 4 | 5 }) {
  return (
    <Tooltip>
      <TooltipTrigger
        className="inline-flex shrink-0 rounded-full text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/20"
        aria-label={label}
        title={text}
      >
        <InfoIcon className={size === 5 ? "size-5" : "size-4"} />
      </TooltipTrigger>
      <TooltipContent className="max-w-64">{text}</TooltipContent>
    </Tooltip>
  )
}

function NewBadge() {
  return (
    <span className="shrink-0 rounded-full bg-green-100 px-2 py-0.5 type-caption font-semibold text-highlight-subtle-foreground">
      NEW!
    </span>
  )
}

function FeatureRow({ f }: { f: Feature }) {
  const included = f.included !== false
  let body: React.ReactNode
  if (f.href) {
    body = (
      <a href={f.href} className={link}>
        {f.text}
      </a>
    )
  } else if (f.linkText) {
    const [before, after] = f.text.split(f.linkText)
    body = (
      <>
        <RichText text={before} />
        <a href="#" className={link}>
          {f.linkText}
        </a>
        <RichText text={after} />
      </>
    )
  } else {
    body = <RichText text={f.text} />
  }

  return (
    <li className="flex items-start gap-3">
      {included ? (
        <CheckIcon aria-label="Included" className="mt-0.5 size-5 shrink-0 text-highlight" />
      ) : (
        <XIcon aria-label="Not included" className="mt-0.5 size-5 shrink-0 text-destructive" />
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-center gap-2">
          <span className={cn("type-body", included ? "text-foreground" : "text-muted-foreground")}>
            {body}
          </span>
          {f.info && <Info label={`About ${f.text.replace(/\*/g, "")}`} text={f.info} />}
        </span>
        {f.note && <span className="type-caption text-muted-foreground">{f.note}</span>}
      </div>
      {f.isNew && <NewBadge />}
    </li>
  )
}

function PlanCard({
  tone,
  eyebrow,
  tagline,
  title,
  description,
  top,
  features,
  sticky,
}: {
  tone: "free" | "premium"
  eyebrow: string
  tagline: string
  title: string
  description: string
  top: React.ReactNode
  features: Feature[]
  sticky: React.ReactNode
}) {
  const premium = tone === "premium"
  return (
    <div
      className={cn(
        // On desktop both cards share one grid (subgrid), so the header, top
        // section and feature list line up row by row across cards.
        "flex w-full max-w-[448px] flex-col overflow-clip rounded-[32px] lg:row-span-3 lg:grid lg:grid-rows-subgrid lg:gap-0",
        premium
          ? "bg-primary px-1 pb-1 shadow-[0_10px_24px_0_rgba(0,51,153,0.18),0_4px_6px_0_rgba(0,0,0,0.06)]"
          : "bg-success"
      )}
    >
      <div className="flex h-24 flex-col items-center justify-center gap-0.5 text-center text-white">
        <p className="type-label font-bold tracking-[0.025em]">{eyebrow}</p>
        <p className="type-body-sm">{tagline}</p>
      </div>
      <div className={cn("flex flex-1 flex-col bg-background lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:gap-0", premium ? "rounded-[28px]" : "rounded-[32px]")}>
        <div className={cn("flex flex-col items-center gap-6 border-b pt-8 pb-6", premium ? "px-7" : "px-8")}>
          <div className="flex flex-col gap-2 text-center">
            <h2 className="type-h3">{title}</h2>
            {/* Always two lines tall, so titles and prices line up across cards */}
            <p className="min-h-12 type-body text-muted-foreground">{description}</p>
          </div>
          {top}
        </div>
        <div>
          {sticky}
          <ul className={cn("flex flex-col gap-4 pt-6 pb-8", premium ? "px-7" : "px-8")}>
            {features.map((f) => (
              <FeatureRow key={f.text} f={f} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

/** Demo-only control: flips between the two pricing versions. */
function VersionSwitcher({ current }: { current: PlanVersion }) {
  const options: { value: PlanVersion; label: string; href: string }[] = [
    { value: "single", label: "One-time payment", href: "/pricing" },
    { value: "subscription", label: "Subscription", href: "/pricing/subscription" },
  ]
  return (
    <nav aria-label="Pricing version (demo)" className="flex items-center gap-3">
      <span className="type-caption font-semibold tracking-[0.025em] text-muted-foreground uppercase">
        Demo
      </span>
      <div className="flex rounded-xl border bg-background p-1">
        {options.map((o) => {
          const active = o.value === current
          return (
            <a
              key={o.value}
              href={o.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "rounded-lg px-4 py-2 type-label transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/20",
                active
                  ? "bg-primary font-semibold text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-primary"
              )}
            >
              {o.label}
            </a>
          )
        })}
      </div>
    </nav>
  )
}

export function PricingPage({ version }: { version: PlanVersion }) {
  const plan = plans[version]

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader audience="public" active="Pricing" showSearch={false} />

      <main>
        {/* Hero + plans */}
        <section className="bg-secondary px-4 pt-12 pb-16 md:pt-16">
          <div className="mx-auto flex max-w-[920px] flex-col items-center gap-10">
            <VersionSwitcher current={version} />
            <div className="-mt-4 flex flex-col items-center gap-4 text-center">
              <h1 className="font-heading text-[32px] leading-10 font-semibold tracking-[-0.02em] md:text-[48px] md:leading-[56px]">
                <span className="text-highlight">10,336</span> employers upgraded this month.
              </h1>
              <p className="max-w-[640px] type-body-lg text-foreground">
                Hire direct. <strong className="font-semibold">No salary markups or ongoing fees.</strong>{" "}
                <a href="#" className={link}>
                  {plan.promise}
                </a>
                <br className="hidden md:block" /> Hire great talent or{" "}
                <a href="#" className={link}>
                  we&apos;ll give your money back.
                </a>{" "}
                <a href="#" className={link}>
                  It&apos;s better than a &quot;free trial.&quot;
                </a>
              </p>
            </div>

            <div className="flex w-full flex-col items-center gap-6 lg:grid lg:grid-cols-[repeat(2,448px)] lg:grid-rows-[auto_auto_1fr] lg:justify-center lg:gap-x-6 lg:gap-y-0">
              <PlanCard
                tone="free"
                eyebrow="FREE"
                tagline="Best for seeing if there's interest"
                title="Explore Filipino talent"
                description="Discover workers, post a job, and see who applies. Use this to gauge if there's interest in your job post."
                features={freeFeatures}
                sticky={<CardStickyBar tone="free" name="FREE" price="Free" unit="No credit card required" cta="Register" />}
                top={
                  <>
                    <div className="flex flex-col items-center gap-2">
                      <div className="flex items-center gap-2">
                        <p className="type-display">Free</p>
                        <Info
                          size={5}
                          label="About the free plan"
                          text="Free forever. Upgrade when you're ready to contact and hire workers."
                        />
                      </div>
                      <a href="#" className={cn(link, "type-label font-medium")}>
                        Why no free trial?
                      </a>
                    </div>
                    <div className="flex w-full flex-col items-center gap-3">
                      <Button variant="outline" className="w-full" asChild>
                        <a href="#">Register</a>
                      </Button>
                      <p className="type-body-sm text-muted-foreground">No credit card required.</p>
                    </div>
                  </>
                }
              />
              <PlanCard
                tone="premium"
                eyebrow="PREMIUM"
                tagline="Best for employers ready to hire"
                title="Find, Match, Hire"
                description="Access to everything we offer, including all AI tools"
                features={premiumFeatures(version)}
                sticky={<CardStickyBar tone="premium" name="PREMIUM" price={plan.price} unit={plan.unit} cta="Upgrade" />}
                top={
                  <>
                    <div className="flex flex-col items-center gap-2">
                      <div className="flex items-end gap-1">
                        <p className="type-display">{plan.price}</p>
                        <p className="pb-2.5 type-body-sm text-foreground">{plan.unit}</p>
                      </div>
                      <p className="type-body-sm text-muted-foreground">{plan.priceNote}</p>
                    </div>
                    <Button variant="highlight" className="w-full" asChild>
                      <a href="#">Upgrade</a>
                    </Button>
                    <div className="flex w-full items-center justify-between rounded-xl bg-highlight-subtle px-3 py-2 text-highlight-subtle-foreground">
                      <div className="flex flex-col">
                        <p className="type-label font-semibold">Smart Shortlist</p>
                        <p className="type-caption">(Tell me who to hire!)</p>
                      </div>
                      <NewBadge />
                    </div>
                  </>
                }
              />
            </div>

            {/* Guarantee */}
            <div className="flex w-full flex-col items-center gap-6 rounded-2xl bg-background p-6 shadow-[0_4px_10px_0_rgba(0,0,0,0.1)] sm:flex-row sm:items-start sm:gap-8 sm:px-6 sm:py-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/pricing/guarantee-badge.png"
                alt="100% satisfaction guarantee"
                width={140}
                height={140}
                className="size-[140px] shrink-0"
              />
              <div className="flex flex-col gap-4 pt-1 text-center sm:text-left">
                <p className="type-h3">
                  100% Money Back Guarantee.
                  <br />
                  If you&apos;re not satisfied, we&apos;ll give you your money back.
                </p>
                <p className="type-h6">NO CONTRACTS. NO COMMITMENTS. NO EXTRA FEES. NO SALARY MARKUPS.</p>
                <a href="#" className={cn(link, "type-h6")}>
                  {plan.guarantee}
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 type-h6 text-primary hover:text-primary-hover sm:justify-start"
                >
                  Learn more about our satisfaction guarantees
                  <ChevronRightIcon className="size-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="flex flex-col items-center gap-10 px-4 py-16">
          <h2 className="type-h2 text-center">Frequently Asked Questions</h2>
          <Faq groups={faqs[version]} />
          <Button variant="outline" asChild>
            <a href="#">More Great FAQs</a>
          </Button>
        </section>

        {/* Testimonials */}
        <section data-surface="tinted" className="flex flex-col items-center gap-12 bg-secondary px-4 py-16 md:py-24">
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="type-h2">Employers love OnlineJobs</h2>
            <p className="type-body-lg text-muted-foreground">
              Business owners share what changed after they hired directly.
            </p>
          </div>
          <Testimonials />
          <Button variant="outline" asChild>
            <a href="#">See more real results</a>
          </Button>
        </section>

        {/* Companies */}
        <section className="flex flex-col items-center gap-10 px-4 py-16">
          <h2 className="type-h2 text-center">Companies using OnlineJobs</h2>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/pricing/company-logos.png"
            alt="51Talk, Speedo, Google, Uber, Canva and ABS-CBN"
            // multiply drops the image's off-white backdrop onto the page white
            className="h-auto w-full max-w-[959px] mix-blend-multiply"
          />
        </section>

        {/* More questions */}
        <section data-surface="tinted" className="flex flex-col items-center gap-6 bg-secondary px-4 py-16 text-center">
          <div className="flex flex-col gap-2">
            <h2 className="type-h2">Got more questions? We got your back.</h2>
            <p className="type-body-lg text-foreground">
              We compiled frequently asked questions by employers like you, just for you.
            </p>
          </div>
          <Button variant="outline" asChild>
            <a href="#">More FAQs</a>
          </Button>
          <div className="mt-4 grid w-full max-w-[700px] gap-5 sm:grid-cols-3">
            {["Still confused?", "Concerned about the cost?", "Why pay when other sites are “free”?"].map((q) => (
              <a
                key={q}
                href="#"
                className="flex min-h-[63px] items-center justify-center rounded-lg bg-background px-4 py-3 type-label font-semibold text-primary shadow-[0_4px_10px_0_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_5px_15px_0_rgba(0,0,0,0.12)]"
              >
                {q}
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
