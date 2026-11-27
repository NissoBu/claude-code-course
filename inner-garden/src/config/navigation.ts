/**
 * In-page navigation (PRD §9).
 * Hrefs are root-relative ("/#id") so they work from /privacy and /accessibility too;
 * on the home page the browser just scrolls, without a reload.
 */

export type NavItem = {
  label: string
  href: `/#${string}`
}

export const mainNav: readonly NavItem[] = [
  { label: "מהו גן פנימי", href: "/#about" },
  { label: "המסלול הראשון", href: "/#journey" },
  { label: "הפילוסופיה", href: "/#philosophy" },
  { label: "המייסד", href: "/#founder" },
  { label: "שאלות נפוצות", href: "/#faq" },
]

export const joinHref = "/#join" as const
