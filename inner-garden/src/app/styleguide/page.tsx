import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowLeftIcon, BookOpenIcon, FootprintsIcon, SproutIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Container } from "@/components/shared/container"
import { DraftBadge } from "@/components/shared/draft-badge"
import { OrganicShape } from "@/components/shared/organic-shape"
import { Section } from "@/components/shared/section"
import { SectionHeading } from "@/components/shared/section-heading"
import { Reveal } from "@/components/motion/reveal"
import { Stagger } from "@/components/motion/stagger"

/** Internal design-system preview. Development only – returns 404 in production. */
export const metadata: Metadata = {
  title: "מערכת עיצוב",
  robots: { index: false, follow: false },
}

/** Ratios measured with the WCAG 2.x formula (see docs/decisions.md). */
const swatches = [
  { name: "Primary · moss", token: "bg-primary", hex: "#3B624B", note: "טקסט לבן 6.92 · על רקע 6.43" },
  { name: "Primary strong", token: "bg-primary-strong", hex: "#2E4E3B", note: "טקסט · 8.60" },
  { name: "Accent · sunrise", token: "bg-accent", hex: "#D98A4E", note: "הילה/קישוט בלבד · לבן נכשל (2.73)" },
  { name: "Accent strong · CTA", token: "bg-accent-strong", hex: "#A5582B", note: "כפתור ראשי · לבן 5.21 · Lc 81" },
  { name: "Accent deep · hover", token: "bg-accent-deep", hex: "#8F4A22", note: "ריחוף על הכפתור · לבן 6.62" },
  { name: "Secondary · sage", token: "bg-secondary", hex: "#A8B99A", note: "קישוט בלבד" },
  { name: "Secondary strong", token: "bg-secondary-strong", hex: "#4F6150", note: "טקסט · 6.18" },
  { name: "Background · linen", token: "bg-background", hex: "#FAF6F0", note: "רקע הדף (+ גוון 'יום בגן' 12%)" },
  { name: "Surface · warm white", token: "bg-surface", hex: "#FFFDF9", note: "כרטיסים, שדות – לא משתנה בגלילה" },
  { name: "Muted · mist", token: "bg-muted", hex: "#F1F4EE", note: "אזורים וכרטיסים רכים" },
  { name: "Clay", token: "bg-clay", hex: "#EFECE6", note: "כרטיסים רכים" },
  { name: "Foreground", token: "bg-foreground", hex: "#242E26", note: "טקסט גוף · 13.06 · Lc 96" },
  { name: "Ink", token: "bg-ink", hex: "#1B231D", note: "כותרות · 14.95" },
  { name: "Muted foreground", token: "bg-muted-foreground", hex: "#566358", note: "טקסט משני · 5.87 · Lc 76" },
  { name: "Input border", token: "bg-input", hex: "#858F82", note: "מסגרת שדות · 3.12 (UI ≥3)" },
] as const

const typeScale = [
  { label: "Display", className: "text-display font-bold text-ink", sample: "לגלות. לשחק. לצמוח." },
  { label: "H1", className: "text-h1 font-bold text-ink", sample: "לכל אחד מאיתנו יש עוד מקום לצמוח." },
  { label: "H2", className: "text-h2 font-bold text-ink", sample: "מתי בפעם האחרונה עצרת להקשיב לעצמך?" },
  { label: "H3", className: "text-h3 font-semibold text-ink", sample: "לחזור לעצמי" },
  { label: "H4", className: "text-h4 font-semibold text-ink", sample: "אתגרי צמיחה" },
  { label: "Lead", className: "text-lead text-muted-foreground", sample: "מרחב להתפתחות אישית, גילוי עצמי וצמיחה משותפת." },
  {
    label: "Body",
    className: "text-body",
    sample:
      "גן פנימי הוא מרחב לטיפוח, הזנה וצמיחה פנימית – וגם גן משחקים של סקרנות, חקירה, התנסות וגילוי. בקצב שלך, בדרך שלך. Inner Garden.",
  },
] as const

const features = [
  { icon: FootprintsIcon, title: "מסלולי התפתחות", body: "תהליכים מובנים המשלבים למידה, התנסות והתבוננות." },
  { icon: SproutIcon, title: "אתגרי צמיחה", body: "תרגולים מעשיים שמתרגמים תובנות לחיי היום־יום." },
  { icon: BookOpenIcon, title: "יומן מסע אישי", body: "מרחב לכתיבה, התבוננות ומעקב אחר התקדמות." },
] as const

