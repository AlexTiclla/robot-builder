"use client"

import type { RobotParts } from "@/lib/builder/robot-builder"

interface RobotVisualProps {
  parts: RobotParts
}

export function RobotVisual({ parts }: RobotVisualProps) {
  const { head, torso, arms, legs, accessories } = parts

  return (
    <div className="relative w-full max-w-md mx-auto aspect-square flex items-center justify-center">
      <svg viewBox="0 0 200 280" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Antena (si está seleccionada) */}
        {accessories.includes("antenna") && (
          <g>
            <line x1="100" y1="20" x2="100" y2="40" stroke="currentColor" strokeWidth="2" className="text-accent" />
            <circle cx="100" cy="15" r="5" fill="currentColor" className="text-accent" />
          </g>
        )}

        {/* Cabeza */}
        {head === "round" && (
          <circle
            cx="100"
            cy="60"
            r="25"
            fill="currentColor"
            className="text-primary"
            stroke="currentColor"
            strokeWidth="2"
          />
        )}
        {head === "square" && (
          <rect
            x="75"
            y="35"
            width="50"
            height="50"
            fill="currentColor"
            className="text-primary"
            stroke="currentColor"
            strokeWidth="2"
            rx="5"
          />
        )}
        {head === "triangle" && (
          <polygon
            points="100,35 75,85 125,85"
            fill="currentColor"
            className="text-primary"
            stroke="currentColor"
            strokeWidth="2"
          />
        )}

        {/* Ojos */}
        <circle cx="90" cy="60" r="4" fill="currentColor" className="text-background" />
        <circle cx="110" cy="60" r="4" fill="currentColor" className="text-background" />

        {/* Luces (si están seleccionadas) */}
        {accessories.includes("lights") && (
          <g>
            <circle cx="85" cy="55" r="3" fill="currentColor" className="text-accent animate-pulse" />
            <circle cx="115" cy="55" r="3" fill="currentColor" className="text-accent animate-pulse" />
          </g>
        )}

        {/* Torso */}
        {torso === "large" && (
          <rect
            x="60"
            y="90"
            width="80"
            height="70"
            fill="currentColor"
            className="text-secondary"
            stroke="currentColor"
            strokeWidth="2"
            rx="8"
          />
        )}
        {torso === "small" && (
          <rect
            x="75"
            y="95"
            width="50"
            height="55"
            fill="currentColor"
            className="text-secondary"
            stroke="currentColor"
            strokeWidth="2"
            rx="6"
          />
        )}
        {torso === "metallic" && (
          <>
            <rect
              x="65"
              y="90"
              width="70"
              height="65"
              fill="currentColor"
              className="text-secondary"
              stroke="currentColor"
              strokeWidth="2"
              rx="8"
            />
            <line
              x1="70"
              y1="100"
              x2="130"
              y2="100"
              stroke="currentColor"
              strokeWidth="1"
              className="text-muted-foreground"
            />
            <line
              x1="70"
              y1="110"
              x2="130"
              y2="110"
              stroke="currentColor"
              strokeWidth="1"
              className="text-muted-foreground"
            />
            <line
              x1="70"
              y1="120"
              x2="130"
              y2="120"
              stroke="currentColor"
              strokeWidth="1"
              className="text-muted-foreground"
            />
          </>
        )}

        {/* Sensores (si están seleccionados) */}
        {accessories.includes("sensors") && (
          <g>
            <circle cx="80" cy="120" r="4" fill="currentColor" className="text-accent" />
            <circle cx="100" cy="120" r="4" fill="currentColor" className="text-accent" />
            <circle cx="120" cy="120" r="4" fill="currentColor" className="text-accent" />
          </g>
        )}

        {/* Brazos */}
        {arms === "long" && (
          <>
            <rect
              x="35"
              y="100"
              width="15"
              height="60"
              fill="currentColor"
              className="text-primary"
              stroke="currentColor"
              strokeWidth="2"
              rx="4"
            />
            <rect
              x="150"
              y="100"
              width="15"
              height="60"
              fill="currentColor"
              className="text-primary"
              stroke="currentColor"
              strokeWidth="2"
              rx="4"
            />
          </>
        )}
        {arms === "short" && (
          <>
            <rect
              x="45"
              y="105"
              width="12"
              height="40"
              fill="currentColor"
              className="text-primary"
              stroke="currentColor"
              strokeWidth="2"
              rx="4"
            />
            <rect
              x="143"
              y="105"
              width="12"
              height="40"
              fill="currentColor"
              className="text-primary"
              stroke="currentColor"
              strokeWidth="2"
              rx="4"
            />
          </>
        )}
        {arms === "tool" && (
          <>
            <rect
              x="40"
              y="100"
              width="14"
              height="50"
              fill="currentColor"
              className="text-primary"
              stroke="currentColor"
              strokeWidth="2"
              rx="4"
            />
            <rect
              x="146"
              y="100"
              width="14"
              height="50"
              fill="currentColor"
              className="text-primary"
              stroke="currentColor"
              strokeWidth="2"
              rx="4"
            />
            <circle cx="47" cy="155" r="6" fill="currentColor" className="text-accent" />
            <circle cx="153" cy="155" r="6" fill="currentColor" className="text-accent" />
          </>
        )}

        {/* Piernas */}
        {legs === "wheels" && (
          <>
            <circle
              cx="80"
              cy="190"
              r="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="text-primary"
            />
            <circle
              cx="120"
              cy="190"
              r="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="text-primary"
            />
            <circle cx="80" cy="190" r="8" fill="currentColor" className="text-muted" />
            <circle cx="120" cy="190" r="8" fill="currentColor" className="text-muted" />
          </>
        )}
        {legs === "stilts" && (
          <>
            <line x1="80" y1="165" x2="75" y2="220" stroke="currentColor" strokeWidth="4" className="text-primary" />
            <line x1="120" y1="165" x2="125" y2="220" stroke="currentColor" strokeWidth="4" className="text-primary" />
            <rect x="70" y="220" width="10" height="8" fill="currentColor" className="text-accent" rx="2" />
            <rect x="120" y="220" width="10" height="8" fill="currentColor" className="text-accent" rx="2" />
          </>
        )}
        {legs === "normal" && (
          <>
            <rect
              x="70"
              y="165"
              width="15"
              height="50"
              fill="currentColor"
              className="text-primary"
              stroke="currentColor"
              strokeWidth="2"
              rx="4"
            />
            <rect
              x="115"
              y="165"
              width="15"
              height="50"
              fill="currentColor"
              className="text-primary"
              stroke="currentColor"
              strokeWidth="2"
              rx="4"
            />
            <rect x="68" y="215" width="19" height="12" fill="currentColor" className="text-accent" rx="3" />
            <rect x="113" y="215" width="19" height="12" fill="currentColor" className="text-accent" rx="3" />
          </>
        )}
      </svg>
    </div>
  )
}
