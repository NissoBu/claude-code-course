import { HandHeartIcon, LeafIcon, SearchIcon, SunIcon } from "lucide-react"

import { Container } from "@/components/shared/container"
import { OrganicShape } from "@/components/shared/organic-shape"
import { Section } from "@/components/shared/section"
import { Reveal } from "@/components/motion/reveal"
import { Stagger } from "@/components/motion/stagger"
import { philosophy } from "@/config/content"

const icons = [HandHeartIcon, LeafIcon, SunIcon, SearchIcon] as const

/** Section 07 – four principles, on the brand's primary green. */
export function Philosophy() {
  return (
    <Section id="philosophy" tone="primary" aria-labelledby="philosophy-title" className="overflow-hidden">
      <OrganicShape variant="leaf" color="secondary" className="absolute -start-24 -bottom-24 size-96 opacity-20" />
      <Container className="relative flex flex-col gap-12">
        <Reveal>
          <header className="flex max-w-3xl flex-col gap-4">
            <p className="flex items-center gap-2 text-base font-semibold tracking-wide text-primary-foreground">
              <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-secondary" />
              {philosophy.eyebrow}
            </p>
            <h2 id="philosophy-title">{philosophy.title}</h2>
          </header>
        </Reveal>

        <Stagger className="grid gap-5 sm:grid-cols-2" itemClassName="h-full">
          {philosophy.principles.map((p, i) => {
            const Icon = icons[i] ?? LeafIcon
            return (
              <div
                key={p.title}
                className="flex h-full gap-5 rounded-3xl bg-primary-strong/60 p-6 ring-1 ring-surface/15 transition-colors duration-300 hover:bg-primary-strong md:p-8"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-secondary text-ink">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-h4">{p.title}</h3>
                  <p className="text-primary-foreground/90">{p.body}</p>
                </div>
              </div>
            )
          })}
        </Stagger>
      </Container>
    </Section>
  )
}
