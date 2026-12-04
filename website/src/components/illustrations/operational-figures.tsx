import type { CSSProperties } from "react"

import { cn } from "@/lib/utils"

type FigureProps = {
  className?: string
}

const svgStyle: CSSProperties = {
  overflow: "visible",
  shapeRendering: "geometricPrecision",
}

const hairline: CSSProperties = {
  fill: "none",
  strokeWidth: 1,
  strokeLinejoin: "round",
  vectorEffect: "non-scaling-stroke",
}

const THICKNESS = 3
const round = (value: number) => Math.round(value * 10) / 10

/** Integer hash in [0, 1): identical on server and client, so no hydration drift. */
function noise(i: number, j: number, seed: number) {
  let h =
    Math.imul(i + 1, 73856093) ^
    Math.imul(j + 1, 19349663) ^
    Math.imul(seed + 1, 83492791)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return (((h ^ (h >>> 16)) >>> 0) % 1000) / 1000
}

type DotField = {
  color: string
  step: number
  rows: number
  radius: number
  /** Share of grid positions that carry a dot. */
  density?: number
  /** Radius variation, for raw and noisy material. */
  jitter?: number
  opacity?: number
  seed?: number
  /** One dot picked out, as [column, row, colour]. */
  mark?: [number, number, string]
}

type LayerProps = {
  x: number
  y: number
  w: number
  /** Horizontal and vertical extent of the receding edge. */
  s: number
  d: number
  fill: string
  stroke: string
  strokeOpacity?: number
  dots?: DotField
}

/** One layer: a thin, nearly flat slab in hairline, holding a dot matrix on its top face. */
function Layer({ x, y, w, s, d, fill, stroke, strokeOpacity = 1, dots }: LayerProps) {
  const line = { ...hairline, stroke, strokeOpacity }
  const marks: Array<{ cx: number; cy: number; r: number; fill: string }> = []

  if (dots) {
    const inset = dots.step
    const cols = Math.floor((w - inset * 2) / dots.step) + 1
    for (let j = 0; j < dots.rows; j += 1) {
      const depth = (j + 0.5) / dots.rows
      for (let i = 0; i < cols; i += 1) {
        if (noise(i, j, dots.seed ?? 0) >= (dots.density ?? 1)) continue
        const marked = dots.mark?.[0] === i && dots.mark?.[1] === j
        marks.push({
          cx: round(x + inset + i * dots.step + depth * s),
          cy: round(y - depth * d),
          r: round(dots.radius + (dots.jitter ?? 0) * noise(j, i, 7) + (marked ? 0.8 : 0)),
          fill: marked && dots.mark ? dots.mark[2] : dots.color,
        })
      }
    }
  }

  return (
    <g>
      <path
        d={`M${x} ${y}v${THICKNESS}h${w}l${s} ${-d}v${-THICKNESS}h${-w}Z`}
        style={{ ...line, fill }}
      />
      <path d={`M${x} ${y}h${w}l${s} ${-d}M${x + w} ${y}v${THICKNESS}`} style={line} />
      {marks.map((mark) => (
        <circle
          cx={mark.cx}
          cy={mark.cy}
          key={`${mark.cx}-${mark.cy}`}
          r={mark.r}
          style={{ fill: mark.fill, fillOpacity: mark.fill === dots?.color ? dots?.opacity : 1 }}
        />
      ))}
    </g>
  )
}

/* x, y, columns, rows, density, opacity */
const heroFragments = [
  [20, 46, 7, 5, 0.5, 0.45],
  [96, 22, 5, 3, 0.7, 0.55],
  [34, 138, 9, 4, 0.5, 0.45],
  [122, 92, 6, 6, 0.6, 0.65],
  [22, 226, 6, 5, 0.55, 0.45],
  [92, 196, 8, 3, 0.7, 0.6],
  [58, 296, 5, 3, 0.5, 0.4],
  [146, 262, 7, 4, 0.65, 0.6],
  [182, 40, 5, 4, 0.8, 0.75],
  [190, 150, 5, 4, 0.9, 0.85],
]

/**
 * Loose dot-matrix fragments on the left settle into an ordered stack of
 * layers on the right: scattered information becoming a system.
 */
