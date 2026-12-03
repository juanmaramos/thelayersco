import type { Metadata } from "next"

import { WorkflowLaunchRoute } from "@/components/workflow-launch/workflow-launch-route"
import { siteConfig } from "@/lib/site-config"

const title = "Workflow pilot — One workflow, tested on your real cases"
const description =
  "A 4–6 week pilot that turns one repeatable workstream into a working AI skill or plugin, tested on your real cases and ending in a clear go or no-go for production."
const canonicalUrl = siteConfig.canonicalUrl
  ? new URL("/workflow-pilot", siteConfig.canonicalUrl).toString()
  : undefined

export const metadata: Metadata = {
  title,
  description,
  alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
  openGraph: {
    title,
    description,
    siteName: siteConfig.companyName,
    type: "website",
    url: canonicalUrl,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
}

export default function WorkflowPilot() {
  return <WorkflowLaunchRoute />
}
