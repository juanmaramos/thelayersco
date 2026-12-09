import { afterEach, describe, expect, it, vi } from "vitest"

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
})

const requestWithReferer = (referer?: string) =>
  new Request("https://layers.test/api/contact", {
    headers: referer ? { referer } : {},
    method: "POST",
  })

describe("resolveRequestLocale", () => {
  it("falls back to English when Spanish is off, whatever the request says", async () => {
    vi.stubEnv("NEXT_PUBLIC_ENABLE_ES", "")
    const { resolveRequestLocale } = await import("./locale")

    expect(resolveRequestLocale(requestWithReferer(), "es")).toBe("en")
    expect(
      resolveRequestLocale(requestWithReferer("https://layers.test/es/x"))
    ).toBe("en")
  })

  it("uses the locale sent by the form when Spanish is on", async () => {
    vi.stubEnv("NEXT_PUBLIC_ENABLE_ES", "true")
    const { resolveRequestLocale } = await import("./locale")

    expect(resolveRequestLocale(requestWithReferer(), "es")).toBe("es")
    expect(resolveRequestLocale(requestWithReferer(), "en")).toBe("en")
  })

  it("falls back to the Referer path, then to English", async () => {
    vi.stubEnv("NEXT_PUBLIC_ENABLE_ES", "true")
    const { resolveRequestLocale } = await import("./locale")

    expect(
      resolveRequestLocale(requestWithReferer("https://layers.test/es/workflow-pilot"))
    ).toBe("es")
    expect(
      resolveRequestLocale(requestWithReferer("https://layers.test/es"))
    ).toBe("es")
    expect(
      resolveRequestLocale(requestWithReferer("https://layers.test/estimate"))
    ).toBe("en")
    expect(resolveRequestLocale(requestWithReferer("not a url"))).toBe("en")
    expect(resolveRequestLocale(requestWithReferer(), "fr")).toBe("en")
    expect(resolveRequestLocale(requestWithReferer(), 42)).toBe("en")
  })
})
