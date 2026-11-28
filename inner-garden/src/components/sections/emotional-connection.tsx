import { Container } from "@/components/shared/container"
import { DraftBadge } from "@/components/shared/draft-badge"
import { Section } from "@/components/shared/section"
import { SectionHeading } from "@/components/shared/section-heading"
import { Reveal } from "@/components/motion/reveal"
import { Stagger } from "@/components/motion/stagger"
import { emotional } from "@/config/content"

/** Section 03 – recognition, never fear or judgement (PRD §9). */
export function EmotionalConnection() {
  return (
    <Section tone="surface" aria-labelledby="feelings-title" stem={{ leaves: [0.3, 0.7] }}>
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading id="feelings-title" title={emotional.title} lead={emotional.lead} align="center" />
        </Reveal>

        {/* 5 items: flex-wrap + center keeps the last row balanced instead of leaving a hole */}
        <Stagger
          className="flex flex-wrap justify-center gap-4"
          itemClassName="w-full sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
        >
          {emotional.feelings.map((f, i) => (
            <div
              key={f.title}
              className="squircle flex h-full flex-col gap-2 rounded-3xl border border-border bg-background p-6 [--squircle-radius:2.5rem]"
            >
              <span aria-hidden="true" className="text-h4 font-bold text-accent-strong">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-h4">{f.title}</h3>
              <p className="text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </Stagger>

        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
          <p className="text-lead font-medium text-primary-strong">{emotional.closing}</p>
          {emotional.draft ? <DraftBadge label="ניסוח ראשוני" /> : null}
        </Reveal>
      </Container>
    </Section>
  )
}
