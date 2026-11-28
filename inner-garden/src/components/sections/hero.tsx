import { ArrowDownIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Container } from "@/components/shared/container"
import { GardenIllustration } from "@/components/shared/garden-illustration"
import { GrowthStem } from "@/components/shared/growth-stem"
import { EarthStrata, GrassLine, LightDapple } from "@/components/shared/nature"
import { hero } from "@/config/content"
import { joinHref } from "@/config/navigation"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

const dawn = (i: number) => ({ "--dawn-index": i }) as React.CSSProperties

/**
 * Section 02 – Hero. The only h1 on the page.
 * ADR-015: a calm focal message bathed in soft morning light – no pulsing or bouncing
 * elements. The PRD's two CTAs stay (one filled, one quiet), because calm ≠ directionless.
 */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      // overflow-clip (not -hidden): clips the same, but doesn't become a scroll container –
      // otherwise the grass's view timeline would track the (never-scrolling) hero, not the page
      className="bg-sunrise relative isolate overflow-clip [view-timeline-name:--stem] [view-timeline-axis:block] [view-timeline-inset:50%]"
    >
      {/* ☀️ light through leaves, on the illustration side – away from the text (ADR-018) */}
      <LightDapple className="inset-y-0 end-0 -z-10 w-full lg:w-[55%]" />
      {/* 🌱🌍 meadow edge: grass rooted in soft soil strata along the bottom of the hero */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10">
        <GrassLine className="h-16 sm:h-20" />
        <EarthStrata className="-mt-1 h-6" />
      </div>
      {/* the growth stem starts here as a sprout and runs down the whole page (ADR-013) */}
      <GrowthStem variant="sprout" />

      <Container className="grid items-center gap-14 pt-16 pb-24 md:pt-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:pt-32 lg:pb-36">
        <div className="flex flex-col items-start gap-8">
          <p
            className="dawn-in inline-flex items-center gap-2.5 rounded-full border border-border px-4 py-1.5 text-base font-medium text-secondary-strong"
            style={dawn(0)}
          >
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            {hero.status}
            <span className="hidden sm:inline">· {hero.statusDetail}</span>
          </p>

          <h1 id="hero-title" className="dawn-in text-display" style={dawn(1)}>
            {hero.title}
          </h1>

          <p className="dawn-in max-w-xl text-lead text-muted-foreground" style={dawn(2)}>
            {hero.lead}
          </p>

          <p className="dawn-in font-heading text-h4 font-medium text-primary" style={dawn(3)}>
            {siteConfig.slogan}
          </p>

          <div
            className="dawn-in flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row sm:items-center sm:gap-5"
            style={dawn(4)}
          >
            <a href={joinHref} className={cn(buttonVariants({ variant: "accent", size: "lg" }), "w-full sm:w-auto")}>
              {siteConfig.cta.primary}
            </a>
            <a href="#about" className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "w-full sm:w-auto")}>
              {siteConfig.cta.secondary}
              <ArrowDownIcon aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="dawn-in mx-auto w-full max-w-sm lg:max-w-md" style={dawn(2)}>
          <GardenIllustration />
        </div>
      </Container>
    </section>
  )
}
