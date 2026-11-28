import { cn } from "@/lib/utils"

/**
 * Visible marker for placeholder content that still needs approval (PRD §24.7).
 * Search the codebase for <DraftBadge to find every unapproved spot before launch.
 */
export function DraftBadge({ className, label = "טיוטה" }: { className?: string; label?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-dashed border-accent-strong bg-surface px-2.5 py-1 align-middle text-sm font-medium text-accent-strong [text-box:trim-both_cap_alphabetic]",
        className
      )}
    >
      [{label}]
    </span>
  )
}
