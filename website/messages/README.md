# Message catalogs

- `en.json` is the source of truth. Its shape types every `t("…")` call, so a
  key that does not exist fails `npm run typecheck`.
- `es.json` is **an unreviewed draft** of Castilian Spanish (tú for the reader,
  vosotros for questions addressed to Layers; "skill" and "plugin" stay in
  English). It has not been reviewed by a native speaker or approved by Juan.
  Do not enable `NEXT_PUBLIC_ENABLE_ES` in production until it has been.
- `src/i18n/messages.test.ts` fails if the two files drift apart: different
  keys, different `{placeholders}`, different `<rich>` tags, or a long English
  sentence left untranslated.
- Privacy and Terms are English only on purpose. Their Spanish URLs show the
  English text plus a one-line Spanish notice (`legal.englishOnlyNotice`).
- JSON cannot hold comments, so this note stands in for a header comment.
