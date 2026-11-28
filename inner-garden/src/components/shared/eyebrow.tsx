import { cn } from "@/lib/utils"

/**
 * Section eyebrow with a small leaf – carries the growth-stem motif to every screen size
 * (the gutter stem itself only appears on xl+). The leaf is decorative (aria-hidden).
 */
export function Eyebrow({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode
  tone?: "default" | "onPrimary"
  className?: string
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-lg font-semibold tracking-wide",
        tone === "onPrimary" ? "text-primary-foreground" : "text-accent-deep", // accent-deep: ≥5.6 on every light surface incl. clay
        className
      )}
    >
      <svg viewBox="0 0 20 14" aria-hidden="true" focusable="false" className="h-3.5 w-5 shrink-0">
        <path
          d="M1 13C3 5 10 1 19 1 17 9 10 13 1 13Z"
          className={tone === "onPrimary" ? "fill-secondary" : "fill-secondary-strong"}
        />
        <path d="M1 13C7 9 12 6 17 2.5" fill="none" strokeWidth="1" className="stroke-background/60" />
      </svg>
      {children}
    </p>
  )
}
