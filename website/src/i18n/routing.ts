import { defineRouting } from "next-intl/routing"

import { defaultLocale, enabledLocales } from "./config"

export const routing = defineRouting({
  locales: enabledLocales,
  defaultLocale,
  // English keeps every existing URL; Spanish lives under /es.
  localePrefix: "as-needed",
  // The URL is the only source of truth. No Accept-Language redirect, no
  // cookie, so the site sets and remembers nothing about the language.
  localeDetection: false,
  localeCookie: false,
  alternateLinks: false,
})
