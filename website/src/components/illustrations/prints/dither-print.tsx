import Image from "next/image"

import { cn } from "@/lib/utils"

// 1-bit prints made by design-system/prints/make_prints.py. Sizes are the PNG's
// own pixels; each is shown at exactly twice that so one dot cell is 2 CSS px.
const prints = {
  casework: { src: "/prints/casework-on-cobalt.png", width: 480, height: 380 },
  "casework-mid": {
    src: "/prints/casework-on-cobalt-mid.png",
    width: 320,
    height: 310,
  },
  "casework-narrow": {
    src: "/prints/casework-on-cobalt-narrow.png",
    width: 210,
    height: 135,
  },
  handover: { src: "/prints/handover-on-cobalt.png", width: 240, height: 280 },
} as const

type DitherPrintProps = {
  className?: string
  eager?: boolean
  name: keyof typeof prints
}

export function DitherPrint({ className, eager = false, name }: DitherPrintProps) {
  const print = prints[name]
  const width = print.width * 2
  const height = print.height * 2

  return (
    <Image
      alt=""
      aria-hidden="true"
      className={cn(
        "pointer-events-none max-w-none opacity-[0.86] select-none [image-rendering:pixelated]",
        className
      )}
      fetchPriority={eager ? "high" : "auto"}
      height={height}
      loading={eager ? "eager" : "lazy"}
      src={print.src}
      style={{ height, width }}
      unoptimized
      width={width}
    />
  )
}
