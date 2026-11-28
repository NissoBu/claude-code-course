/**
 * Garden photography (ADR-017).
 *
 * Source: original AI-generated images (made by the site owner in ChatGPT), one shared visual language:
 * soft filtered morning light, mist, muted sage/moss, warm linen highlights, shallow depth of
 * field, fine film grain. NO people – and never a generated founder photo (that slot waits
 * for the real one). Replaceable by real photography at any time: swap the file, re-run
 * `node scripts/prepare-garden-photo.mjs`, paste the printed `src` + `blurDataURL` here.
 *
 * `src: null` = image not generated yet → <GardenPhoto> renders a soft colour placeholder
 * in the same palette, so layout and contrast are already final.
 */

export type GardenPhotoKey = "hero" | "path" | "dew" | "grasses"

export type GardenPhoto = {
  src: string | null
  /** tiny base64 preview from prepare-garden-photo.mjs (blur-up while loading) */
  blurDataURL?: string
  /** focal point, e.g. "30% 50%" – keeps the subject in view on narrow screens */
  position?: string
  /** placeholder gradient used while `src` is null */
  placeholder: string
  /** what the generation prompt asked for – keeps the set consistent if regenerated */
  subject: string
}

export const gardenPhotoSource = "ai-generated (ChatGPT, by the site owner) – original, replaceable, no people"

export const gardenPhotos: Record<GardenPhotoKey, GardenPhoto> = {
  hero: {
    src: "/images/garden/hero-garden.webp",
    blurDataURL:
      "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAAAwAgCdASoQAAsAA4BaJbACdAED/nVgVJw50AD5dqdhQVF8SV6W7NSrqTbMwPwIBuGp5Rie/iI7ax5R7o4agAAA",
    position: "28% 50%",
    placeholder:
      "radial-gradient(ellipse 55% 70% at 25% 60%, #a8b99a, transparent 70%), radial-gradient(ellipse 40% 50% at 35% 25%, #f4c292, transparent 70%), linear-gradient(180deg, #e9eee4, #d6e0d0)",
    subject: "wild meditative garden at sunrise, tall grasses, sun rays through leaves, mist; calm negative space on the right",
  },
  path: {
    src: "/images/garden/path-stones.webp",
    blurDataURL:
      "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAABQBACdASoQABgAPu1iqU2ppaOiMAgBMB2JZgCdMoAlshH/kvRk/0pEHQxgAPyzkXiu0fAG7hl9q11sG1s8ra1ejV1nO8fk59grWq3jLPFyGvv3/N4JNyJKHtp/ma29UmzTNDOVFvokTDWd/d2dpyuLR/8PBFXkC+Wra3ex8NQRzDsqmgvmFbQQAAA=",
    position: "50% 60%",
    placeholder: "radial-gradient(ellipse 60% 40% at 50% 75%, #c9c3b6, transparent 70%), linear-gradient(180deg, #dfe6d8, #8fa486 75%, #6f8467)",
    subject: "stone stepping path through moss and ferns, soft morning light",
  },
  dew: {
    src: "/images/garden/drop-ripple.webp",
    blurDataURL:
      "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAACwAQCdASoQAAsAA4BaJaACdAEUj7VgAOIFMHVrHbsRt3pppgIzaKuBqKgr+X6sQ/1qV4/lSmHH39wAAAA=",
    position: "50% 50%",
    placeholder: "radial-gradient(circle at 50% 50%, #f3e6cf, transparent 45%), linear-gradient(180deg, #d9b98f, #efe1c8)",
    subject: "a single drop resting on golden still water, concentric ripples – the drop was never separate from the sea",
  },
  grasses: {
    src: "/images/garden/grasses-strip.webp",
    blurDataURL:
      "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADwAQCdASoQAAsAA4BaJbACdAD5aNOFYAAA/fgxX1T6Y+flxspMGaDsRfyF6it6Orf2N7k3N5vGnqy0pXAAAA==",
    position: "60% 40%",
    placeholder: "linear-gradient(90deg, #efe3cf, #dfe8d9 45%, #f2dcc0)",
    subject: "tall grasses backlit by low sun, very soft",
  },
}
