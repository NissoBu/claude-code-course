import { cn } from "@/lib/utils"

type RevealProps = React.ComponentProps<"div"> & {
  /** Position in a staggered group – shifts the scroll range slightly (see globals.css). */
  index?: number
}

/**
 * Scroll-triggered fade-up, driven entirely by CSS (`animation-timeline: view()`).
 * Server component – no JavaScript, no hydration, no hidden-content risk:
 * browsers without scroll-driven animations and reduced-motion users just see the content.
 * See ADR-012 in docs/decisions.md.
 */
export function Reveal({ index = 0, className, style, children, ...props }: RevealProps) {
  return (
    <div
      data-reveal=""
      className={cn(className)}
      style={{ ...style, "--reveal-index": index } as React.CSSProperties}
      {...props}
    >
      {children}
    </div>
  )
}
