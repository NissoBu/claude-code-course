import Link from "next/link"

import { Container } from "@/components/shared/container"
import { DraftBadge } from "@/components/shared/draft-badge"

type LegalPageProps = {
  title: string
  intro: string
  /** Topics the final text must cover – shown until approved content replaces them. */
  outline: readonly string[]
}

/**
 * Shared shell for /privacy and /accessibility.
 * Final legal text is pending (PRD §20, §16) – this renders an explicit placeholder,
 * never invented legal commitments.
 */
export function LegalPage({ title, intro, outline }: LegalPageProps) {
  return (
    <main id="main" className="flex-1">
      <Container size="narrow" className="section-y flex flex-col gap-8">
        <div className="flex flex-col items-start gap-4">
          <DraftBadge label="נוסח סופי נדרש לפני פרסום" />
          <h1>{title}</h1>
          <p className="text-lead text-muted-foreground">{intro}</p>
        </div>
        <section aria-labelledby="outline-title" className="rounded-3xl border border-dashed border-border bg-surface p-6 md:p-8">
          <h2 id="outline-title" className="text-h4">
            נושאים שהנוסח הסופי יכסה
          </h2>
          <ul className="mt-4 list-disc space-y-2 ps-6">
            {outline.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <Link href="/" className="inline-flex min-h-11 items-center self-start font-medium text-primary-strong underline underline-offset-4">
          חזרה לדף הבית
        </Link>
      </Container>
    </main>
  )
}
