// Campaign attribution for an inquiry: the landing path and any utm_* tags in
// the link the visitor followed. No cookies, no storage, no personal data.

export const attributionKeys = [
  "path",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const

export type AttributionKey = (typeof attributionKeys)[number]
export type Attribution = Partial<Record<AttributionKey, string>>

const maxValueLength = 100

export function readAttribution(
  pathname: string,
  search: string
): Attribution {
  const params = new URLSearchParams(search)
  const attribution: Attribution = { path: pathname.slice(0, maxValueLength) }

  for (const key of attributionKeys) {
    if (key === "path") continue
    const value = params.get(key)?.trim()
    if (value) attribution[key] = value.slice(0, maxValueLength)
  }

  return attribution
}

export function sanitizeAttribution(value: unknown): Attribution {
  if (typeof value !== "object" || value === null) {
    return {}
  }

  const source = value as Record<string, unknown>
  const attribution: Attribution = {}

  for (const key of attributionKeys) {
    const entry = source[key]
    if (typeof entry === "string" && entry.trim()) {
      attribution[key] = entry.replace(/[\r\n]+/g, " ").trim().slice(0, maxValueLength)
    }
  }

  return attribution
}
