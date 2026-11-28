import { Container } from "@/components/shared/container"
import { Section } from "@/components/shared/section"
import { SectionHeading } from "@/components/shared/section-heading"
import { Reveal } from "@/components/motion/reveal"
import { journey } from "@/config/content"

/** Section 06 – "לחזור לעצמי", shown as a program in development. */
export function FirstJourney() {
  return (
    <Section id="journey" aria-labelledby="journey-title" stem={{ leaves: [0.2, 0.5, 0.8] }}>
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="journey-title" eyebrow={journey.eyebrow} title={journey.title} lead={journey.lead} />
          <p className="rounded-2xl border border-dashed border-secondary-strong/50 bg-surface p-4 text-base text-muted-foreground">
            {journey.note}
          </p>
        </Reveal>

        {/* A vertical "growth line" – each step is a node on the stem. */}
        <ol className="relative flex flex-col gap-4 ps-10 before:absolute before:inset-y-3 before:start-[0.9rem] before:w-0.5 before:rounded-full before:bg-secondary">
          {journey.steps.map((step, i) => (
            <li key={step.title}>
              <Reveal index={i}>
                <div className="relative rounded-3xl border border-border bg-surface p-6 shadow-soft">
                  <span
                    aria-hidden="true"
                    className="absolute -start-10 top-6 grid size-8 place-items-center rounded-full border-4 border-background bg-primary text-sm font-bold text-primary-foreground"
                  >
                    {i + 1}
                  </span>
                  <h3 className="text-h4">{step.title}</h3>
                  <p className="mt-1 text-muted-foreground">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  )
}
