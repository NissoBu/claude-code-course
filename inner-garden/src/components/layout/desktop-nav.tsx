"use client"

import { useEffect, useState } from "react"

import type { NavItem } from "@/config/navigation"

/**
 * Desktop in-page navigation with "you are here" state (Nielsen: visibility of system status).
 * Native CSS scroll-spy (`scroll-target-group`) is Chromium-only as of late 2026, so a tiny
 * IntersectionObserver marks the section crossing the upper third of the viewport.
 * Without JS the links simply work without the highlight.
 */
export function DesktopNav({ items }: { items: readonly NavItem[] }) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const navIds = new Set(items.map((item) => item.href.replace("/#", "")))
    // Observe EVERY section, not only linked ones: entering an unlinked section
    // (hero, feelings…) must clear the highlight instead of leaving a stale one.
    const sections = [...document.querySelectorAll<HTMLElement>("main > section")]
    if (!sections.some((s) => navIds.has(s.id))) return // e.g. /privacy – no in-page sections

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(navIds.has(entry.target.id) ? entry.target.id : null)
        }
      },
      // a thin band around 30% from the top decides which section is "current"
      { rootMargin: "-30% 0px -69% 0px" }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [items])

  return (
    <nav aria-label="ניווט ראשי" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {items.map((item) => {
          const current = active === item.href.replace("/#", "")
          return (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={current ? "location" : undefined}
                className="relative inline-flex min-h-11 items-center px-3 text-base font-medium text-foreground transition-colors duration-150 after:absolute after:inset-x-3 after:bottom-2 after:h-0.5 after:origin-right after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform after:duration-200 after:ease-organic hover:text-ink hover:after:scale-x-100 aria-[current=location]:font-semibold aria-[current=location]:text-ink aria-[current=location]:after:scale-x-100 aria-[current=location]:after:bg-primary"
              >
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
