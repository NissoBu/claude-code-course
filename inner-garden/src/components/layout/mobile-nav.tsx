"use client"

import { useState } from "react"
import { MenuIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Logo } from "@/components/shared/logo"
import { siteConfig } from "@/config/site"
import type { NavItem } from "@/config/navigation"
import { cn } from "@/lib/utils"

type MobileNavProps = {
  items: readonly NavItem[]
  joinHref: string
}

/** Accessible slide-in menu for small screens (focus trap + Esc via Base UI Dialog). */
export function MobileNav({ items, joinHref }: MobileNavProps) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "lg:hidden")}
        aria-label="פתיחת תפריט ניווט"
      >
        <MenuIcon aria-hidden="true" className="size-6" />
      </SheetTrigger>

      <SheetContent side="right" className="gap-8 p-6 pt-5">
        <SheetTitle className="pe-12">
          <Logo />
          <span className="sr-only">תפריט ניווט</span>
        </SheetTitle>

        <nav aria-label="ניווט ראשי">
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={close}
                  className="flex min-h-12 items-center rounded-xl px-3 text-lead font-medium text-ink transition-colors hover:bg-muted"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href={joinHref} onClick={close} className={cn(buttonVariants({ variant: "accent", size: "lg" }), "mt-auto w-full")}>
          {siteConfig.cta.primary}
        </a>
      </SheetContent>
    </Sheet>
  )
}
