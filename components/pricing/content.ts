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

export const reviews = [
  {
    quote: "“I posted two jobs for hiring 3 VA’s and got 285 applications in the last 24 hours.”",
    name: "Dennis Yu",
    photo: "/pricing/review-dennis-yu.png",
  },
  {
    quote: "“I was able to hire two VAs who are currently with me. They really did revolutionize the game and made managing my business easier.”",
    name: "Travis Marziani",
    photo: "/pricing/review-travis-marziani.png",
  },
  {
    quote: "“I hired an amazing virtual assistant/ web designer and she works for me about 25 hrs per week.”",
    name: "Adina Zaiontz",
    photo: "/pricing/review-adina-zaiontz.png",
  },
]
