import { Container } from "@/components/shared/container"
import { DraftBadge } from "@/components/shared/draft-badge"
import { Logo } from "@/components/shared/logo"
import { EarthStrata, GrassLine } from "@/components/shared/nature"
import { mainNav } from "@/config/navigation"
import { siteConfig } from "@/config/site"

const legal = [
  { label: "מדיניות פרטיות", href: "/privacy" },
  { label: "הצהרת נגישות", href: "/accessibility" },
] as const

/** Copyright year, fixed at build time (Cache Components forbids `new Date()` during prerender). */
async function CopyrightYear() {
  "use cache"
  return new Date().getFullYear()
}

/** Section 12 – Footer. Contact details stay marked until verified (PRD §9). */
export function Footer() {
  return (
    // 🌍 the page "lands" on warm earth: meadow edge + soil strata, then an earth-toned ground (ADR-018)
    <footer className="relative bg-[linear-gradient(180deg,#f1eadf,#eee6d9)]">
      <div aria-hidden="true" className="absolute inset-x-0 -top-16 sm:-top-20">
        <GrassLine className="h-16 sm:h-20" count={100} />
      </div>
      <EarthStrata className="h-6" />
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <Logo />
          <p className="text-lead font-semibold text-primary-strong">{siteConfig.slogan}</p>
          <p className="max-w-sm text-base text-muted-foreground">
            גן פנימי הוא מרחב להתפתחות אישית ואינו מהווה תחליף לטיפול רפואי או נפשי.
          </p>
        </div>

        <nav aria-label="ניווט בתחתית הדף">
          <h2 className="mb-3 text-base font-bold">ניווט</h2>
          <ul className="flex flex-col">
            {mainNav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-flex min-h-11 min-w-11 items-center text-base hover:text-primary-strong hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-6">
          <div>
            <h2 className="mb-3 text-base font-bold">יצירת קשר</h2>
            <p className="text-base">
              {siteConfig.contact.email.draft ? <DraftBadge label="פרטי קשר ממתינים לאימות" /> : siteConfig.contact.email.value}
            </p>
          </div>
          <ul className="flex flex-col">
            {legal.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-11 min-w-11 items-center text-base hover:text-primary-strong hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-border">
        <Container className="py-5 text-sm text-muted-foreground">
          © <CopyrightYear /> {siteConfig.name}. כל הזכויות שמורות.
        </Container>
      </div>
    </footer>
  )
}
