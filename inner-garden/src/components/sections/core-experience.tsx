import Link from "next/link"
import { ArrowLeftIcon, FootprintsIcon, NotebookPenIcon, SproutIcon } from "lucide-react"

import { BotanicalSprig } from "@/components/shared/botanical-sprig"
import { Container } from "@/components/shared/container"
import { Section } from "@/components/shared/section"
import { SectionHeading } from "@/components/shared/section-heading"
import { Reveal } from "@/components/motion/reveal"
import { experience, journey } from "@/config/content"
import { cn } from "@/lib/utils"

const meta = {
  paths: {
    icon: FootprintsIcon,
    // large tile: spans two rows on desktop
    tile: "md:row-span-2 bg-primary text-primary-foreground",
    heading: "text-primary-foreground",
    iconWrap: "bg-secondary text-ink",
  },
  challenges: {
    icon: SproutIcon,
    tile: "bg-surface text-primary-strong",
    heading: "",
    iconWrap: "bg-accent text-ink",
  },
  journal: {
    icon: NotebookPenIcon,
    tile: "bg-secondary text-ink",
    heading: "",
    iconWrap: "bg-surface text-primary-strong",
  },
} as const

const PREVIEW_STEPS = 3

/**
 * Preview of the first journey inside the large "paths" tile (md+ only, where the tile is double height).
 * Uses the existing journey content – no new claims.
 */
function JourneyPreview() {
  const shown = journey.steps.slice(0, PREVIEW_STEPS)
  const remaining = journey.steps.length - shown.length
  return (
    <div className="my-auto hidden flex-col gap-4 py-6 md:flex">
      <p className="text-base font-semibold">המסלול הראשון: {journey.title}</p>
      <ol className="relative flex flex-col gap-3 ps-5 before:absolute before:inset-y-2 before:start-0 before:border-s-2 before:border-dashed before:border-primary-foreground/40">
        {shown.map((step, i) => (
          <li key={step.title} className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid size-7 shrink-0 place-items-center rounded-full bg-secondary text-sm font-bold text-ink"
            >
              {i + 1}
            </span>
            <span className="rounded-full bg-primary-strong/70 px-4 py-1.5 text-base">{step.title}</span>
          </li>
        ))}
      </ol>
      {remaining > 0 ? (
        <Link
          href="/#journey"
          className="inline-flex min-h-11 items-center gap-2 self-start text-base font-medium underline decoration-primary-foreground/50 underline-offset-6 hover:decoration-primary-foreground"
        >
          ועוד {remaining} שלבים במסלול
          <ArrowLeftIcon aria-hidden="true" className="size-4" />
        </Link>
      ) : null}
    </div>
  )
}

/** Section 05 – Interactive Bento Grid of the three future components. */
export function CoreExperience() {
  return (
    <Section tone="muted" aria-labelledby="experience-title">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading
            id="experience-title"
            eyebrow={experience.eyebrow}
            title={experience.title}
            lead={experience.lead}
          />
        </Reveal>

        <ul className="grid auto-rows-[minmax(15rem,auto)] gap-5 md:grid-cols-2">
          {experience.items.map((item, i) => {
            const m = meta[item.key]
            const Icon = m.icon
            return (
              <li key={item.key} className={cn("h-full", item.key === "paths" && "md:row-span-2")}>
                <Reveal delay={i * 110} className="h-full">
                  <article
                    className={cn(
                      "group relative isolate flex h-full flex-col justify-end gap-4 overflow-hidden rounded-[2rem] p-7 shadow-soft transition-[transform,box-shadow] duration-500 ease-organic hover:-translate-y-1 hover:shadow-lift md:p-9",
                      m.tile
                    )}
                  >
                    {/* sprig sits fully inside the tile and inherits its text color */}
                    <BotanicalSprig className="absolute end-6 top-6 -z-10 size-20 opacity-25 transition-transform duration-700 ease-organic group-hover:rotate-6 md:size-24" />
                    <span
                      className={cn(
                        "mb-auto grid size-14 place-items-center rounded-2xl transition-transform duration-500 ease-organic group-hover:-rotate-6",
                        m.iconWrap
                      )}
                    >
                      <Icon aria-hidden="true" className="size-7" />
                    </span>
                    {item.key === "paths" ? <JourneyPreview /> : null}
                    <h3 className={m.heading}>{item.title}</h3>
                    <p className={cn("max-w-sm", item.key === "challenges" && "text-foreground")}>{item.body}</p>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>

        <p className="text-base text-muted-foreground">{experience.note}</p>
      </Container>
    </Section>
  )
}
