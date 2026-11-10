import type { Metadata } from "next"

import { PricingPage } from "@/components/pricing/pricing-page"

export const metadata: Metadata = {
  title: "Pricing · OnlineJobsPH",
  description: "Pricing page draft (single payment), built from the OJPH design system.",
  robots: { index: false, follow: false },
}

export default function Page() {
  return <PricingPage version="single" />
}
