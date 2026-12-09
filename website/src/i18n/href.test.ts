import { describe, expect, it } from "vitest"

import {
  buildLanguageAlternates,
  localizedUrl,
  localizeHref,
  stripLocalePrefix,
} from "./href"

describe("localizeHref", () => {
  it("leaves every English URL exactly as it is", () => {
    for (const href of [
      "/",
      "/workflow-pilot",
      "/#faq",
      "/workflow-pilot#faq",
      "/privacy",
      "#discuss",
      "mailto:hello@example.com",
      "https://example.com/privacy",
    ]) {
      expect(localizeHref(href, "en")).toBe(href)
    }
  })

  it("prefixes internal paths for Spanish", () => {
    expect(localizeHref("/", "es")).toBe("/es")
    expect(localizeHref("/workflow-pilot", "es")).toBe("/es/workflow-pilot")
    expect(localizeHref("/privacy", "es")).toBe("/es/privacy")
  })

  it("keeps hashes and query strings after the prefixed path", () => {
    expect(localizeHref("/#faq", "es")).toBe("/es#faq")
    expect(localizeHref("/workflow-pilot#faq", "es")).toBe(
      "/es/workflow-pilot#faq"
    )
    expect(localizeHref("/?utm_source=x&utm_medium=y#estimate", "es")).toBe(
      "/es?utm_source=x&utm_medium=y#estimate"
    )
  })

  it("does not touch fragments, external URLs, mailto or protocol-relative links", () => {
    expect(localizeHref("#discuss", "es")).toBe("#discuss")
    expect(localizeHref("https://example.com/a", "es")).toBe(
      "https://example.com/a"
    )
    expect(localizeHref("mailto:a@b.co", "es")).toBe("mailto:a@b.co")
    expect(localizeHref("//cdn.example.com/x", "es")).toBe(
      "//cdn.example.com/x"
    )
  })
})

describe("stripLocalePrefix", () => {
  it("removes the Spanish prefix and nothing else", () => {
    expect(stripLocalePrefix("/es", ["en", "es"])).toBe("/")
    expect(stripLocalePrefix("/es/workflow-pilot", ["en", "es"])).toBe(
      "/workflow-pilot"
    )
    expect(stripLocalePrefix("/workflow-pilot", ["en", "es"])).toBe(
      "/workflow-pilot"
    )
    expect(stripLocalePrefix("/estimate", ["en", "es"])).toBe("/estimate")
  })

  it("leaves /es alone when Spanish is not an enabled locale", () => {
    expect(stripLocalePrefix("/es/workflow-pilot", ["en"])).toBe(
      "/es/workflow-pilot"
    )
  })
})

describe("localizedUrl", () => {
  it("builds absolute per-locale URLs", () => {
    expect(localizedUrl("https://layers.test", "/workflow-pilot", "en")).toBe(
      "https://layers.test/workflow-pilot"
    )
    expect(localizedUrl("https://layers.test", "/workflow-pilot", "es")).toBe(
      "https://layers.test/es/workflow-pilot"
    )
    expect(localizedUrl("https://layers.test/", "/", "es")).toBe(
      "https://layers.test/es"
    )
  })
})

describe("buildLanguageAlternates", () => {
  it("lists every enabled language plus x-default pointing at English", () => {
    expect(
      buildLanguageAlternates("https://layers.test", "/workflow-pilot", [
        "en",
        "es",
      ])
    ).toEqual({
      en: "https://layers.test/workflow-pilot",
      es: "https://layers.test/es/workflow-pilot",
      "x-default": "https://layers.test/workflow-pilot",
    })
  })

  it("emits nothing for an English-only site", () => {
    expect(
      buildLanguageAlternates("https://layers.test", "/", ["en"])
    ).toBeUndefined()
  })
})
