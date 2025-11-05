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
import { RobotCompleto } from "../robot/robot-completo"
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

  build(): RobotCompleto {
    const name = RobotCompleto.generateName()
    const description = RobotCompleto.generateDescription(this.parts)
    return new RobotCompleto({ ...this.parts }, name, description) 
  }

 
}