import { GardenPhoto } from "@/components/shared/garden-photo"
import type { GardenPhotoKey } from "@/config/images"
import { cn } from "@/lib/utils"

/**
 * Garden photo in an arch frame (Japandi "window into the garden").
 * Fixed aspect ratio → no layout shift while the image loads (PRD: CLS ≤ 0.1).
 */
export function ArchPhoto({
  photo,
  sizes,
  className,
}: {
  photo: GardenPhotoKey
  sizes: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative aspect-[3/4] w-full overflow-hidden rounded-arch border border-border shadow-soft",
        className
      )}
    >
      <GardenPhoto photo={photo} sizes={sizes} />
    </div>
  )
}
