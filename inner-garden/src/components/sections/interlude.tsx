import { Container } from "@/components/shared/container"
import { Section } from "@/components/shared/section"
import { Reveal } from "@/components/motion/reveal"

/**
 * A "quiet moment" between dense sections: one sentence, lots of air (Rams/Krug – one thing at a time).
 * Not a heading – it's a pause in the reading rhythm, so it doesn't add noise to the outline.
 * Keeps a stem segment so the growth line stays continuous.
 */
export function Interlude({ text }: { text: string }) {
  return (
    <Section aria-label="רגע שקט" stem={{ leaves: [] }}>
      <Container size="narrow">
        <Reveal>
          <p className="mx-auto max-w-[22ch] text-center font-heading text-h2 leading-snug font-medium text-primary-strong">
            {text}
          </p>
        </Reveal>
      </Container>
    </Section>
  )
}
