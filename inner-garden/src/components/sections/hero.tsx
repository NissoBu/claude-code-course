import { ArrowDownIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Container } from "@/components/shared/container"
import { GardenIllustration } from "@/components/shared/garden-illustration"
import { GrowthStem } from "@/components/shared/growth-stem"
import { OrganicShape } from "@/components/shared/organic-shape"
import { hero } from "@/config/content"
import { joinHref } from "@/config/navigation"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

/** Section 02 – Hero. The only h1 on the page. */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden [view-timeline-name:--stem] [view-timeline-axis:block] [view-timeline-inset:50%]"
    >
      {/* the growth stem starts here as a sprout and runs down the whole page (ADR-013) */}
      <GrowthStem variant="sprout" />
      {/* sits behind the illustration (end side), never behind the headline/CTA */}
      <OrganicShape
        variant="pebble"
        color="muted"
        className="absolute -end-32 -bottom-32 -z-10 size-[30rem] opacity-50"
      />

      <Container
        className="grid items-center gap-12 pt-10 pb-20 md:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pt-20 lg:pb-28"
      >
        <div className="flex flex-col items-start gap-7">
          <p className="inline-flex items-center gap-2.5 rounded-full bg-surface px-4 py-2 text-base font-medium text-secondary-strong shadow-soft">
            <span aria-hidden="true" className="relative flex size-2.5">
              <span className="absolute inset-0 rounded-full bg-accent motion-safe:animate-ping motion-safe:[animation-duration:2.4s] motion-safe:[animation-iteration-count:3]" />
              <span className="relative size-2.5 rounded-full bg-accent" />
            </span>
            {hero.status}
            <span className="hidden sm:inline">· {hero.statusDetail}</span>
          </p>

          <h1 id="hero-title" className="text-display">
            {hero.title}
          </h1>

          <p className="max-w-xl text-lead text-muted-foreground">{hero.lead}</p>

          <p className="text-h4 font-semibold text-primary-strong">{siteConfig.slogan}</p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <a href={joinHref} className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}>
              {siteConfig.cta.primary}
            </a>
            <a href="#about" className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "w-full sm:w-auto")}>
              {siteConfig.cta.secondary}
              <ArrowDownIcon aria-hidden="true" className="motion-safe:animate-bounce motion-safe:[animation-iteration-count:2]" />
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <GardenIllustration />
        </div>
      </Container>
    </section>
  )
}
