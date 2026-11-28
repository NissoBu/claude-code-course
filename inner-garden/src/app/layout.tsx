import type { Metadata, Viewport } from "next"
import { Assistant, Frank_Ruhl_Libre } from "next/font/google"

import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { siteConfig } from "@/config/site"
import "./globals.css"

/**
 * Typography (sunrise prototype – PRD §10 leaves the final choice to the design stage):
 * - Headings: Frank Ruhl Libre – a literary Hebrew serif (the "Editorial" in the brief).
 * - Body: Assistant – airy Hebrew sans. Body weight stays ≥400 for a 50+ audience
 *   (thin strokes hurt legibility); lighter weights only for large text.
 */
const displayFont = Frank_Ruhl_Libre({
  variable: "--font-display",
  subsets: ["hebrew", "latin"],
  display: "swap",
})

const bodyFont = Assistant({
  variable: "--font-body",
  subsets: ["hebrew", "latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | ${siteConfig.slogan}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
}

export const viewport: Viewport = {
  themeColor: "#faf6f0",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}>
      {/* Browser extensions (e.g. Grammarly) inject attributes on <body> before hydration.
          suppressHydrationWarning only ignores attribute diffs on this one element – not its children. */}
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
