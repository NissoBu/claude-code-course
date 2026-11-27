"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "motion/react"

import { cn } from "@/lib/utils"

type RevealProps = React.ComponentProps<"div"> & {
  /** Delay in ms – used by <Stagger>. */
  delay?: number
}

/**
 * Scroll-triggered fade-up.
 *
 * Content is never hidden by default (PRD §11):
 * - Server HTML and no-JS visitors see the content as-is.
 * - After mount, only elements that start *below* the viewport are "armed" (hidden),
 *   so nothing above the fold flashes.
 * - `prefers-reduced-motion: reduce` disables the effect in CSS (globals.css).
 */
export function Reveal({ delay = 0, className, style, children, ...props }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [armed, setArmed] = useState(false)
  const inView = useInView(ref, { once: true, amount: 0.15 })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // One-time post-mount DOM measurement – can't be derived during render.
    if (el.getBoundingClientRect().top > window.innerHeight) setArmed(true)
  }, [])

  return (
    <div
      ref={ref}
      data-reveal=""
      data-armed={armed && !inView ? "" : undefined}
      className={cn(className)}
      style={{ ...style, "--reveal-delay": `${delay}ms` } as React.CSSProperties}
      {...props}
    >
      {children}
    </div>
  )
}
