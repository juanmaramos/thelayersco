
import { requireLocale } from "@/i18n/server"
import { VersionTwoRoute } from "@/components/version-two/version-two-route"

type HomeProps = {
  params: Promise<{ locale: string }>
}

export default async function Home({ params }: HomeProps) {
  const { locale: localeParam } = await params
  requireLocale(localeParam)

  return <VersionTwoRoute heroBackground="solid" />
}
