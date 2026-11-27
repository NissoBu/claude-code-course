# גן פנימי · Inner Garden

**לגלות. לשחק. לצמוח.**

דף נחיתה בעברית (RTL) לגיוס קבוצת המייסדים של גן פנימי. מקור הדרישות: ה-PRD (גרסה 1.0).

**סטטוס:**
- ✅ Phase 01 – Foundation
- ✅ Phase 02 – Design System
- ✅ Phase 03 – Landing Page
  - כל 12 האזורים בנויים.
  - הטופס הוא ממשק בלבד.
- ⏳ Phase 04 – Motion
- ⏳ Phase 05 – Lead Integration

**תוכן:** כל הטקסטים נמצאים ב-`src/config/content.ts`.

## Stack

- Next.js 16 (App Router) ו-TypeScript strict.
- Tailwind CSS 4.
- shadcn/ui: Base UI במצב RTL.
- Motion ו-Lucide React.
- אין מסד נתונים.

## פקודות

אם `pnpm` לא זמין ב-PATH, מריצים `corepack pnpm` במקומו. פרטים ב-[docs/decisions.md](docs/decisions.md), ADR-001.

```bash
pnpm install        # התקנת תלויות
pnpm dev            # שרת פיתוח: http://localhost:3000
pnpm build          # build ל-production
pnpm lint           # ESLint
pnpm typecheck      # tsc --noEmit
```

בסביבת פיתוח, מערכת העיצוב זמינה בכתובת `/styleguide`.

## מבנה

```text
src/
├── app/                 # layout (lang="he" dir="rtl"), דף הבית, styleguide
├── components/
│   ├── ui/              # רכיבי shadcn מותאמים למותג
│   ├── layout/          # Header, MobileNav
│   ├── shared/          # Container, Section, SectionHeading, Logo, DraftBadge, OrganicShape
│   ├── motion/          # Reveal, Stagger
│   ├── sections/        # אזורי הדף (Phase 03)
│   └── forms/           # טופס לידים (Phase 05)
├── config/              # site.ts (תוכן וזהות), navigation.ts
└── lib/                 # utils, validation, analytics, integrations
docs/decisions.md        # החלטות ארכיטקטורה
```

## כללי עבודה

- **צבעים:** רק טוקנים מ-`globals.css`. `accent` ו-`secondary` הבהירים לא משמשים לטקסט. לטקסט משתמשים בגרסאות `*-strong`.
- **כיוון:** רק logical properties (`ms/me/ps/pe/start/end`), בלי `left/right`.
- **תוכן זמני:** מסומן ב-`draft: true` או ב-`<DraftBadge>`.
- **משתני סביבה:** בצד השרת בלבד (ראו `.env.example`). אסור להוסיף להם `NEXT_PUBLIC_`.
