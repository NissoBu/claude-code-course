import { cn } from "@/lib/utils"

/**
 * Hero composition: an organic "garden window" with a growing plant.
 * Decorative only (aria-hidden). Stems draw in once via CSS (`.draw-in` in globals.css);
 * reduced-motion users see the finished drawing.
 *
 * `tone` – set "onMuted" when placed on a bg-muted section, otherwise the backdrop blob
 * (fill-muted) disappears into the background.
 */
type GardenIllustrationProps = {
  className?: string
  tone?: "default" | "onMuted"
}

export function GardenIllustration({ className, tone = "default" }: GardenIllustrationProps) {
  return (
    <svg
      viewBox="0 0 480 520"
      aria-hidden="true"
      focusable="false"
      className={cn("h-auto w-full select-none", className)}
    >
      {/* backdrop blobs */}
      <path
        d="M248 22c112 4 206 86 214 196 9 120-62 246-186 278C150 528 32 456 14 330-4 206 66 70 168 34c26-9 52-13 80-12Z"
        className={tone === "onMuted" ? "fill-surface/70" : "fill-muted"}
      />
      <path
        d="M120 120c46-40 132-52 190-14 62 41 82 132 46 198-38 70-134 104-206 72C76 344 44 262 66 194c10-30 28-54 54-74Z"
        className="fill-secondary/60"
      />
      <circle cx="372" cy="118" r="38" className="fill-accent/70" />

      {/* ground */}
      <path d="M70 452c80-26 262-30 344-2" className="stroke-primary-strong/40" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* main stem */}
      <path
        pathLength={1}
        d="M240 452C238 390 246 330 236 270s4-112 20-150"
        className="draw-in stroke-primary-strong"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      {/* side stems */}
      <path pathLength={1} d="M238 360c-30-10-58-34-70-66" className="draw-in stroke-primary [--draw-delay:500ms]" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path pathLength={1} d="M240 300c32-6 60-30 74-62" className="draw-in stroke-primary [--draw-delay:700ms]" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path pathLength={1} d="M238 228c-24-8-42-26-50-50" className="draw-in stroke-primary [--draw-delay:900ms]" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* leaves */}
      <g className="grow-in [--draw-delay:900ms]" style={{ transformOrigin: "168px 294px" }}>
        <path d="M168 294c-40-2-68-30-72-70 40 0 70 28 72 70Z" className="fill-primary" />
      </g>
      <g className="grow-in [--draw-delay:1100ms]" style={{ transformOrigin: "314px 238px" }}>
        <path d="M314 238c4-42 34-70 76-72-2 42-32 70-76 72Z" className="fill-secondary-strong" />
      </g>
      <g className="grow-in [--draw-delay:1300ms]" style={{ transformOrigin: "188px 178px" }}>
        <path d="M188 178c-34-6-54-32-54-66 34 4 56 30 54 66Z" className="fill-secondary-strong" />
      </g>
      <g className="grow-in [--draw-delay:1500ms]" style={{ transformOrigin: "256px 120px" }}>
        <path d="M256 120c-12-34 0-68 30-86 12 34 0 68-30 86Z" className="fill-primary" />
        <path d="M256 120c-30-18-40-50-28-82 30 16 42 50 28 82Z" className="fill-secondary-strong/80" />
      </g>

      {/* playful accents – the "playground" */}
      <circle cx="104" cy="404" r="10" className="fill-accent" />
      <circle cx="384" cy="396" r="6" className="fill-accent-strong/70" />
      <path d="M352 330l10-18 10 18-10 18Z" className="fill-accent/80" />
    </svg>
  )
}
