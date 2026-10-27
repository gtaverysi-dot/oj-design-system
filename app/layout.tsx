import type { Metadata } from "next"
import { Figtree } from "next/font/google"

import "./globals.css"
import { TooltipProvider } from "@/components/ui/tooltip"

// One family for everything. Headings use the same font at SemiBold
// (--font-heading points at --font-sans in globals.css).
const figtree = Figtree({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: "OnlineJobsPH Design System",
  description: "Tokens, components, and usage rules for OnlineJobsPH products.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={figtree.variable}>
      <body>
        {/* Each route mounts its own <Toaster /> (the prototype offsets it from its panel). */}
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  )
}
