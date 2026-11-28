import { CompassIcon, KeyRoundIcon, MessagesSquareIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Container } from "@/components/shared/container"
import { Section } from "@/components/shared/section"
import { SectionHeading } from "@/components/shared/section-heading"
import { Reveal } from "@/components/motion/reveal"
import { Stagger } from "@/components/motion/stagger"
import { founding } from "@/config/content"
import { joinHref } from "@/config/navigation"
import { siteConfig } from "@/config/site"

const icons = [KeyRoundIcon, CompassIcon, MessagesSquareIcon] as const

/** Section 09 – the founding-members invitation and its three benefits. */
export function FoundingMembers() {
  return (
    <Section id="founding" aria-labelledby="founding-title" stem={{ leaves: [0.3, 0.7] }}>
      {/* no outer panel: box-in-box broke the page's flow (design review, ADR-019) */}
      <Container>
        <div className="flex flex-col gap-12">
          <Reveal>
            <SectionHeading
              id="founding-title"
              eyebrow={founding.eyebrow}
              title={founding.title}
              lead={founding.lead}
              align="center"
            />
          </Reveal>

          {/* 3 columns only from lg – at tablet width they get too narrow and headings break */}
          <Stagger className="mx-auto grid w-full max-w-xl gap-5 lg:max-w-none lg:grid-cols-3" itemClassName="h-full">
            {founding.benefits.map((b, i) => {
              const Icon = icons[i] ?? KeyRoundIcon
              return (
                <div key={b.title} className="squircle flex h-full flex-col items-center gap-3 rounded-3xl bg-surface p-7 text-center shadow-soft [--squircle-radius:2.5rem]">
                  <span className="grid size-14 place-items-center rounded-full bg-accent text-ink">
                    <Icon aria-hidden="true" className="size-7" />
                  </span>
                  <h3 className="text-h4">{b.title}</h3>
                  <p className="text-muted-foreground">{b.body}</p>
                </div>
              )
            })}
          </Stagger>

          <Reveal className="flex justify-center">
            <a href={joinHref} className={buttonVariants({ variant: "accent", size: "lg" })}>
              {siteConfig.cta.primary}
            </a>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
