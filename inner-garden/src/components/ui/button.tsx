import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/**
 * Inner Garden button.
 * - All sizes keep a hit area of at least 44×44px (PRD §16).
 * - Hover states darken instead of fading, so contrast never drops.
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 [text-box:trim-both_cap_alphabetic] items-center justify-center gap-2 rounded-full border border-transparent bg-clip-padding font-medium whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-200 ease-organic select-none focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-primary active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-soft hover:bg-primary-strong hover:shadow-lift",
        // sunrise focal CTA: deep sunrise + white (5.21 / Lc 81); light sunrise is decoration only
        accent: "bg-accent-strong text-primary-foreground shadow-soft hover:bg-accent-deep hover:shadow-lift",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_srgb,var(--secondary),var(--brand-ink)_10%)]",
        outline:
          "border-primary bg-transparent text-primary-strong hover:bg-primary hover:text-primary-foreground",
        ghost: "text-foreground hover:bg-muted hover:text-ink",
        link: "min-h-11 rounded-sm px-1 text-primary-strong underline decoration-1 underline-offset-6 hover:decoration-2",
      },
      size: {
        default: "h-12 px-6 text-body",
        sm: "h-11 px-5 text-base",
        lg: "h-14 px-8 text-lead",
        icon: "size-11",
        "icon-lg": "size-12",
      },
    },
    compoundVariants: [{ variant: "link", class: "h-auto" }],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
