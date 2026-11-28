import { GardenPhoto } from "@/components/shared/garden-photo"
import type { GardenPhotoKey } from "@/config/images"
import { cn } from "@/lib/utils"

/**
 * A garden photo with no frame: it emerges from the page and dissolves back into it, like mist
 * (ADR-019). Replaced the arch frames, which closed the images off and broke the page's flow –
 * the opposite of "the drop was never separate from the sea".
 * - Feathered on all four sides: two linear fades intersected (mask-composite), so there is no
 *   outline at all – an oval/radial mask was tried and read as a new shape (a cameo).
 * - Hairline guard: at fractional y positions Chrome paints the image's half-covered edge row
 *   unmasked → a faint 1px line. `clip-path: inset(2px)` on the <img> trims that row
 *   (verified on real pixels); the mask's outer 4px are transparent anyway, so nothing visible is lost.
 * - No border, no shadow, no radius. Fixed aspect ratio → no layout shift (PRD: CLS ≤ 0.1).
 */
const FEATHER = {
  // [block fade %, inline fade %] – how far in from each edge the image is fully visible
  portrait: "[--fb:22%] [--fi:26%] aspect-[3/4]",
  pool: "[--fb:24%] [--fi:22%] aspect-[4/3]",
  strip: "[--fb:30%] [--fi:16%] h-44 sm:h-56 lg:h-72",
} as const

export function MistPhoto({
  photo,
  sizes,
  shape = "portrait",
  className,
}: {
  photo: GardenPhotoKey
  sizes: string
  /** portrait = 3:4 (paths, plants) · pool = 4:3 (water, ripples) · strip = wide low band */
  shape?: keyof typeof FEATHER
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative w-full [&>img]:[clip-path:inset(2px)] [&>img]:[mask-composite:intersect] [&>img]:[mask-repeat:no-repeat] [&>img]:[mask-image:linear-gradient(to_bottom,transparent_4px,black_var(--fb),black_calc(100%-var(--fb)),transparent_calc(100%-4px)),linear-gradient(to_right,transparent_4px,black_var(--fi),black_calc(100%-var(--fi)),transparent_calc(100%-4px))]",
        FEATHER[shape],
        className
      )}
    >
      <GardenPhoto photo={photo} sizes={sizes} />
    </div>
  )
}
