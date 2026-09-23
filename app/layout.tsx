import type { Metadata } from "next"
import { Inter, Roboto_Flex } from "next/font/google"

import "./globals.css"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

// Body, labels, captions.
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

// Headings (always SemiBold via the type-* utilities / h1–h6 base styles).
const robotoFlex = Roboto_Flex({ subsets: ["latin"], variable: "--font-heading" })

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
    <html lang="en" className={cn(inter.variable, robotoFlex.variable)}>
      <body>
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster />
      </body>
    </html>
  )
}
