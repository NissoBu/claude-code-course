import type { Metadata, Viewport } from "next"
import { Heebo } from "next/font/google"

import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { siteConfig } from "@/config/site"
import "./globals.css"

/**
 * Provisional typeface (PRD §10: final choice pending).
 * To switch, replace `Heebo` with `Assistant` or `Noto_Sans_Hebrew` – keep the same variable.
 */
const bodyFont = Heebo({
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
  themeColor: "#f6f3ea",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className={`${bodyFont.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
