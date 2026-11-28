import { DewDrop } from "@/components/shared/nature"
import { cn } from "@/lib/utils"

/**
 * "Growth stem" – the brand's signature (ADR-013).
 * One botanical line runs down the page gutter: a sprout at the bottom of the hero,
 * a segment in every section, and a bloom beside the signup form. Each section draws
 * its own segment (its `view-timeline: --stem`), and since every segment starts and ends
 * at the same x, they read as one continuous stem.
 *
 * Pure CSS: drawing tracks the viewport centre (see `.stem-*` in globals.css).
 * Decorative only (aria-hidden). Fully grown when scroll-driven animations are
 * unsupported or reduced motion is requested. Shown only where the page has a real gutter (xl+).
 */

export type StemVariant = "sprout" | "segment" | "bloom"
export type StemTone = "light" | "onPrimary"

export type StemConfig = {
  variant?: StemVariant
  /** Leaf positions along the segment, 0–1 (top → bottom). */
  leaves?: readonly number[]
}

// placement and timing range must agree: the stem draws over the same slice of the section it occupies
const placement: Record<StemVariant, { className: string; range: React.CSSProperties }> = {
  sprout: { className: "top-[58%] bottom-0", range: { "--stem-from": "58%" } as React.CSSProperties }, // below the hero copy
  segment: { className: "inset-y-0", range: {} },
  bloom: { className: "top-0 bottom-[22%]", range: { "--stem-to": "78%" } as React.CSSProperties }, // beside the form
}

const toneClasses: Record<StemTone, { stroke: string; leaf: string; vein: string }> = {
  light: { stroke: "stroke-secondary-strong/55", leaf: "fill-secondary", vein: "stroke-secondary-strong/45" },
  onPrimary: { stroke: "stroke-secondary/70", leaf: "fill-secondary/85", vein: "stroke-primary-strong/40" },
}

type GrowthStemProps = StemConfig & {
  tone?: StemTone
  className?: string
}

export function GrowthStem({ variant = "segment", leaves = [], tone = "light", className }: GrowthStemProps) {
  const t = toneClasses[tone]
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute start-10 hidden w-10 select-none xl:block 2xl:start-20",
        placement[variant].className,
        className
      )}
      style={placement[variant].range}
    >
      <svg viewBox="0 0 40 1000" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        {/* starts and ends at x=20 so consecutive segments join seamlessly */}
        <path
          pathLength={1}
          d="M20 0C27 140 13 260 20 380S28 600 18 720 21 900 20 1000"
          fill="none"
          className={cn("stem-grow", t.stroke)}
          strokeWidth="2.5"
          strokeLinecap="round"
          // No `vector-effect: non-scaling-stroke`: it computes dashes in screen px while
          // pathLength normalizes user units, so the drawn length fell ~5% short at segment
          // seams. The box is exactly 40px wide = viewBox width, so x-scale is 1 and the
          // stroke stays 2.5px without it.
        />
      </svg>

      {variant === "sprout" ? (
        <span className={cn("absolute inset-x-0 -top-1.5 mx-auto size-3 rounded-full", t.leaf)} />
      ) : null}

      {leaves.map((f, i) => {
        // Physical sides on purpose: the leaf art has its base at the left (x=2) and tip at the right,
        // so "left of the stem" must be mirrored around its right edge regardless of text direction.
        const onLeft = i % 2 === 0
        return (
          <svg
            key={f}
            viewBox="0 0 40 28"
            className={cn(
              "stem-leaf absolute size-10",
              t.leaf,
              onLeft ? "right-1/2 origin-right -scale-x-100" : "left-1/2 origin-left"
            )}
            style={{ top: `${f * 100}%`, "--leaf-f": f } as React.CSSProperties}
          >
            <path d="M2 26C6 10 20 2 38 2 34 18 20 26 2 26Z" />
            <path d="M2 26C14 18 24 12 34 5" fill="none" className={t.vein} strokeWidth="1.2" />
            {/* 💧 a dew drop on every other leaf (ADR-018) */}
            {i % 2 === 0 ? <DewDrop cx={24} cy={13} r={2.6} /> : null}
          </svg>
        )
      })}

      {variant === "bloom" ? (
        <svg
          viewBox="0 0 48 48"
          className="stem-bloom absolute inset-x-0 -bottom-6 mx-auto size-12 origin-center"
          style={{ "--leaf-f": 0.97 } as React.CSSProperties}
        >
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse key={deg} cx="24" cy="12" rx="7" ry="11" className="fill-accent" transform={`rotate(${deg} 24 24)`} />
          ))}
          <circle cx="24" cy="24" r="6" className="fill-accent-strong" />
        </svg>
      ) : null}
    </div>
  )
}
