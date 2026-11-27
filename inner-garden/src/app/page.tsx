import { buttonVariants } from "@/components/ui/button"
import { Container } from "@/components/shared/container"
import { DraftBadge } from "@/components/shared/draft-badge"
import { Logo } from "@/components/shared/logo"
import { OrganicShape } from "@/components/shared/organic-shape"
import { siteConfig } from "@/config/site"

/**
 * Temporary home page (end of Phase 02): verifies RTL, typography and tokens.
 * The real landing sections replace this in Phase 03.
 */
export default function HomePage() {
  return (
    <main id="main" className="relative isolate flex flex-1 items-center overflow-hidden">
      <OrganicShape
        variant="seed"
        color="secondary"
        className="absolute -end-24 -top-24 -z-10 size-80 opacity-50 sm:size-[28rem]"
      />
      <OrganicShape
        variant="pebble"
        color="accent"
        className="absolute -bottom-20 -start-16 -z-10 size-60 opacity-30 sm:size-80"
      />

      <Container size="narrow" className="section-y flex flex-col items-start gap-8">
        <Logo />
        <p className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-1.5 text-base font-medium text-secondary-strong">
          <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
          {siteConfig.status}
        </p>
        <h1 className="text-display">לכל אחד מאיתנו יש עוד מקום לצמוח.</h1>
        <p className="max-w-2xl text-lead text-muted-foreground">{siteConfig.description}</p>
        <p className="text-h4 font-semibold text-primary-strong">{siteConfig.slogan}</p>

        <div className="flex flex-wrap items-center gap-4">
          {process.env.NODE_ENV !== "production" ? (
            <a href="/styleguide" className={buttonVariants({ size: "lg" })}>
              למערכת העיצוב
            </a>
          ) : null}
          <DraftBadge label="דף זמני – אזורי הדף ייבנו בשלב 03" />
        </div>
      </Container>
    </main>
  )
}
