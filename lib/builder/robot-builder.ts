// ConcreteBuilder: construcción estándar que acepta accesorios.

import {
  type HeadType,
  type TorsoType,
  type ArmsType,
  type LegsType,
  type Accessory,
  type Robot,
  type RobotParts,
} from "../robot/types"
import { type Builder } from "./builder"

export class RobotBuilder implements Builder {
  protected parts: RobotParts = { accessories: [] }

  reset(): void {
    this.parts = { accessories: [] }
  }

  setHead(head: HeadType): this {
    this.parts.head = head
    return this
  }

  setTorso(torso: TorsoType): this {
    this.parts.torso = torso
    return this
  }

  setArms(arms: ArmsType): this {
    this.parts.arms = arms
    return this
  }

  setLegs(legs: LegsType): this {
    this.parts.legs = legs
    return this
  }

  addAccessory(accessory: Accessory): this {
    if (!this.parts.accessories.includes(accessory)) {
      this.parts.accessories.push(accessory)
    }
    return this
  }

  removeAccessory(accessory: Accessory): this {
    this.parts.accessories = this.parts.accessories.filter((a) => a !== accessory)
    return this
  }

  build(): Robot {
    const name = this.generateName()
    const description = this.generateDescription()
    return { parts: { ...this.parts }, name, description }
  }

  // Métodos auxiliares para crear nombre/descripcion "temáticos"
  protected generateName(): string {
    const prefixes = ["Robo", "Mech", "Bot", "Cyber", "Auto"]
    const suffixes = ["tron", "matic", "droid", "naut", "bot"]
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)]
    const suffix = suffixes[Math.floor(Math.random() * suffixes.length)]
    return `${prefix}-${suffix}`
  }

  protected generateDescription(): string {
    const { head, torso, arms, legs, accessories } = this.parts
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