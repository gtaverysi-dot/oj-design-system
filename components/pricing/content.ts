/**
 * Copy for the two pricing page versions (Figma "OJ v3" → Pricing 7.0).
 * Feature rows use **double asterisks** for the bold part of a line.
 */

export type PlanVersion = "single" | "subscription"

export type Feature = {
  text: string
  included?: boolean // default true
  href?: string // whole row is a link
  linkText?: string // only this part is a link (must appear in `text`)
  info?: string // tooltip next to the row
  note?: string // small grey line under the row
  isNew?: boolean
}

export const freeFeatures: Feature[] = [
  { text: "**1** Job Post - Use to gauge interest" },
  { text: "**View** Worker Profiles" },
  { text: "**Communicate & Interview** Workers", included: false },
  { text: "**Hire** Workers", included: false },
  { text: "**View** Contact Information", included: false },
  { text: "Max **15 applications** per Job" },
  { text: "**2 days** Job Post approval" },
  { text: "**View** Job Applications" },
  { text: "Use Timeproof", href: "#" },
  { text: "**Bookmark** Workers" },
  { text: "Easypay", href: "#" },
]

export function premiumFeatures(version: PlanVersion): Feature[] {
  return [
    {
      text:
        version === "single"
          ? "**1** Job Post + Smart Shortlist"
          : "**10** Job Posts + Smart Shortlists",
    },
    { text: "**View** Worker Profiles" },
    { text: "**Communicate & Interview** Workers" },
    { text: "**Hire** Workers" },
    { text: "**View** Contact Information" },
    { text: "Max **200 applications** per Job" },
    { text: "**Instant** Job Post approval" },
    { text: "**View** Job Applications" },
    { text: "Use Timeproof", href: "#" },
    { text: "**Bookmark** Workers" },
    { text: "Easypay", href: "#" },
    {
      text: "**30 days** to contact workers",
      info:
        version === "single"
          ? "Your one-time payment gives you 30 days to message and hire workers."
          : "Each month of your subscription gives you 30 days to message and hire workers.",
    },
    { text: "Read **Worker Reviews**" },
    { text: "Unlimited Background Data Checks", linkText: "Background Data Checks" },
    { text: "Worker Mentoring Service", href: "#" },
    {
      text: "Smart Shortlist",
      href: "#",
      info: "We review your applicants and tell you who to hire.",
      note: "(Tell me who to hire!)",
      isNew: true,
    },
    { text: "One VA Away Access", linkText: "One VA Away", isNew: true },
    { text: "Contracts and Documents", href: "#", isNew: true },
  ]
}

export const plans = {
  single: {
    price: "$99",
    unit: "one-time payment",
    priceNote: "60-day money back guarantee",
    promise: "Pay once, no renewals.",
    guarantee: "ONE-TIME PAYMENT. NO SUBSCRIPTION, NOTHING TO CANCEL.",
  },
  subscription: {
    price: "$99",
    unit: "per month",
    priceNote: "Cancel anytime.",
    promise: "Cancel when done recruiting.",
    guarantee: "CANCEL SUBSCRIPTION AT ANY TIME AND KEEP YOUR REMAINING PAID ACCESS.",
  },
} as const

export type FaqGroup = { title: string; items: { q: string; a: string }[] }

// Answers are draft copy: the Figma file only has the questions.
const accountAndPricing: FaqGroup = {
  title: "Account and pricing",
  items: [
    {
      q: "What does the free account get me?",
      a: "You can post one job, browse worker profiles and see up to 15 applications. It's a free way to check that there's interest in your job.",
    },
    {
      q: "Why can't I contact workers with the free account?",
      a: "Contacting and hiring workers is what the paid plan is for. It keeps spam away from workers, so the people you reach are more likely to reply.",
    },
    {
      q: "Why do I have to pay up front? Seems more expensive risky for me.",
      a: "You pay once and hire directly, with no salary markups or ongoing fees. If you don't find great talent, we'll give you your money back.",
    },
    {
      q: "Why don't you offer a lower priced option?",
      a: "One price gives every employer the full set of tools, so you never have to guess which plan you need.",
    },
  ],
}

const trust: FaqGroup = {
  title: "Trust",
  items: [
    {
      q: "How do I trust a Virtual Assistant with my Business Info?",
      a: "Read worker reviews, run unlimited background data checks, and use our contracts and documents before you share anything sensitive.",
    },
  ],
}

export const faqs: Record<PlanVersion, FaqGroup[]> = {
  single: [
    accountAndPricing,
    {
      title: "Your one-time payment",
      items: [
        {
          q: "Do I have to keep paying after I hire someone?",
          a: "No. It's a one-time payment. You pay your worker directly, and we never charge a markup on their salary.",
        },
        {
          q: "Will I be charged again?",
          a: "No. There's no subscription and nothing renews, so there's nothing to cancel.",
        },
        {
          q: "Can I still use EasyPay and Timeproof after my 30 days are over?",
          a: "Yes. You can keep paying your worker with EasyPay and tracking time with Timeproof.",
        },
      ],
    },
    trust,
  ],
  subscription: [
    accountAndPricing,
    {
      title: "Canceling your subscription",
      items: [
        {
          q: "Do I have to keep my subscription after I hire someone?",
          a: "No. Cancel any time once you're done recruiting. You pay your worker directly, with no salary markups.",
        },
        {
          q: "How do I cancel?",
          a: "Go to Billing in your account and cancel. You keep paid access until the end of the period you paid for.",
        },
        {
          q: "Can I still use EasyPay and Timeproof after I cancel?",
          a: "Yes. You can keep paying your worker with EasyPay and tracking time with Timeproof.",
        },
      ],
    },
    trust,
  ],
}

export type Testimonial = { headline: string; quote: string; name: string; role?: string }

/** Featured testimonial: leads with the result as a big number. */
export const featuredTestimonial = {
  result: "10-15 hrs",
  resultDetail: "of work saved every week, for $340 a month",
  quote:
    "“His name was Mario and he saved me 10-15 hours of work PER WEEK. And the cost? Only $340 per month. That brought to light many new possibilities with my company and we have used OnlineJobs to recruit many positions that are still working for us today 5+ years later.”",
  name: "Paul Staten",
  role: "CEO / Co-owner, SeoWerkz.com",
}

/** Headlines are our short summaries of each quote; quotes are verbatim. */
export const testimonials: Testimonial[] = [
  {
    headline: "Two VAs for less than one agency VA",
    quote:
      "“I had gone through a company that was taking a ton of money off the top and now because I’ve hired directly, through onlinejobs.ph, I have two VAs- doubling the time I get for less than what I was paying before for one VA through a third-party company!”",
    name: "Carey MacCarthy",
  },
  {
    headline: "A full team for a fraction of US costs",
    quote:
      "“My team has been assembled via (OnlineJobs.ph) John’s platform and my team can run my day to day for a fraction of the cost I’d spend on US-based workers.”",
    name: "Robert Eaton",
  },
  {
    headline: "Work that’s 5x better, and faster",
    quote:
      "“My first hire has been life changing. She’s only been with me 2 weeks and she goes above and beyond in so many ways that have reduced my stress considerably. Her cost is marginally more than the agency I was using previously, and her work is 5x better AND faster. Literally.”",
    name: "Lukas Rohler",
  },
  {
    headline: "Better people than Upwork, at better rates",
    quote:
      "“I’ve been using Upwork for over a decade, and after a few months of using your platform, I can honestly say I’m finding better people, and obviously at much better rates.”",
    name: "Tivan Amour",
    role: "Founder & CEO, Upwind",
  },
]
