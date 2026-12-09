import { useTranslations } from "next-intl"

// Mirrors Next's built-in 404 (same size, weight and divider) so English looks
// as before (plain white page); only the sentence is translated.
export default function NotFound() {
  const t = useTranslations("notFound")

  return (
    <main className="flex min-h-screen bg-white text-black flex-col items-center justify-center text-center [font-family:system-ui,'Segoe_UI',Roboto,Helvetica,Arial,sans-serif]">
      <div className="flex items-center">
        <h1 className="mr-5 inline-block border-r border-black/30 pr-[23px] text-2xl leading-[49px] font-medium">
          404
        </h1>
        <h2 className="text-sm leading-[49px] font-normal">{t("title")}</h2>
      </div>
    </main>
  )
}
