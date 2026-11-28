import { Container } from "@/components/shared/container"
import { GardenPhoto } from "@/components/shared/garden-photo"
import { Section } from "@/components/shared/section"
import { Reveal } from "@/components/motion/reveal"
import type { GardenPhotoKey } from "@/config/images"

/**
 * A "quiet moment" between dense sections: one sentence, lots of air (Rams/Krug – one thing at a time).
 * Not a heading – it's a pause in the reading rhythm, so it doesn't add noise to the outline.
 * Optional `photo`: a wide, low strip of garden under the sentence whose edges melt into the page.
 * Keeps a stem segment so the growth line stays continuous.
 */
export function Interlude({ text, photo }: { text: string; photo?: GardenPhotoKey }) {
  return (
    <Section aria-label="רגע שקט" stem={{ leaves: [] }}>
      <Container size="narrow" className="flex flex-col items-center gap-12">
        <Reveal>
          <p className="mx-auto max-w-[22ch] text-center font-heading text-h2 leading-snug font-medium text-primary-strong">
            {text}
          </p>
        </Reveal>
      </Container>
      {photo ? (
        <Container className="mt-12">
          <div className="relative h-36 overflow-hidden rounded-[2rem] [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)] sm:h-48 lg:h-56">
            <GardenPhoto photo={photo} sizes="(min-width: 1152px) 72rem, 100vw" />
          </div>
        </Container>
      ) : null}
    </Section>
  )
}
