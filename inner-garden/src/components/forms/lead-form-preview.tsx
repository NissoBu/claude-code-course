import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { join } from "@/config/content"
import { siteConfig } from "@/config/site"

/**
 * Lead form – layout only (Phase 03).
 * Phase 05 replaces this with the client form (React Hook Form + Zod) posting to /api/leads.
 * Until then submission is disabled so nothing can look like a successful signup (PRD §14.7).
 */
export function LeadFormPreview() {
  const { fields } = join
  return (
    <form aria-labelledby="join-title" aria-describedby="join-pending" className="flex flex-col gap-5" noValidate>
      <div className="flex flex-col gap-2">
        <Label htmlFor="lead-name">
          {fields.fullName} <span className="text-destructive" aria-hidden="true">*</span>
        </Label>
        <Input id="lead-name" name="fullName" autoComplete="name" required aria-required="true" />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="lead-email">
          {fields.email} <span className="text-destructive" aria-hidden="true">*</span>
        </Label>
        <Input
          id="lead-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          dir="ltr"
          className="text-start"
          required
          aria-required="true"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="lead-phone">
          {fields.phone} <span className="font-normal text-muted-foreground">(לא חובה)</span>
        </Label>
        <Input id="lead-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" className="text-start" />
      </div>

      <div className="flex flex-col gap-4 pt-1">
        <Label className="items-start gap-3 font-normal">
          <Checkbox name="consent" required aria-required="true" className="mt-0.5" />
          <span>
            {fields.consent} <span className="text-destructive" aria-hidden="true">*</span>
          </span>
        </Label>
        <Label className="items-start gap-3 font-normal">
          <Checkbox name="marketingConsent" className="mt-0.5" />
          <span>{fields.marketingConsent}</span>
        </Label>
      </div>

      <p className="text-base text-muted-foreground">
        פרטים נוספים ב<a href="/privacy" className="font-medium text-primary-strong underline underline-offset-4">מדיניות הפרטיות</a>.
      </p>

      <Button type="submit" variant="accent" size="lg" className="w-full sm:w-auto sm:self-start" disabled>
        {siteConfig.cta.submit}
      </Button>
      <p id="join-pending" className="text-base font-medium text-accent-strong">
        [{join.pendingNote}]
      </p>
    </form>
  )
}
