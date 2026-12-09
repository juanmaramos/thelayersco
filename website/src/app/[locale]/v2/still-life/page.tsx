import { permanentRedirect } from "@/i18n/navigation"
import { requireLocale } from "@/i18n/server"

type VersionTwoStillLifeProps = {
  params: Promise<{ locale: string }>
}

export default async function VersionTwoStillLife({
  params,
}: VersionTwoStillLifeProps) {
  const locale = requireLocale((await params).locale)

  permanentRedirect({ href: "/", locale })
}
