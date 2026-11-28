import { ArrowDownIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Container } from "@/components/shared/container"
import { GardenPhoto } from "@/components/shared/garden-photo"
import { GrowthStem } from "@/components/shared/growth-stem"
import { EarthStrata, GrassLine } from "@/components/shared/nature"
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
      className="relative isolate overflow-clip bg-background [view-timeline-name:--stem] [view-timeline-axis:block] [view-timeline-inset:50%]"
    >
      {/* 1. the garden photograph (LCP element – eager). Desktop: its lower edge dissolves into the
             page like the other photos, instead of cutting the rock in a hard line (ADR-019). */}
      <GardenPhoto
        photo="hero"
        sizes="100vw"
        priority
        className="-z-30 [mask-image:linear-gradient(to_bottom,black_calc(100%-5rem),transparent)] lg:[mask-image:linear-gradient(to_bottom,black_76%,transparent)]"
      />
      {/* 2. linen scrim. Desktop: near-opaque behind the text column (start side, right in RTL),
             opening toward the garden on the end side.
             Below lg the text spans the full width, so the scrim runs top→bottom instead: solid
             behind the text, then the garden opens up under the buttons (a 15rem "window" from the
             extra bottom padding) – the photo is no longer lost on phones (design review, ADR-019).
             Text contrast is verified on real pixels (ADR-017). */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[linear-gradient(to_bottom,var(--brand-background)_0,var(--brand-background)_calc(100%-16rem),color-mix(in_oklab,var(--brand-background)_55%,transparent)_calc(100%-8rem),color-mix(in_oklab,var(--brand-background)_15%,transparent)_100%)] lg:bg-[linear-gradient(to_left,var(--brand-background)_0%,var(--brand-background)_38%,color-mix(in_oklab,var(--brand-background)_80%,transparent)_48%,color-mix(in_oklab,var(--brand-background)_15%,transparent)_66%,transparent_100%)]"
      />
      {/* 3. sunrise glow on top of everything */}
      <div aria-hidden="true" className="sunrise-glow absolute inset-0 -z-10" />
      {/* 🌱🌍 meadow edge (desktop only – on phones the photographed garden is the ground), on the
          text side; it fades out before the photographed
          ferns (drawn grass over real grass reads as a collage) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 hidden lg:block lg:[mask-image:linear-gradient(to_left,black_38%,transparent_62%)]"
      >
        <GrassLine className="h-16 opacity-70 sm:h-20" />
        <EarthStrata className="-mt-1 h-6" />
      </div>
      {/* the growth stem starts here as a sprout and runs down the whole page (ADR-013) */}
      <GrowthStem variant="sprout" />

      <Container className="grid items-center gap-14 pt-16 pb-60 md:pt-24 lg:min-h-[78vh] lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:pt-32 lg:pb-36">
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

        {/* the end column stays open – the photographed garden lives there */}
      </Container>
    </section>
  )
}
