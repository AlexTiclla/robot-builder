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
  import { RobotCompleto } from "../robot/robot-completo"
  import { RobotSimple } from "../robot/robot-simple"

  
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
    ): RobotCompleto {
      this.builder.reset()
      // Setea las partes del robot, con la clase builder
      this.builder.setHead(head)
      this.builder.setTorso(torso)
      this.builder.setArms(arms)
      this.builder.setLegs(legs)
  
      // si hay accesorios, se añaden uno a uno
      // Es un robot completo, asi que hay accesorios o no
      if (accessories?.length) {
        accessories.forEach(a => this.builder.addAccessory(a))
      }
  
      return this.builder.build() as RobotCompleto
    }
  
    // Construye un robot sin accesorios (independiente del concrete builder)
    buildRobotSimple( // este esta en vano entonces.
      head: HeadType,
      torso: TorsoType,
      arms: ArmsType,
      legs: LegsType
    ): RobotSimple {
      // Resete el builder
      this.builder.reset()

      // Setea las partes del robot simple, cabeza, torso, brazos, piernas
      this.builder.setHead(head)
      this.builder.setTorso(torso)
      this.builder.setArms(arms)
      this.builder.setLegs(legs)

      // hace build del robot simple
      return this.builder.build() as RobotSimple
    }
  }