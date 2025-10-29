// Catálogos usados por la UI para listar opciones de construcción

import {
    type HeadType,
    type TorsoType,
    type ArmsType,
    type LegsType,
    type Accessory,
  } from "./types"
  
  export const robotOptions = {
    heads: [
      { value: "round" as HeadType, label: "Redonda", emoji: "⚪" },
      { value: "square" as HeadType, label: "Cuadrada", emoji: "⬜" },
      { value: "triangle" as HeadType, label: "Triangular", emoji: "🔺" },
    ],
    torsos: [
      { value: "large" as TorsoType, label: "Grande", emoji: "📦" },
      { value: "small" as TorsoType, label: "Pequeño", emoji: "📫" },
      { value: "metallic" as TorsoType, label: "Metálico", emoji: "🔩" },
    ],
    arms: [
      { value: "long" as ArmsType, label: "Largos", emoji: "🦾" },
      { value: "short" as ArmsType, label: "Cortos", emoji: "💪" },
      { value: "tool" as ArmsType, label: "Con Herramienta", emoji: "🔧" },
    ],
    legs: [
      { value: "wheels" as LegsType, label: "Ruedas", emoji: "⚙️" },
      { value: "stilts" as LegsType, label: "Zancos", emoji: "🦿" },
      { value: "normal" as LegsType, label: "Normales", emoji: "👟" },
    ],
    accessories: [
      { value: "antenna" as Accessory, label: "Antena", emoji: "📡" },
      { value: "lights" as Accessory, label: "Luces", emoji: "💡" },
      { value: "sensors" as Accessory, label: "Sensores", emoji: "👁️" },
    ],
  }