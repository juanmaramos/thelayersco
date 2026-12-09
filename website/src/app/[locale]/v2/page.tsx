import { permanentRedirect } from "@/i18n/navigation"
import { requireLocale } from "@/i18n/server"

type VersionTwoProps = {
  params: Promise<{ locale: string }>
}

export default async function VersionTwo({ params }: VersionTwoProps) {
  const locale = requireLocale((await params).locale)

  permanentRedirect({ href: "/", locale })
}
