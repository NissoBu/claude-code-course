# החלטות ארכיטקטורה – גן פנימי

מסמך זה מתעד החלטות שאינן מוגדרות במפורש ב-PRD (סעיף 24.13 ו-24.16).

---

## ADR-001 – מנהל חבילות: pnpm דרך corepack

- **החלטה:** pnpm 12, מוצמד ב-`packageManager` שב-`package.json`.
- **רקע:** pnpm לא היה מותקן, ו-`corepack enable` נכשל בגלל הרשאות (EPERM על `C:\Program Files\nodejs`).
- **איך מריצים:** `corepack pnpm <cmd>`. אפשר גם להריץ פעם אחת, כמנהל, `corepack enable pnpm`, ואז להשתמש ב-`pnpm` רגיל.
- **pnpm-workspace.yaml:** ב-pnpm 12 סקריפטי build חסומים כברירת מחדל. `sharp` ו-`unrs-resolver` מסומנים `false`, ובשלב 06 (אופטימיזציית תמונות) נבדוק אם צריך לאפשר את `sharp`.

## ADR-002 – shadcn/ui על Base UI במצב RTL

- **החלטה:** shadcn 4, style `base-nova` (Base UI במקום Radix), עם `"rtl": true` ב-`components.json`.
- **הסיבה:** במצב RTL ה-CLI מייצר logical properties (`ps/pe/start/end`).
- **חריג:** ב-`sheet.tsx` הפרמטר `side` הוא קצה מסך פיזי, ולכן נשארו שם `left/right` פיזיים בכוונה. הוסרו ההיפוכים מסוג `rtl:` שה-CLI הוסיף, כי הם היו הופכים את כיוון ההחלקה.
- **`cn`:** חבילה רשמית של shadcn (`github.com/shadcn-ui/cn`). מחליפה את clsx + tailwind-merge.

## ADR-003 – צבעים: גרסאות "strong" לטקסט

צבעי ה-PRD נבדקו לפי נוסחת הניגודיות של WCAG 2.x.

| זוג | יחס | תוצאה |
|---|---|---|
| Foreground על Background | 10.92 | AA |
| Primary על Background | 5.29 | AA |
| לבן על Primary | 5.87 | AA |
| Accent `#C98B6B` על Background | 2.56 | **נכשל** |
| Secondary `#A8B99A` על Background | 1.88 | **נכשל** |
| Foreground על Accent | 4.26 | נכשל לטקסט רגיל |

**החלטה:**
- **Accent ו-Secondary המקוריים** משמשים לרקעים, משטחים וקישוט בלבד.
- **לטקסט** נוספו הטוקנים הבאים:

| טוקן | HEX | על Background | על Surface | על Muted |
|---|---|---|---|---|
| `primary-strong` | `#3F5439` | 7.46 | 8.27 | 6.72 |
| `secondary-strong` | `#5A6A52` | 5.23 | 5.80 | 4.72 |
| `accent-strong` | `#8F5638` | 5.32 | 5.91 | 4.80 |
| `muted-foreground` | `#5B6258` | 5.68 | 6.30 | 5.12 |
| `ink` | `#1E241E` | 14.27 | 15.83 | 12.87 |
| `destructive` | `#A3341F` | 6.17 | 6.84 | 5.56 |

- **טקסט על Accent או Secondary:** משתמשים ב-`ink` (5.57 על Accent, 7.59 על Secondary).
- **גבול שדות קלט** (`input`): `#7D8676`, יחס 3.41 מול הרקע. זה עומד בדרישת 3:1 לרכיבי UI (WCAG 1.4.11).
- **מצב כהה:** אין ב-MVP.

## ADR-004 – טיפוגרפיה

- **פונט זמני:** Heebo, דרך `next/font/google` (subsets hebrew + latin, `display: swap`). ההחלפה נעשית רק ב-`src/app/layout.tsx`.
- **גודל בסיס:** ה-root נשאר 16px כדי לכבד הגדלת טקסט של הדפדפן. טקסט הגוף הוא `text-body`, כלומר clamp בין 18px ל-20px, עם גובה שורה 1.7.
- **סולם זורם:** `display`, `h1` עד `h4`, `lead` ו-`body`. כולם מוגדרים ב-`@theme` שב-`globals.css`.

