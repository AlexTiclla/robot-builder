"use client"

import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface AccessoryOption {
  value: string
  label: string
  emoji: string
}

interface AccessorySelectorProps {
  title: string
  description: string
  options: AccessoryOption[]
  selected: string[]
  onToggle: (value: string) => void
  disabled?: boolean // deshabilita interacción
}

export function AccessorySelector({
  title,
  description,
  options,
  selected,
  onToggle,
  disabled = false,
}: AccessorySelectorProps) {
  return (
    <div className="space-y-4">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-balance">{title}</h2>
        <p className="text-muted-foreground text-pretty">{description}</p>
      </div>
      <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-4", disabled && "opacity-60")}>
        {options.map((option) => {
          const isSelected = selected.includes(option.value)
          return (
            <Card
              key={option.value}
              className={cn(
                "p-6 transition-all relative",
                disabled ? "cursor-not-allowed" : "cursor-pointer hover:scale-105 hover:shadow-lg",
                isSelected
                  ? "border-secondary bg-secondary/10 ring-2 ring-secondary"
                  : "border-border",
              )}
              onClick={() => {
                if (!disabled) onToggle(option.value)
              }}
            >
              {isSelected && (
                <div className="absolute top-2 right-2 w-6 h-6 bg-secondary rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-secondary-foreground" />
                </div>
              )}
              <div className="flex flex-col items-center gap-3">
                <span className="text-5xl">{option.emoji}</span>
                <span className="font-semibold text-center">{option.label}</span>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}