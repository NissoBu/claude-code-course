import { Container } from "@/components/shared/container"
import { Eyebrow } from "@/components/shared/eyebrow"
import { ArchPhoto } from "@/components/shared/arch-photo"
import { Section } from "@/components/shared/section"
import { LeadFormPreview } from "@/components/forms/lead-form-preview"
import { Reveal } from "@/components/motion/reveal"
import { join } from "@/config/content"

/**
 * Section 11 – Lead Capture. Calm by design: no looping motion near the form (PRD §11).
 */
export function LeadCapture() {
  return (
    <Section id="join" tone="muted" aria-labelledby="join-title" stem={{ variant: "bloom", leaves: [0.35] }}>
      <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="flex flex-col gap-5">
          <Eyebrow>{join.eyebrow}</Eyebrow>
          <h2 id="join-title">{join.title}</h2>
          <p className="text-lead text-muted-foreground">{join.lead}</p>
          {/* dew on moss – a still, close detail beside the form (no motion near the form) */}
          <ArchPhoto photo="dew" sizes="20rem" className="mt-4 hidden max-w-[18rem] lg:block" />
        </div>

        <Reveal className="rounded-[2rem] border border-border bg-surface p-6 shadow-soft sm:p-10">
          <LeadFormPreview />
        </Reveal>
      </Container>
    </Section>
  )
}
