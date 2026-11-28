import { ShapesIcon, SproutIcon } from "lucide-react"

import { Container } from "@/components/shared/container"
import { BotanicalSprig } from "@/components/shared/botanical-sprig"
import { Section } from "@/components/shared/section"
import { SectionHeading } from "@/components/shared/section-heading"
import { Reveal } from "@/components/motion/reveal"
import { about } from "@/config/content"

const icons = [SproutIcon, ShapesIcon] as const
const styles = [
  { card: "bg-primary text-primary-foreground", icon: "bg-secondary text-ink", heading: "text-primary-foreground" },
  // accent-strong + white: WCAG 5.91, APCA Lc 84.5 (ink on light accent was only Lc 46)
  { card: "bg-accent-strong text-primary-foreground", icon: "bg-surface text-accent-strong", heading: "text-primary-foreground" },
] as const

/** Section 04 – the two gardens: nurture + playground. */
export function About() {
  return (
    <Section id="about" aria-labelledby="about-title" stem={{ leaves: [0.5] }}>
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading id="about-title" eyebrow={about.eyebrow} title={about.title} lead={about.lead} />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {about.worlds.map((w, i) => {
            const Icon = icons[i] ?? SproutIcon
            const s = styles[i] ?? styles[0]
            return (
              <Reveal key={w.title} index={i} className="h-full">
                <article className={`relative isolate flex h-full flex-col gap-5 overflow-hidden rounded-organic p-8 md:p-10 ${s.card}`}>
                  {/* top corner opposite the icon – keeps the sprig clear of the body text */}
                  <BotanicalSprig className="absolute end-6 top-6 -z-10 size-20 opacity-25 md:size-24" />
                  <span className={`grid size-14 place-items-center rounded-2xl ${s.icon}`}>
                    <Icon aria-hidden="true" className="size-7" />
                  </span>
                  <h3 className={s.heading}>{w.title}</h3>
                  <p className="max-w-md">{w.body}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
