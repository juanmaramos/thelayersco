import { isEnabledLocale } from "@/i18n/config"
import { renderSocialImage } from "@/lib/social-image"

// Localized share image for non-default languages (the English one is the
// file-based /opengraph-image). Unknown or disabled languages are a 404.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> }
) {
  const { locale } = await params

  if (!isEnabledLocale(locale)) {
    return new Response("Not found", { status: 404 })
  }

  return renderSocialImage(locale)
}
