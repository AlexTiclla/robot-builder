// ConcreteBuilder: construcción que no permite accesorios.
// Los métodos de accesorios no hacen nada y el resultado siempre viene sin accesorios.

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
  import { RobotSimple } from "../robot/robot-simple"
  
  export class SinAccesoriosBuilder implements Builder {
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
  
    addAccessory(_accessory: Accessory): this {
      // Ignora accesorios
      return this
    }
  
    removeAccessory(_accessory: Accessory): this {
      // Ignora accesorios
      return this
    }
  
    build(): RobotSimple {
      // Garantiza que no haya accesorios
      this.parts.accessories = []
      const name = RobotSimple.generateName()
      const description = RobotSimple.generateDescription(this.parts)
      
      return new RobotSimple({ ...this.parts }, name, description)
    }
  
 
  }