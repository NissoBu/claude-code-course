import { GrowthStem, type StemConfig } from "@/components/shared/growth-stem"
import { cn } from "@/lib/utils"

type SectionProps = React.ComponentProps<"section"> & {
  tone?: "default" | "muted" | "surface" | "primary"
  /** Draw this section's segment of the page-wide growth stem (ADR-013). */
  stem?: StemConfig
}

const tones = {
  default: "bg-background",
  muted: "bg-muted",
  surface: "bg-surface",
  primary: "bg-primary text-primary-foreground [&_h2]:text-primary-foreground [&_h3]:text-primary-foreground",
} as const

/** Page section with consistent vertical rhythm. Pass `id` for in-page anchors. */
export function Section({ tone = "default", stem, className, children, ...props }: SectionProps) {
  return (
    <section
      // a section with a stem becomes the stem's scroll timeline
      className={cn("section-y relative", tones[tone], stem && "[view-timeline-name:--stem] [view-timeline-axis:block] [view-timeline-inset:50%]", className)}
      {...props}
    >
      {stem ? <GrowthStem {...stem} tone={tone === "primary" ? "onPrimary" : "light"} /> : null}
      {children}
    </section>
  )
}
