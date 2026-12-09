import { ImageResponse } from "next/og"

import { LayersMark } from "@/components/site/layers-mark"
import type { Locale } from "@/i18n/config"
import { catalogs } from "@/i18n/messages"
import { readDesignTokens } from "@/lib/design-tokens"
import { siteConfig } from "@/lib/site-config"

export const socialImageSize = { width: 1200, height: 630 }

/** The 1200×630 share image, with its text in the requested language. */
export async function renderSocialImage(locale: Locale) {
  const copy = catalogs[locale].social
  // The Spanish headline is longer; a smaller size keeps it inside the frame.
  const titleSize = locale === "en" ? 66 : 54
  const tokens = await readDesignTokens([
    "canvas",
    "ink",
    "line",
    "text-muted",
    "signal",
    "signal-strong",
    "surface",
  ] as const)

  return new ImageResponse(
    <div
      style={{
        alignItems: "stretch",
        background: tokens.surface,
        color: tokens.ink,
        display: "flex",
        fontFamily: "sans-serif",
        height: "100%",
        padding: 64,
        width: "100%",
      }}
    >
      <div
        style={{
          border: `1px solid ${tokens.line}`,
          display: "flex",
          flex: 1,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 54,
            width: "58%",
          }}
        >
          <div
            style={{
              alignItems: "center",
              display: "flex",
              fontSize: 24,
              fontWeight: 600,
              gap: 14,
            }}
          >
            <LayersMark
              innerColor={tokens.signal}
              middleColor={tokens["signal-strong"]}
              outerColor={tokens.ink}
              style={{ height: 42, width: 42 }}
            />
            <div style={{ display: "flex" }}>{siteConfig.companyName}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            <div
              style={{
                display: "flex",
                fontSize: titleSize,
                fontWeight: 500,
                letterSpacing: -3,
                lineHeight: 1.02,
              }}
            >
              {copy.title}
            </div>
            <div
              style={{
                color: tokens["text-muted"],
                display: "flex",
                fontSize: 24,
                lineHeight: 1.4,
              }}
            >
              {copy.tagline}
            </div>
          </div>
        </div>

        <div
          style={{
            alignItems: "center",
            background: tokens.canvas,
            borderLeft: `1px solid ${tokens.line}`,
            display: "flex",
            justifyContent: "center",
            position: "relative",
            width: "42%",
          }}
        >
          <LayersMark
            innerColor={tokens.signal}
            middleColor={tokens["signal-strong"]}
            outerColor={tokens.ink}
            style={{ height: 250, width: 250 }}
          />
        </div>
      </div>
    </div>,
    socialImageSize
  )
}
