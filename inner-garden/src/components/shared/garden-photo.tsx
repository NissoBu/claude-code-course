import Image from "next/image"

import { gardenPhotos, type GardenPhotoKey } from "@/config/images"
import { cn } from "@/lib/utils"

type GardenPhotoProps = {
  photo: GardenPhotoKey
  /** `sizes` for next/image – how wide the photo is rendered, so the right file is served */
  sizes: string
  /** the hero photo is the LCP element → load it eagerly */
  priority?: boolean
  className?: string
}

/**
 * A decorative garden photograph filling its (positioned) parent.
 * Decorative → empty alt + aria-hidden: it sets atmosphere, it carries no information.
 * While the image isn't generated yet (`src: null`) a soft same-palette gradient stands in,
 * so layout, contrast and spacing are already final (ADR-017).
 */
export function GardenPhoto({ photo, sizes, priority = false, className }: GardenPhotoProps) {
  const p = gardenPhotos[photo]

  if (!p.src) {
    return (
      <div
        aria-hidden="true"
        data-photo-placeholder={photo}
        className={cn("absolute inset-0", className)}
        style={{ backgroundImage: p.placeholder }}
      />
    )
  }

  return (
    <Image
      src={p.src}
      alt=""
      aria-hidden="true"
      fill
      sizes={sizes}
      priority={priority}
      placeholder={p.blurDataURL ? "blur" : "empty"}
      blurDataURL={p.blurDataURL}
      className={cn("object-cover", className)}
      style={{ objectPosition: p.position }}
    />
  )
}
