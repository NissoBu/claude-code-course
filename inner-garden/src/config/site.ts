/**
 * Central site content and identity.
 * Fields marked `draft: true` are placeholders awaiting approval (PRD §25)
 * and must not ship as final content.
 */

export type DraftText = {
  value: string
  draft: boolean
}

export const siteConfig = {
  name: "גן פנימי",
  nameEn: "Inner Garden",
  slogan: "לגלות. לשחק. לצמוח.",
  description:
    "גן פנימי – מרחב להתפתחות אישית, גילוי עצמי וצמיחה משותפת. בקצב שלכם, בדרך שלכם.",
  status: "המיזם בשלבי הקמה",

  /** Canonical domain – not yet chosen (PRD §25). */
  url: { value: "https://example.com", draft: true } satisfies DraftText,

  contact: {
    email: { value: "[טיוטה] כתובת דוא״ל לאישור", draft: true } satisfies DraftText,
  },

  cta: {
    primary: "הצטרפו לקבוצת המייסדים",
    secondary: "גלו את גן פנימי",
    submit: "אני רוצה לצמוח יחד",
  },
} as const

export type SiteConfig = typeof siteConfig
