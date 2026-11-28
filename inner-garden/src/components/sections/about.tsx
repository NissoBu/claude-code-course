import { ShapesIcon, SproutIcon } from "lucide-react"

import { MistPhoto } from "@/components/shared/mist-photo"
import { Container } from "@/components/shared/container"
import { BotanicalSprig } from "@/components/shared/botanical-sprig"
import { Section } from "@/components/shared/section"
import { SectionHeading } from "@/components/shared/section-heading"
import { Reveal } from "@/components/motion/reveal"
import { about } from "@/config/content"
import { cn } from "@/lib/utils"

const icons = [SproutIcon, ShapesIcon] as const

// ADR-015: soft mist / clay surfaces instead of solid colour blocks – lower visual load.
// Text stays foreground on both (12.7 / 11.9 : 1); headings in moss serif.
const styles = [
  { card: "bg-muted", icon: "bg-secondary/60 text-primary-strong", offset: "" },
  { card: "bg-clay", icon: "bg-accent/25 text-accent-strong", offset: "lg:ms-20" },
] as const

/**
 * Section 04 – the two gardens: nurture + playground.
 * Editorial asymmetry on a real grid: the heading holds the start column, and the two cards
 * step along a "garden path" (the second one indented). Start edges still align (Müller-Brockmann).
 */
export function About() {
  return (
    <Section id="about" aria-labelledby="about-title" stem={{ leaves: [0.5] }}>
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="flex flex-col gap-10 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionHeading id="about-title" eyebrow={about.eyebrow} title={about.title} lead={about.lead} />
          {/* a "window" onto the garden path (ADR-017) */}
          <MistPhoto photo="path" sizes="(min-width: 1024px) 24rem, 80vw" className="mx-auto max-w-[20rem] lg:mx-0 lg:max-w-[22rem]" />
        </Reveal>

        <div className="flex flex-col gap-8 lg:col-span-7 lg:pt-24">
          {about.worlds.map((w, i) => {
            const Icon = icons[i] ?? SproutIcon
            const s = styles[i] ?? styles[0]
            return (
              <Reveal key={w.title} index={i} className={s.offset}>
                <article
                  className={cn(
                    "squircle relative isolate flex flex-col gap-5 overflow-hidden rounded-[2rem] border border-border p-8 shadow-soft md:p-10",
                    s.card
                  )}
                >
                  <BotanicalSprig className="absolute end-6 top-6 -z-10 size-20 text-primary opacity-20 md:size-24" />
                  <span className={cn("grid size-14 place-items-center rounded-full", s.icon)}>
                    <Icon aria-hidden="true" className="size-7" />
                  </span>
                  <h3 className="text-primary-strong">{w.title}</h3>
                  <p>{w.body}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
