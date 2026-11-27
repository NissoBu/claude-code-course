import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { Container } from "@/components/shared/container"
import { Logo } from "@/components/shared/logo"
import { joinHref, mainNav } from "@/config/navigation"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

import { MobileNav } from "./mobile-nav"

/** Sticky site header (PRD §9, Section 01). Server component; only the mobile menu is client-side. */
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
      <Container size="wide" className="flex h-18 items-center justify-between gap-6">
        <Link href="/#top" className="inline-flex min-h-11 items-center rounded-lg" aria-label={`${siteConfig.name} – לראש הדף`}>
          <Logo />
        </Link>

        <nav aria-label="ניווט ראשי" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative inline-flex min-h-11 items-center px-3 text-base font-medium text-foreground transition-colors after:absolute after:inset-x-3 after:bottom-2 after:h-0.5 after:origin-right after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform after:duration-300 after:ease-organic hover:text-ink hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={joinHref} className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}>
            {siteConfig.cta.primary}
          </a>
          <MobileNav items={mainNav} joinHref={joinHref} />
        </div>
      </Container>
    </header>
  )
}
