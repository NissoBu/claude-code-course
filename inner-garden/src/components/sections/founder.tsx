import { UserRoundIcon } from "lucide-react"

import { Container } from "@/components/shared/container"
import { Eyebrow } from "@/components/shared/eyebrow"
import { DraftBadge } from "@/components/shared/draft-badge"
import { Section } from "@/components/shared/section"
import { Reveal } from "@/components/motion/reveal"
import { founder } from "@/config/content"

/**
 * Section 08 – Meet the Founder.
 * Photo and story are pending (PRD §25). The portrait slot keeps a fixed aspect ratio
 * so swapping in <Image> later causes no layout shift.
 */
export function Founder() {
  return (
    <Section id="founder" tone="surface" aria-labelledby="founder-title" stem={{ leaves: [0.4] }}>
      <Container className="grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="mx-auto w-full max-w-sm">
          <figure className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-organic bg-secondary"
            />
            <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-organic border-2 border-dashed border-secondary-strong/40 bg-muted">
              <div className="flex flex-col items-center gap-3 p-6 text-center text-muted-foreground">
                <UserRoundIcon aria-hidden="true" className="size-16 text-secondary-strong" />
                <span className="text-base">כאן תופיע תמונה אישית ואותנטית של המייסד</span>
              </div>
            </div>
            <figcaption className="sr-only">תמונת המייסד – טרם צורפה</figcaption>
          </figure>
        </Reveal>

        <Reveal index={1} className="flex flex-col gap-6">
          <header className="flex flex-col gap-3">
            <Eyebrow>{founder.eyebrow}</Eyebrow>
            <h2 id="founder-title">{founder.title}</h2>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="text-h4 font-semibold text-ink">{founder.name}</span>
              <span className="text-muted-foreground">{founder.role}</span>
            </p>
          </header>

          {founder.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}

          <blockquote className="border-s-4 border-accent ps-5 text-lead font-medium text-primary-strong">
            {founder.quote}
          </blockquote>

          {founder.draft ? <DraftBadge label="ממתין לסיפור ולתמונה של המייסד" className="self-start" /> : null}
        </Reveal>
      </Container>
    </Section>
  )
}
