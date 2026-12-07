import type { Metadata } from "next"

import { WorkflowLaunchRoute } from "@/components/workflow-launch/workflow-launch-route"
import { siteConfig } from "@/lib/site-config"

const title = "Workflow pilot — One workflow, tested on your real cases"
const description =
  "Typically 4–6 weeks, depending on scope, data and approvals. A pilot baselines one workflow, tests a redesigned version on your representative cases, and ends with a go or no-go and a scoped plan for production."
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
