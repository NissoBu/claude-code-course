import { cn } from "@/lib/utils"

type SectionProps = React.ComponentProps<"section"> & {
  tone?: "default" | "muted" | "surface" | "primary"
}

const tones = {
  default: "bg-background",
  muted: "bg-muted",
  surface: "bg-surface",
  primary: "bg-primary text-primary-foreground [&_h2]:text-primary-foreground [&_h3]:text-primary-foreground",
} as const

/** Page section with consistent vertical rhythm. Pass `id` for in-page anchors. */
export function Section({ tone = "default", className, ...props }: SectionProps) {
  return <section className={cn("section-y relative", tones[tone], className)} {...props} />
}
