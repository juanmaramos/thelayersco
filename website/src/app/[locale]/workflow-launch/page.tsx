import { permanentRedirect } from "@/i18n/navigation"
import { requireLocale } from "@/i18n/server"

type WorkflowLaunchRedirectProps = {
  params: Promise<{ locale: string }>
}

export default async function WorkflowLaunchRedirect({
  params,
}: WorkflowLaunchRedirectProps) {
  const locale = requireLocale((await params).locale)

  permanentRedirect({ href: "/workflow-pilot", locale })
}
