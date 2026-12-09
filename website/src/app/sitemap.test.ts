import { afterEach, describe, expect, it, vi } from "vitest"

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
})

function releaseEnv(flag: string) {
  vi.stubEnv("NEXT_PUBLIC_ENABLE_ES", flag)
  vi.stubEnv("NEXT_PUBLIC_CANONICAL_URL", "https://thelayersco.com")
  vi.stubEnv("RESEND_API_KEY", "test-key")
  vi.stubEnv("EMAIL_FROM", "Layers <hello@thelayersco.com>")
  vi.stubEnv("CONTACT_TO_EMAIL", "inbox@thelayersco.com")
  vi.resetModules()
}

describe("sitemap", () => {
  it("lists the five English URLs, unchanged and without alternates, while Spanish is off", async () => {
    releaseEnv("")
    const { default: sitemap } = await import("./sitemap")

    expect(sitemap().map((entry) => entry.url)).toEqual([
      "https://thelayersco.com/",
      "https://thelayersco.com/workflow-pilot",
      "https://thelayersco.com/privacy",
      "https://thelayersco.com/terms",
      "https://thelayersco.com/talent",
    ])
    expect(sitemap().some((entry) => "alternates" in entry)).toBe(false)
  })

  it("lists both languages with hreflang alternates when Spanish is on", async () => {
    releaseEnv("true")
    const { default: sitemap } = await import("./sitemap")
    const entries = sitemap()

    expect(entries.map((entry) => entry.url)).toEqual([
      "https://thelayersco.com/",
      "https://thelayersco.com/es",
      "https://thelayersco.com/workflow-pilot",
      "https://thelayersco.com/es/workflow-pilot",
      "https://thelayersco.com/privacy",
      "https://thelayersco.com/terms",
      "https://thelayersco.com/talent",
      "https://thelayersco.com/es/talent",
    ])
    expect(entries[1].alternates?.languages).toEqual({
      en: "https://thelayersco.com/",
      es: "https://thelayersco.com/es",
      "x-default": "https://thelayersco.com/",
    })
  })

  it("stays empty until the site is release-ready", async () => {
    vi.stubEnv("NEXT_PUBLIC_ENABLE_ES", "true")
    vi.resetModules()
    const { default: sitemap } = await import("./sitemap")

    expect(sitemap()).toEqual([])
  })
})
