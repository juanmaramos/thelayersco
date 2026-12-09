import en from "../../messages/en.json"
import es from "../../messages/es.json"

import type { Locale } from "./config"

export type Messages = typeof en

// `satisfies` makes a key missing from es.json (or any other catalog) a type
// error, so the catalogs cannot drift apart silently.
export const catalogs = { en, es } satisfies Record<Locale, Messages>
