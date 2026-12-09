import { afterEach, describe, expect, it, vi } from "vitest"

import {
  isSpanishEnabled,
  resolveEnabledLocales,
} from "./config"

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
})

describe("NEXT_PUBLIC_ENABLE_ES flag", () => {
  it("is off by default and for anything that is not an explicit yes", () => {
    for (const value of [undefined, "", "0", "false", "no", "off", "yes", "2"]) {
      expect(isSpanishEnabled(value)).toBe(false)
      expect(resolveEnabledLocales(value)).toEqual(["en"])
    }
  })

  it("turns on for 1 or true, ignoring case and surrounding space", () => {
    for (const value of ["1", "true", "TRUE", " true ", "True"]) {
      expect(isSpanishEnabled(value)).toBe(true)
      expect(resolveEnabledLocales(value)).toEqual(["en", "es"])
    }
  })

  it("serves English only when the flag is unset, so /es is not a locale", async () => {
    vi.stubEnv("NEXT_PUBLIC_ENABLE_ES", "")
    vi.resetModules()

    const { routing } = await import("./routing")
    const { isEnabledLocale } = await import("./config")

    expect(routing.locales).toEqual(["en"])
    expect(isEnabledLocale("es")).toBe(false)
    expect(isEnabledLocale("en")).toBe(true)
  })

  it("serves English and Spanish when the flag is on", async () => {
    vi.stubEnv("NEXT_PUBLIC_ENABLE_ES", "true")
    vi.resetModules()

    const { routing } = await import("./routing")
    const { isEnabledLocale } = await import("./config")

    expect(routing.locales).toEqual(["en", "es"])
    expect(isEnabledLocale("es")).toBe(true)
  })
})

describe("routing", () => {
  it("keeps English URLs unprefixed and never reads cookies or Accept-Language", async () => {
    vi.stubEnv("NEXT_PUBLIC_ENABLE_ES", "true")
    vi.resetModules()

    const { routing } = await import("./routing")

    expect(routing.defaultLocale).toBe("en")
    expect(routing.localePrefix).toBe("as-needed")
    expect(routing.localeDetection).toBe(false)
    expect(routing.localeCookie).toBe(false)
    expect(routing.alternateLinks).toBe(false)
  })
})

describe("metadata alternates", () => {
  it("emits no hreflang list while Spanish is off", async () => {
    vi.stubEnv("NEXT_PUBLIC_ENABLE_ES", "")
    vi.resetModules()

    const { buildAlternates } = await import("./metadata")

    expect(buildAlternates("https://layers.test", "/", "en")).toEqual({
      canonical: "https://layers.test/",
      languages: undefined,
    })
    expect(buildAlternates(null, "/", "en")).toBeUndefined()
  })

  it("lists both languages and a per-locale canonical when Spanish is on", async () => {
    vi.stubEnv("NEXT_PUBLIC_ENABLE_ES", "1")
    vi.resetModules()

    const { buildAlternates } = await import("./metadata")

    expect(buildAlternates("https://layers.test", "/workflow-pilot", "es")).toEqual({
      canonical: "https://layers.test/es/workflow-pilot",
      languages: {
        en: "https://layers.test/workflow-pilot",
        es: "https://layers.test/es/workflow-pilot",
        "x-default": "https://layers.test/workflow-pilot",
      },
    })
  })
})
