/**
 * In-page navigation (PRD §9). Anchors match section ids built in Phase 03.
 */

export type NavItem = {
  label: string
  href: `#${string}`
}

export const mainNav: readonly NavItem[] = [
  { label: "מהו גן פנימי", href: "#about" },
  { label: "המסלול הראשון", href: "#journey" },
  { label: "הפילוסופיה", href: "#philosophy" },
  { label: "המייסד", href: "#founder" },
  { label: "שאלות נפוצות", href: "#faq" },
]

export const joinHref = "#join" as const