export default function StyleguidePage() {
  if (process.env.NODE_ENV === "production") notFound()

  return (
    <main id="main" className="flex-1">
        <Section>
          <Container className="flex flex-col gap-4">
            <SectionHeading
              as="h1"
              eyebrow="Inner Garden · Design System"
              title="מערכת העיצוב של גן פנימי"
              lead="תצוגה פנימית לבדיקת טוקנים, טיפוגרפיה ורכיבים. לא מוצגת בסביבת Production."
            />
            <p>
              <DraftBadge label="כותרות Frank Ruhl Libre · גוף Assistant" />
            </p>
          </Container>
        </Section>

        {/* Colors */}
        <Section tone="surface" aria-labelledby="sg-colors">
          <Container className="flex flex-col gap-10">
            <SectionHeading id="sg-colors" title="צבעים" lead="כיוון ״גן בזריחה״. יחס ניגודיות WCAG 2.2 מול רקע הדף (סף לטקסט רגיל: 4.5), ו-APCA לעיון." />
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {swatches.map((s) => (
                <li key={s.name} className="flex items-center gap-4 rounded-2xl border border-border p-3">
                  <span className={`size-16 shrink-0 rounded-xl ring-1 ring-ink/10 ${s.token}`} aria-hidden="true" />
                  <span className="flex flex-col">
                    <span className="font-semibold text-ink">{s.name}</span>
                    <span dir="ltr" className="text-start font-mono text-base text-muted-foreground">
                      {s.hex}
                    </span>
                    <span className="text-base text-muted-foreground">{s.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Container>
        </Section>

        {/* Typography */}
        <Section aria-labelledby="sg-type">
          <Container className="flex flex-col gap-10">
            <SectionHeading id="sg-type" title="טיפוגרפיה" lead="סולם זורם עם clamp(). טקסט גוף 18–20px, גובה שורה 1.7." />
            <dl className="flex flex-col gap-8">
              {typeScale.map((t) => (
                <div key={t.label} className="grid gap-2 border-b border-border pb-6 md:grid-cols-[8rem_1fr] md:gap-8">
                  <dt className="text-base font-medium text-muted-foreground">{t.label}</dt>
                  <dd className={t.className}>{t.sample}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </Section>

        {/* Buttons */}
        <Section tone="surface" aria-labelledby="sg-buttons">
          <Container className="flex flex-col gap-10">
            <SectionHeading id="sg-buttons" title="כפתורים" lead="אזור לחיצה של 44px לפחות. נסו לנווט עם Tab." />
            <div className="flex flex-wrap items-center gap-4">
              <Button>הצטרפו לקבוצת המייסדים</Button>
              <Button variant="accent">אני רוצה לצמוח יחד</Button>
              <Button variant="secondary">גלו את גן פנימי</Button>
              <Button variant="outline">קריאה משנית</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">קישור טקסט</Button>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="sm">קטן</Button>
              <Button size="lg">
                גדול
                <ArrowLeftIcon aria-hidden="true" />
              </Button>
              <Button disabled>מושבת</Button>
              <Button size="icon" variant="outline" aria-label="המשך">
                <ArrowLeftIcon aria-hidden="true" />
              </Button>
            </div>
          </Container>
        </Section>

        {/* Cards + motion */}
        <Section tone="muted" aria-labelledby="sg-cards">
          <Container className="flex flex-col gap-10">
            <SectionHeading
              id="sg-cards"
              title="כרטיסים ותנועה"
              lead="הכרטיסים מופיעים בהדרגה בגלילה (Stagger). עם prefers-reduced-motion הם פשוט מוצגים."
            />
            <Stagger className="grid gap-6 md:grid-cols-3" itemClassName="h-full">
              {features.map((f) => (
                <Card
                  key={f.title}
                  className="h-full transition-[transform,box-shadow] duration-500 ease-organic hover:-translate-y-1 hover:shadow-lift"
                >
                  <CardHeader className="gap-4">
                    <span className="grid size-14 place-items-center rounded-organic bg-secondary/50 text-primary-strong">
                      <f.icon aria-hidden="true" className="size-7" />
                    </span>
                    <CardTitle>{f.title}</CardTitle>
                    <CardDescription>{f.body}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </Stagger>
            <Reveal className="relative overflow-hidden rounded-organic bg-primary p-8 text-primary-foreground md:p-12">
              <OrganicShape variant="leaf" color="secondary" className="absolute -end-10 -bottom-12 size-56 opacity-40" />
              <p className="relative max-w-xl text-h3 font-semibold">צומחים יחד, בלי לחץ ובלי השוואה.</p>
            </Reveal>
          </Container>
        </Section>

        {/* Form fields (visual only) */}
        <Section tone="surface" aria-labelledby="sg-forms">
          <Container size="narrow" className="flex flex-col gap-10">
            <SectionHeading id="sg-forms" title="שדות טופס" lead="תצוגה בלבד. הטופס הפעיל ייבנה בשלב 05." />
            <form className="flex flex-col gap-6" aria-label="דוגמת שדות" action="#">
              <div className="flex flex-col gap-2">
                <Label htmlFor="sg-name">
                  שם מלא <span className="text-destructive" aria-hidden="true">*</span>
                </Label>
                <Input id="sg-name" name="fullName" autoComplete="name" required aria-required="true" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="sg-email">
                  דוא״ל <span className="text-destructive" aria-hidden="true">*</span>
                </Label>
                <Input
                  id="sg-email"
                  type="email"
                  dir="ltr"
                  className="text-start"
                  defaultValue="not-an-email"
                  aria-invalid="true"
                  aria-describedby="sg-email-error"
                />
                <p id="sg-email-error" className="text-base font-medium text-destructive">
                  נא להזין כתובת דוא״ל תקינה.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="sg-phone">
                  טלפון <span className="font-normal text-muted-foreground">(לא חובה)</span>
                </Label>
                <Input id="sg-phone" type="tel" dir="ltr" className="text-start" autoComplete="tel" />
              </div>
              <Label className="items-start gap-3 font-normal">
                <Checkbox className="mt-0.5" />
                אני מסכים/ה לעיבוד הפרטים לצורך קבלת הזמנה להצטרפות.
              </Label>
              <Button type="button" variant="accent" size="lg" className="self-start">
                אני רוצה לצמוח יחד
              </Button>
            </form>
          </Container>
        </Section>
    </main>
  )
}
