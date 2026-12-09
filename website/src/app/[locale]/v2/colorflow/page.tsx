import { permanentRedirect } from "@/i18n/navigation"
import { requireLocale } from "@/i18n/server"

type VersionTwoColorflowProps = {
  params: Promise<{ locale: string }>
}

export default async function VersionTwoColorflow({
  params,
}: VersionTwoColorflowProps) {
  const locale = requireLocale((await params).locale)

  permanentRedirect({ href: "/", locale })
}