## ADR-005 – תנועה: Reveal בלי הסתרת תוכן

- PRD §11 קובע שאסור להסתיר תוכן חיוני עד שהאנימציה מסתיימת.
- לכן `<Reveal>` **לא** משתמש ב-`initial={{ opacity: 0 }}` של Motion, שהיה מוסתר ב-SSR ואצל מבקרים בלי JS.
- **איך זה עובד:**
  1. ה-HTML מגיע גלוי.
  2. אחרי mount, רק אלמנטים שמתחילים מתחת לקצה המסך מקבלים `data-armed`.
  3. `useInView` של Motion מסיר את `data-armed` כשהאלמנט נכנס לתצוגה.
  4. המעבר עצמו נעשה ב-CSS: opacity ו-transform בלבד.
- **reduced-motion:** האפקט מוגדר רק בתוך `@media (prefers-reduced-motion: no-preference)`.
- **Motion** יותקן ויישמר לאינטראקציות מורכבות יותר בשלב 04, כמו layout transitions ו-SVG paths.

## ADR-006 – דף styleguide פנימי

- `/styleguide` מציג את מערכת העיצוב לבדיקה.
- הוא מחזיר `notFound()` ב-production ומוגדר `noindex`.
- אפשר למחוק אותו לפני ההשקה.

## ADR-008 – `cn` מוגדר עם סולם הטיפוגרפיה

- **הבעיה:** `cn` הרגיל של shadcn לא מכיר את גדלי הטקסט שהוגדרו במיוחד לפרויקט (`text-body`, `text-lead`, `text-h1` עד `text-h4`, `text-display`). הוא מפרש אותם כצבע טקסט ומוחק מחלקות צבע כמו `text-primary-foreground`. בפועל, טקסט הכפתורים הראשיים יצא כהה על רקע ירוק.
- **החלטה:** `src/lib/utils.ts` מייצא `cn` שנוצר עם `createCn` ומגדיר את המחלקות האלה כקבוצת `font-size`. כל רכיבי `ui/` מייבאים מ-`@/lib/utils` ולא מ-`"cn"`.
- **כלל:** כשמוסיפים גודל טקסט חדש ל-`@theme`, מוסיפים אותו גם ל-`utils.ts`.

## ADR-009 – Header ו-Footer ב-layout

- **מיקום:** ה-Header וה-Footer נמצאים ב-`layout.tsx`, ולכן מופיעים גם ב-`/privacy` וב-`/accessibility`.
- **קישורי ניווט:** בפורמט `/#id`, כדי שיעבדו מכל דף. בדף הבית הדפדפן רק גולל, בלי טעינה מחדש.
- **שנת זכויות היוצרים:** מחושבת ב-`"use cache"`, כי Cache Components אוסר `new Date()` בזמן prerender. השנה נקבעת בזמן ה-build.

## ADR-010 – FAQ עם `<details>`

- **החלטה:** שאלות נפוצות בנויות עם `<details name="faq">` ו-`<summary>` של הדפדפן.
- **למה:**
  - אין צורך ב-JS.
  - נגיש למקלדת ולקוראי מסך.
  - התוכן נמצא בחיפוש Ctrl+F.
  - פתיחת שאלה אחת סוגרת את האחרות.

## ADR-011 – קישוט: BotanicalSprig מול OrganicShape

- **`BotanicalSprig`:** ענף בקו דק שיורש את צבע הטקסט (`currentColor`). משמש בתוך כרטיסים, וממוקם **כולו בתוך** הכרטיס.
- **`OrganicShape`:** צורה מלאה. משמשת רק לרקעים גדולים ברמת האזור.
- **למה:** בביקורת העיצוב התברר שצורות מלאות שנחתכות בפינות הכרטיסים נראות כמו כתמים מקריים.
- **כלל לקישוט על רקע `bg-muted`:** בודקים שהקישוט לא באותו צבע של הרקע. לכן ל-`GardenIllustration` יש `tone="onMuted"`.

## ADR-007 – תוכן זמני

- טקסט שעוד לא אושר מסומן בשני מקומות:
  - `draft: true` ב-`src/config/site.ts`.
  - הרכיב `<DraftBadge>` בממשק.
- לפני השקה מחפשים `draft: true` ו-`DraftBadge` כדי לוודא שלא נשאר תוכן זמני.
