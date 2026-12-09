import { afterEach, describe, expect, it, vi } from "vitest"

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
})

const params = (locale: string) => ({ params: Promise.resolve({ locale }) })
const request = new Request("https://layers.test/social-image/es")

describe("GET /social-image/[locale]", () => {
  it("is a 404 for Spanish while the flag is off", async () => {
    vi.stubEnv("NEXT_PUBLIC_ENABLE_ES", "")
    const { GET } = await import("./route")

    expect((await GET(request, params("es"))).status).toBe(404)
  })

  it("is a 404 for a language that does not exist", async () => {
    vi.stubEnv("NEXT_PUBLIC_ENABLE_ES", "true")
    const { GET } = await import("./route")

    expect((await GET(request, params("fr"))).status).toBe(404)
  })
})
