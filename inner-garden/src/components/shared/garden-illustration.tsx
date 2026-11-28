import { DewDrop } from "@/components/shared/nature"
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
      {/* ☀️ the rising sun: layered glow, slow scroll-linked rays (ADR-018), warm core */}
      <g>
        <circle cx="372" cy="118" r="78" className="fill-accent/10" />
        <circle cx="372" cy="118" r="58" className="fill-accent/15" />
        <g className="sun-rays" style={{ transformOrigin: "372px 118px" }}>
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * Math.PI) / 6
            return (
              <line
                key={i}
                x1={372 + Math.cos(a) * 50}
                y1={118 + Math.sin(a) * 50}
                x2={372 + Math.cos(a) * (i % 2 ? 66 : 74)}
                y2={118 + Math.sin(a) * (i % 2 ? 66 : 74)}
                className="stroke-accent/45"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            )
          })}
        </g>
        <circle cx="372" cy="118" r="38" className="fill-accent/75" />
        <circle cx="362" cy="106" r="14" className="fill-surface/25" />
      </g>

      {/* 🌍 earth: a band of soil under the ground line, with two softer strata */}
      <path d="M58 456c84-24 272-28 360 0v26c-90-14-272-12-360 6Z" className="fill-clay" />
      <path d="M86 470c80-10 230-12 300 0" className="stroke-accent/30" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M110 482c70-6 180-6 250 0" className="stroke-secondary-strong/25" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* ground */}
      <path d="M70 452c80-26 262-30 344-2" className="stroke-primary-strong/40" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* 🌱 grass tufts around the base of the stem */}
      <g className="stroke-secondary-strong/60" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M214 450q2-14 -6-26M220 450q0-18 6-30M228 450q-2-12 -10-20" />
        <path d="M256 448q2-16 10-26M262 448q-2-14 -8-24M270 449q4-12 12-18" />
        <path d="M140 452q0-12 -6-20M148 452q2-14 8-22" />
        <path d="M334 452q-2-12 -8-18M340 452q2-14 8-20" />
      </g>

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

      {/* 💧 morning dew on the leaves */}
      <DewDrop cx={128} cy={262} r={4.5} />
      <DewDrop cx={352} cy={204} r={3.5} />
      <DewDrop cx={166} cy={140} r={3} />
      <DewDrop cx={272} cy={74} r={3.5} />

      {/* playful accents – the "playground" */}
      <circle cx="104" cy="404" r="10" className="fill-accent" />
      <circle cx="384" cy="396" r="6" className="fill-accent-strong/70" />
      <path d="M352 330l10-18 10 18-10 18Z" className="fill-accent/80" />
    </svg>
  )
}
