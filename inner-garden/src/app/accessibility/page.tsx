import type { Metadata } from "next"

import { LegalPage } from "@/components/shared/legal-page"

export const metadata: Metadata = {
  title: "הצהרת נגישות",
  robots: { index: false },
}

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="הצהרת נגישות"
      intro="האתר נבנה לפי הנחיות WCAG 2.2 ברמה AA כבסיס פיתוח. הצהרת הנגישות המלאה תפורסם לאחר בדיקת התאמה לדין הישראלי."
      outline={[
        "רמת הנגישות של האתר והתקן שלפיו נבדק",
        "התאמות שבוצעו: ניווט מקלדת, ניגודיות, תמיכה בקוראי מסך, הפחתת תנועה",
        "רכיבים שאינם נגישים עדיין, אם יש",
        "תאריך עדכון ההצהרה",
        "פרטי רכז/ת הנגישות לפניות",
      ]}
    />
  )
}