export function HeroLayersFigure({
  className,
  tone = "inverse",
}: FigureProps & { tone?: "inverse" | "default" }) {
  const inverse = tone === "inverse"
  const ground = inverse ? "var(--signal-strong)" : "var(--surface)"
  const line = inverse ? "var(--on-ink)" : "var(--ink)"
  const accent = inverse ? "var(--on-ink)" : "var(--signal-strong)"
  const raw = inverse ? "var(--on-ink)" : "var(--text-muted)"

  return (
    <svg
      aria-hidden="true"
      className={cn("w-full h-auto", className)}
      focusable="false"
      style={svgStyle}
      viewBox="0 0 480 360"
    >
      {heroFragments.map(([x, y, cols, rows, density, opacity], index) => (
        <g key={`${x}-${y}`} style={{ fill: raw, fillOpacity: opacity }}>
          {Array.from({ length: cols * rows }, (_, cell) => {
            const i = cell % cols
            const j = Math.floor(cell / cols)
            if (noise(i, j, index + 11) >= density) return null
            return <circle cx={x + i * 6} cy={y + j * 6} key={cell} r={1.3} />
          })}
        </g>
      ))}

      {/* Rows already in line, about to join each layer */}
      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k} style={{ fill: raw, fillOpacity: 0.9 }}>
          {[0, 1, 2].map((i) => (
            <circle cx={round(240 + i * 8 + k * 2)} cy={241 - k * 26} key={i} r={1.3} />
          ))}
        </g>
      ))}

      {[0, 1, 2, 3, 4].map((k) => {
        const top = k === 4
        return (
          <Layer
            d={28}
            dots={{
              color: top ? accent : line,
              opacity: top ? 1 : 0.55,
              radius: 1.3,
              rows: 4,
              step: 8,
            }}
            fill={ground}
            key={k}
            s={44}
            stroke={top ? accent : line}
            strokeOpacity={top ? 1 : inverse ? 0.6 : 0.45}
            w={150}
            x={270}
            y={250 - k * 26}
          />
        )
      })}
    </svg>
  )
}

/**
 * The stack settled and complete. The top layer is lifted clear on cobalt
 * registration lines and outlined in ochre: the part your team now owns.
 */
export function HandoverPackageFigure({ className }: FigureProps) {
  const guide = { ...hairline, stroke: "var(--fig-soft)" }

  return (
    <svg
      aria-hidden="true"
      className={cn("w-full h-auto", className)}
      focusable="false"
      style={svgStyle}
      viewBox="0 0 480 320"
    >
      {[0, 1, 2, 3].map((k) => (
        <Layer
          d={36}
          dots={{ color: "var(--fig-soft)", radius: 1.2, rows: 4, step: 10 }}
          fill="var(--fig-ground)"
          key={k}
          s={68}
          stroke="var(--fig-line)"
          strokeOpacity={k === 3 ? 1 : 0.5}
          w={220}
          x={96}
          y={250 - k * 24}
        />
      ))}

      <path d="M96 135v43M316 135v43M384 99v43" style={guide} />
      <path d="M92 178h8M312 178h8M380 142h8" style={guide} />

      <Layer
        d={36}
        dots={{
          color: "var(--fig-dot)",
          mark: [10, 1, "var(--fig-human)"],
          radius: 1.2,
          rows: 4,
          step: 10,
        }}
        fill="var(--fig-ground)"
        s={68}
        stroke="var(--fig-accent)"
        w={220}
        x={96}
        y={132}
      />
    </svg>
  )
}

/* x offset and baseline of each loose layer */
const looseLayers = [
  [28, 262],
  [44, 220],
  [20, 182],
  [38, 138],
]

/**
 * The same four layers twice: loose, misaligned and noisy on the left;
 * aligned and quiet on the right. One cobalt bracket measures the difference.
 */
export function BaselineComparisonFigure({ className }: FigureProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("w-full h-auto", className)}
      focusable="false"
      style={svgStyle}
      viewBox="0 0 480 320"
    >
      <path d="M16 272h448" style={{ ...hairline, stroke: "var(--fig-soft)" }} />

      {looseLayers.map(([x, y], k) => (
        <Layer
          d={22}
          dots={{
            color: "var(--fig-dot)",
            density: 0.78,
            jitter: 1,
            opacity: 0.8,
            radius: 0.8,
            rows: 4,
            seed: k + 3,
            step: 6,
          }}
          fill="var(--fig-ground)"
          key={y}
          s={40}
          stroke="var(--fig-soft)"
          w={130}
          x={x}
          y={y}
        />
      ))}

      {[0, 1, 2, 3].map((k) => (
        <Layer
          d={22}
          dots={{ color: "var(--fig-soft)", radius: 1.2, rows: 2, step: 12 }}
          fill="var(--fig-ground)"
          key={k}
          s={40}
          stroke="var(--fig-line)"
          strokeOpacity={k === 3 ? 1 : 0.5}
          w={130}
          x={296}
          y={262 - k * 18}
        />
      ))}

      {/* Measured gap between the two stack heights */}
      <path d="M216 116h36M240 186h90M246 116v70" style={{ ...hairline, stroke: "var(--fig-accent)" }} />
    </svg>
  )
}
