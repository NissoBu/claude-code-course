import { Container } from "@/components/shared/container"
import { Section } from "@/components/shared/section"
import { SectionHeading } from "@/components/shared/section-heading"
import { breathing } from "@/config/content"

import { BreathingPause } from "./breathing-pause"

/** A quiet, user-started breathing invitation between the feelings and the "what is" sections. */
export function BreathingMoment() {
  return (
    <Section aria-labelledby="breathing-title" stem={{ leaves: [0.5] }}>
      <Container>
        <BreathingPause
          intro={
            <SectionHeading
              id="breathing-title"
              eyebrow={breathing.eyebrow}
              title={breathing.title}
              lead={breathing.lead}
              className="items-center lg:items-start"
            />
          }
        />
      </Container>
    </Section>
  )
}
