import { cn } from "@/lib/utils"

/**
 * The four elements, suggested – not photographed (ADR-018).
 * All decorative (aria-hidden), all pure SVG/CSS (no image files, no JS).
 * Motion is SCROLL-linked, never time-based: nothing moves unless the reader scrolls, so there is
 * no auto-playing animation to pause (WCAG 2.2.2), and reduced-motion users see a static scene.
 */

/* ---------------------------------------------------------------- ☀️ sun light through leaves */

/**
 * Komorebi – soft dappled leaf shadows drifting across the hero as you scroll.
 * Kept on the END side (where the illustration is), away from the text column.
 */
export function LightDapple({ className }: { className?: string }) {
  const spots = [
    [120, 140, 90, 46, -20],
    [260, 90, 70, 34, 15],
    [380, 200, 110, 50, -35],
    [180, 300, 80, 38, 25],
    [330, 380, 120, 44, -10],
    [90, 450, 70, 30, 40],
    [460, 320, 60, 28, 5],
  ] as const
  return (
    <div aria-hidden="true" className={cn("dapple pointer-events-none absolute select-none", className)}>
      <svg viewBox="0 0 560 560" className="size-full" preserveAspectRatio="xMidYMid slice">
        <filter id="dapple-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <g filter="url(#dapple-soft)" className="fill-primary-strong">
          {spots.map(([cx, cy, rx, ry, rot], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} transform={`rotate(${rot} ${cx} ${cy})`} opacity={0.05 + (i % 3) * 0.015} />
          ))}
        </g>
      </svg>
    </div>
  )
}

/* ---------------------------------------------------------------- 🌍 earth */

/** Soft soil strata: three gently curving horizon lines, like layers of earth. */
export function EarthStrata({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 60"
      preserveAspectRatio="none"
      className={cn("pointer-events-none w-full select-none", className)}
    >
      <path d="M0 18C200 6 420 30 640 20S1020 4 1200 16" fill="none" className="stroke-accent/30" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <path d="M0 34C260 26 480 44 720 36S1040 24 1200 32" fill="none" className="stroke-secondary-strong/25" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <path d="M0 50C220 44 520 58 760 50S1060 42 1200 48" fill="none" className="stroke-primary/15" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/* ---------------------------------------------------------------- 🌱 growth */

/** Deterministic pseudo-random so server and client render identical blades. */
function seeded(n: number) {
  const x = Math.sin(n * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

const BLADE_TONES = ["stroke-secondary-strong/45", "stroke-primary/35", "stroke-secondary/70"] as const

/**
 * A meadow edge: grass blades rooted along the bottom, growing as the strip scrolls into view.
 * Height stays fixed (slice), so blades never stretch on wide screens.
 */
export function GrassLine({ className, count = 120 }: { className?: string; count?: number }) {
  const blades = Array.from({ length: count }, (_, i) => {
    const x = (i / count) * 1200 + seeded(i) * 10
    const h = 26 + seeded(i + 99) * 52
    const lean = (seeded(i + 7) - 0.5) * 26
    return { x, h, lean, tone: BLADE_TONES[i % BLADE_TONES.length], width: 1.6 + seeded(i + 3) * 1.4 }
  })
  return (
    <div aria-hidden="true" className={cn("grass-line pointer-events-none select-none", className)}>
      <svg viewBox="0 0 1200 90" preserveAspectRatio="xMidYMax slice" className="size-full">
        {blades.map((b, i) => (
          <path
            key={i}
            d={`M${b.x.toFixed(1)} 90Q${(b.x + b.lean * 0.3).toFixed(1)} ${(90 - b.h * 0.55).toFixed(1)} ${(b.x + b.lean).toFixed(1)} ${(90 - b.h).toFixed(1)}`}
            fill="none"
            strokeLinecap="round"
            strokeWidth={b.width.toFixed(2)}
            className={cn("grass-blade", b.tone)}
            style={{ "--blade-i": i % 12 } as React.CSSProperties}
          />
        ))}
      </svg>
    </div>
  )
}

/* ---------------------------------------------------------------- 💧 water */

/** A single dew drop: water body + a tiny highlight. Use inside an <svg>. */
export function DewDrop({ cx, cy, r = 4 }: { cx: number; cy: number; r?: number }) {
  return (
    <g aria-hidden="true">
      <circle cx={cx} cy={cy} r={r} className="fill-surface/55 stroke-secondary-strong/35" strokeWidth={0.8} />
      <circle cx={cx - r * 0.35} cy={cy - r * 0.35} r={r * 0.32} className="fill-surface" />
    </g>
  )
}
