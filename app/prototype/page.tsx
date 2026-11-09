import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { PrototypeApp } from "@/components/prototype/app"

export const metadata: Metadata = {
  title: "Prototype · OnlineJobsPH",
  description: "Clickable user journeys built only from the OJPH design system.",
  robots: { index: false, follow: false },
}

// Hidden for now: the route 404s unless SHOW_PROTOTYPE=true is set
// (e.g. `SHOW_PROTOTYPE=true npm run dev`). The code stays in place.
export default function PrototypePage() {
  if (process.env.SHOW_PROTOTYPE !== "true") notFound()
  return <PrototypeApp />
}
