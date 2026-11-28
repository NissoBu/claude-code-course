import { Eyebrow } from "@/components/shared/eyebrow"
import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  lead?: string
  align?: "start" | "center"
  /** Heading level – keep the page hierarchy valid (PRD §18). */
  as?: "h1" | "h2" | "h3"
  id?: string
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "start",
  as: Heading = "h2",
  id,
  className,
}: SectionHeadingProps) {
  return (
    <header
      className={cn(
        "flex max-w-3xl flex-col gap-4",
        align === "center" && "mx-auto items-center text-center",
        className
      )}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Heading id={id}>{title}</Heading>
      {lead ? <p className="text-lead text-muted-foreground">{lead}</p> : null}
    </header>
  )
}
