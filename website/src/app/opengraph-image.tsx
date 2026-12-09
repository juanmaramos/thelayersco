import { catalogs } from "@/i18n/messages"
import { renderSocialImage, socialImageSize } from "@/lib/social-image"

// English share image. The Spanish one is served from /social-image/es.
export const alt = catalogs.en.social.alt
export const size = socialImageSize
export const contentType = "image/png"

export default function OpenGraphImage() {
  return renderSocialImage("en")
}
