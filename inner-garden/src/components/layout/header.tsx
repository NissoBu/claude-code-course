import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { Container } from "@/components/shared/container"
import { Logo } from "@/components/shared/logo"
import { joinHref, mainNav } from "@/config/navigation"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

import { DesktopNav } from "./desktop-nav"
import { MobileNav } from "./mobile-nav"

/**
 * Sticky site header (PRD §9, Section 01). Server component; the desktop nav (scroll-spy)
 * and mobile menu are small client islands. On the home page the join CTA appears only
 * after the hero CTA scrolls away (`.header-cta`, CSS scroll-driven – see globals.css).
 */
export function Header({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/75",
        className
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-primary-foreground"
      >
        דילוג לתוכן הראשי
      </a>
      <Container className="flex h-18 items-center justify-between gap-6">
        <Link href="/#top" className="inline-flex min-h-11 items-center rounded-lg" aria-label={`${siteConfig.name} – לראש הדף`}>
          <Logo />
        </Link>

        <DesktopNav items={mainNav} />

        <div className="flex items-center gap-2">
          <a href={joinHref} className={cn(buttonVariants({ variant: "accent", size: "sm" }), "header-cta hidden sm:inline-flex")}>
            {siteConfig.cta.primary}
          </a>
          <MobileNav items={mainNav} joinHref={joinHref} />
        </div>
      </Container>
    </header>
  )
}
