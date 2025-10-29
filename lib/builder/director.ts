// Director: orquesta el proceso de construcción con un Builder concreto.
// Permite cambiar el Builder en tiempo de ejecución.

import {
    type HeadType,
    type TorsoType,
    type ArmsType,
    type LegsType,
    type Accessory,
    type Robot,
  } from "../robot/types"
  import { type Builder } from "./builder"
  
  export class Director {
    private builder: Builder
  
    constructor(builder: Builder) {
      this.builder = builder
    }
  
    changeBuilder(builder: Builder): void {
      this.builder = builder
    }
  
    // Construye un robot completo con la receta "estándar"
    buildRobotCompleto(
      head: HeadType,
      torso: TorsoType,
      arms: ArmsType,
      legs: LegsType,
      accessories?: Accessory[]
    ): Robot {
      this.builder.reset()
      this.builder.setHead(head)
      this.builder.setTorso(torso)
      this.builder.setArms(arms)
      this.builder.setLegs(legs)
  
      // si hay accesorios, se añaden uno a uno
      if (accessories?.length) {
        accessories.forEach(a => this.builder.addAccessory(a))
      }
  
      return this.builder.build()
    }
  
    // Construye un robot sin accesorios (independiente del concrete builder)
    buildRobotSimple(
      head: HeadType,
      torso: TorsoType,
      arms: ArmsType,
      legs: LegsType
    ): Robot {
      this.builder.reset()
      this.builder.setHead(head)
      this.builder.setTorso(torso)
      this.builder.setArms(arms)
      this.builder.setLegs(legs)
      return this.builder.build()
    }
  }