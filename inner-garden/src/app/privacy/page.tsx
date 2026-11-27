import type { Metadata } from "next"

import { LegalPage } from "@/components/shared/legal-page"

export const metadata: Metadata = {
  title: "מדיניות פרטיות",
  robots: { index: false },
}

export default function PrivacyPage() {
  return (
    <LegalPage
      title="מדיניות פרטיות"
      intro="מדיניות הפרטיות של גן פנימי נמצאת בהכנה ותפורסם לפני פתיחת ההרשמה."
      outline={[
        "אילו פרטים נאספים בטופס ההרשמה (שם, דוא״ל, טלפון לא חובה) ולאיזו מטרה",
        "מי מקבל את הפרטים ואיפה הם נשמרים",
        "משך שמירת הפרטים ואופן מחיקתם",
        "הסכמה לדיוור שיווקי – בנפרד מההרשמה ואפשרות לבטל",
        "שימוש בכלי מדידה ועוגיות",
        "זכויות עיון, תיקון ומחיקה ופרטי יצירת קשר",
      ]}
    />
  )
}
