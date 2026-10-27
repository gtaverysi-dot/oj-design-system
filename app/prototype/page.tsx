import type { Metadata } from "next"

import { PrototypeApp } from "@/components/prototype/app"

export const metadata: Metadata = {
  title: "Prototype · OnlineJobsPH",
  description: "Clickable user journeys built only from the OJPH design system.",
}

export default function PrototypePage() {
  return <PrototypeApp />
}
