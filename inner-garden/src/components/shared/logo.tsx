import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

/**
 * Provisional wordmark – the final logo is not approved yet (PRD §25).
 * Replace the SVG with the approved asset from /public/brand when available.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-ink", className)}>
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" className="size-8 shrink-0">
        <path d="M16 29V15" className="stroke-primary" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M16 17C9 17 5 12 5 5c7 0 11 5 11 12Z" className="fill-secondary" />
        <path d="M16 14c0-6 4-10 11-10 0 6-4 10-11 10Z" className="fill-primary" />
        <circle cx="16" cy="29" r="2" className="fill-accent" />
      </svg>
      <span className="text-xl leading-none font-bold">{siteConfig.name}</span>
    </span>
  )
}
