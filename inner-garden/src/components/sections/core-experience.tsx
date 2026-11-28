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
    tile: "bg-primary text-primary-foreground",
    heading: "text-primary-foreground",
    iconWrap: "bg-secondary text-ink",
    badge: "bg-primary-strong text-primary-foreground",
  },
  challenges: {
    icon: SproutIcon,
    tile: "bg-surface text-primary-strong",
    heading: "",
    iconWrap: "bg-accent text-ink",
    badge: "bg-muted text-ink",
  },
  journal: {
    icon: NotebookPenIcon,
    // secondary-soft: ink text reaches APCA Lc 72.5 (plain secondary was Lc 60)
    tile: "bg-clay text-ink",
    heading: "",
    iconWrap: "bg-surface text-primary-strong",
    badge: "bg-surface text-ink",
  },
} as const

const PREVIEW_STEPS = 3

/**
 * Preview of the first journey inside the large "paths" tile.
 * Shown when the tile itself is roomy (container query), not by viewport width.
 * Uses the existing journey content – no new claims.
 */
function JourneyPreview() {
  const shown = journey.steps.slice(0, PREVIEW_STEPS)
  const remaining = journey.steps.length - shown.length
  return (
    // md+: the tile is double-height there; @min-[18rem]: and wide enough for the step pills
    <div className="my-auto hidden flex-col gap-4 py-6 md:@min-[18rem]:flex">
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
          className="inline-flex min-h-11 items-center gap-2 self-start text-base font-medium underline decoration-primary-foreground/50 underline-offset-6 transition-[text-decoration-color] duration-150 hover:decoration-primary-foreground"
        >
          ועוד {remaining} שלבים במסלול
          <ArrowLeftIcon aria-hidden="true" className="size-4" />
        </Link>
      ) : null}
    </div>
  )
}

/**
 * Section 05 – Bento grid of the three future components.
 * Tiles are informational (not links), so they get no hover "lift" – that would be a false
 * affordance (Norman). Each tile states its "in development" status next to the title (Rams: honesty).
 */
export function CoreExperience() {
  return (
    <Section tone="muted" aria-labelledby="experience-title" stem={{ leaves: [0.25, 0.7] }}>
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
              <li key={item.key} className={cn("@container h-full", item.key === "paths" && "md:row-span-2")}>
                <Reveal index={i} className="h-full">
                  <article
                    className={cn(
                      "squircle relative isolate flex h-full flex-col justify-end gap-4 overflow-hidden rounded-[2rem] border border-border p-7 shadow-soft md:p-9",
                      m.tile
                    )}
                  >
                    {/* sprig sits fully inside the tile and inherits its text color */}
                    <BotanicalSprig className="absolute end-6 top-6 -z-10 size-20 opacity-25 md:size-24" />
                    <span className={cn("mb-auto grid size-14 place-items-center rounded-2xl", m.iconWrap)}>
                      <Icon aria-hidden="true" className="size-7" />
                    </span>
                    {item.key === "paths" ? <JourneyPreview /> : null}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <h3 className={cn("text-h4 @min-[28rem]:text-h3", m.heading)}>{item.title}</h3>
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold [text-box:trim-both_cap_alphabetic]",
                          m.badge
                        )}
                      >
                        {experience.statusLabel}
                      </span>
                    </div>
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
