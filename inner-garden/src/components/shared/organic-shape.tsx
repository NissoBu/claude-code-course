import { cn } from "@/lib/utils"

/**
 * Decorative organic blob in brand colors. Purely visual – hidden from assistive tech.
 * Variants are hand-drawn closed paths in a 200×200 viewBox.
 */
const paths = {
  seed: "M101 14c36 0 72 22 82 58 11 39-9 83-44 102-34 19-82 14-109-14C3 133 4 82 28 50 46 26 71 14 101 14Z",
  leaf: "M30 170C18 110 40 48 96 24c38-16 78-8 86 18 10 34-14 86-52 118-30 25-72 40-100 10Z",
  pebble: "M44 40c30-26 92-30 124 2 30 30 26 92-6 120-30 26-88 30-120 2C8 132 12 68 44 40Z",
} as const

const fills = {
  secondary: "fill-secondary",
  accent: "fill-accent",
  muted: "fill-muted",
  primary: "fill-primary",
} as const

type OrganicShapeProps = {
  variant?: keyof typeof paths
  color?: keyof typeof fills
  className?: string
}

export function OrganicShape({ variant = "seed", color = "secondary", className }: OrganicShapeProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none select-none", fills[color], className)}
    >
      <path d={paths[variant]} />
    </svg>
  )
}
