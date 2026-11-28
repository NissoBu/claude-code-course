import { HandHeartIcon, LeafIcon, SearchIcon, SunIcon } from "lucide-react"

import { Container } from "@/components/shared/container"
import { Eyebrow } from "@/components/shared/eyebrow"
import { Section } from "@/components/shared/section"
import { Reveal } from "@/components/motion/reveal"
import { Stagger } from "@/components/motion/stagger"
import { philosophy } from "@/config/content"

const icons = [HandHeartIcon, LeafIcon, SunIcon, SearchIcon] as const

/**
 * Section 07 – four principles, on the brand's primary green.
 * Flow (design review, ADR-019): the green no longer starts and ends with a hard edge – the
 * section's own background fades in from the section above (background) and out into the one
 * below (founder, surface) within its padding (6rem < section-y's 6.25rem minimum, so text never
 * sits on the fade). The principles are open text, not boxes; the decorative blob is gone.
 */
export function Philosophy() {
  return (
    <Section
      id="philosophy"
      tone="primary"
      aria-labelledby="philosophy-title"
      // bg-transparent replaces the tone's bg-primary (same cn group): at fractional y positions the
      // green colour layer bled through the gradient's half-covered edge row as a 1px line
      className="bg-transparent bg-[linear-gradient(180deg,var(--color-background)_0,var(--color-primary)_6rem,var(--color-primary)_calc(100%-6rem),var(--color-surface)_100%)]"
      stem={{ leaves: [0.45] }}
    >
      <Container className="relative flex flex-col gap-12">
        <Reveal>
          <header className="flex max-w-3xl flex-col gap-4">
            <Eyebrow tone="onPrimary">{philosophy.eyebrow}</Eyebrow>
            <h2 id="philosophy-title">{philosophy.title}</h2>
          </header>
        </Reveal>

        <Stagger className="grid gap-x-16 gap-y-10 sm:grid-cols-2" itemClassName="h-full">
          {philosophy.principles.map((p, i) => {
            const Icon = icons[i] ?? LeafIcon
            return (
              <div key={p.title} className="flex h-full gap-5">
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
