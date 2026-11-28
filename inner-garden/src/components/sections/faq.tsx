import { PlusIcon } from "lucide-react"

import { Container } from "@/components/shared/container"
import { DraftBadge } from "@/components/shared/draft-badge"
import { Section } from "@/components/shared/section"
import { SectionHeading } from "@/components/shared/section-heading"
import { Reveal } from "@/components/motion/reveal"
import { faq } from "@/config/content"

/**
 * Section 10 – FAQ.
 * Native <details>/<summary>: keyboard and screen-reader accessible with zero JS,
 * and the answers stay searchable with Ctrl+F.
 */
export function Faq() {
  return (
    <Section id="faq" tone="surface" aria-labelledby="faq-title" stem={{ leaves: [0.5] }}>
      <Container size="narrow" className="flex flex-col gap-10">
        <Reveal className="flex flex-col items-center gap-4">
          <SectionHeading id="faq-title" eyebrow={faq.eyebrow} title={faq.title} align="center" />
          {faq.draft ? <DraftBadge label="תשובות לאישור" /> : null}
        </Reveal>

        <div className="flex flex-col gap-3">
          {faq.items.map((item) => (
            <details
              key={item.q}
              name="faq"
              className="group rounded-2xl border border-border bg-background transition-colors open:border-secondary open:bg-surface open:shadow-soft"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-lead font-semibold text-ink [&::-webkit-details-marker]:hidden">
                <h3 className="text-lead font-semibold">{item.q}</h3>
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-muted text-primary-strong transition-transform duration-300 ease-organic group-open:rotate-45"
                >
                  <PlusIcon className="size-5" />
                </span>
              </summary>
              <p className="px-5 pb-5 text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  )
}
