import { describe, expect, it } from "vitest"

import { readAttribution, sanitizeAttribution } from "./attribution"

describe("attribution", () => {
  it("reads the path and utm tags from a landing URL", () => {
    expect(
      readAttribution(
        "/workflow-pilot",
        "?utm_source=apollo&utm_campaign=people-cell-1&ignored=1"
      )
    ).toEqual({
      path: "/workflow-pilot",
      utm_source: "apollo",
      utm_campaign: "people-cell-1",
    })
  })

  it("keeps only known string keys and strips line breaks", () => {
    expect(
      sanitizeAttribution({
        path: "/",
        utm_source: "a\nb",
        utm_medium: 5,
        other: "x",
      })
    ).toEqual({ path: "/", utm_source: "a b" })
    expect(sanitizeAttribution(null)).toEqual({})
  })
})
