import { cn } from "@/lib/utils"

/**
 * Thin line-drawn sprig for card corners. Inherits the card's text color (`currentColor`),
 * so it adapts to green, terracotta and white cards without extra props.
 * Use this inside cards; keep <OrganicShape> for large, section-level backdrops only.
 */
export function BotanicalSprig({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 96"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("pointer-events-none select-none", className)}
    >
      <path d="M48 92C47 70 50 50 46 30S52 10 60 4" />
      <path d="M47 70c-12-1-22-9-26-21 12 0 23 8 26 21Z" />
      <path d="M48 52c10-3 18-11 20-22-11 2-19 10-20 22Z" />
      <path d="M46 34c-9-2-15-9-16-18 9 1 15 8 16 18Z" />
      <path d="M57 10c3-4 8-6 12-6-1 5-5 8-12 6Z" />
    </svg>
  )
}
