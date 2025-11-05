import { type RobotParts } from "./types"

// Product1: Robot Completo (con accesorios)
export class RobotCompleto {
  constructor(
    public parts: RobotParts,
    public name: string,
    public description: string
  ) {}

  // Métodos estáticos para generar nombre y descripción
  static generateName(): string {
    const prefixes = ["Robo", "Mech", "Bot", "Cyber", "Auto"]
    const suffixes = ["tron", "matic", "droid", "naut", "bot"]
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)]
    const suffix = suffixes[Math.floor(Math.random() * suffixes.length)]
    return `${prefix}-${suffix}`
  }

  static generateDescription(parts: RobotParts): string {
    const { head, torso, arms, legs, accessories } = parts
    let desc = "Un robot único con "

    if (head === "round") desc += "cabeza redonda y amigable, "
    if (head === "square") desc += "cabeza cuadrada y robusta, "
    if (head === "triangle") desc += "cabeza triangular y aerodinámica, "

    if (torso === "large") desc += "torso grande y resistente, "
    if (torso === "small") desc += "torso compacto y ágil, "
    if (torso === "metallic") desc += "torso metálico brillante, "

    if (arms === "long") desc += "brazos largos para alcance extendido, "
    if (arms === "short") desc += "brazos cortos y precisos, "
    if (arms === "tool") desc += "brazos con herramientas integradas, "

    if (legs === "wheels") desc += "y ruedas para movilidad rápida"
    if (legs === "stilts") desc += "y zancos para terreno irregular"
    if (legs === "normal") desc += "y piernas normales para estabilidad"

    if (accessories.length > 0) {
      desc += ". Equipado con: " + accessories.join(", ")
    }

    desc += "."
    return desc
  }
}