// Tipos del dominio y entidades base del Robot

export type HeadType = "round" | "square" | "triangle"
export type TorsoType = "large" | "small" | "metallic"
export type ArmsType = "long" | "short" | "tool"
export type LegsType = "wheels" | "stilts" | "normal"
export type Accessory = "antenna" | "lights" | "sensors"

// Conjunto de partes seleccionables para construir un robot
export interface RobotParts {
  head?: HeadType
  torso?: TorsoType
  arms?: ArmsType
  legs?: LegsType
  accessories: Accessory[]
}

// Entidad resultante del proceso de construcción
export interface Robot {
  parts: RobotParts
  name: string
  description: string
}