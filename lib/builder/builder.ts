// Interfaz del Builder según el patrón Builder clásico.
// Define el contrato para construir partes del robot y producir el resultado final.
import {
  type HeadType,
  type TorsoType,
  type ArmsType,
  type LegsType,
  type Accessory,
  type Robot,
} from "../robot/types"

export interface Builder {
  reset(): void
  setHead(head: HeadType): this
  setTorso(torso: TorsoType): this
  setArms(arms: ArmsType): this
  setLegs(legs: LegsType): this
  addAccessory(accessory: Accessory): this
  removeAccessory(accessory: Accessory): this
  // Al ser una intterfaz, no se implementa el metodo build.
  build(): unknown
}