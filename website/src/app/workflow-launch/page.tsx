import { permanentRedirect } from "next/navigation"

export default function WorkflowLaunchRedirect() {
  permanentRedirect("/workflow-pilot")
}
