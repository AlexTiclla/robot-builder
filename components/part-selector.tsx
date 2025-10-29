"use client"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface PartOption {
  value: string
  label: string
  emoji: string
}

interface PartSelectorProps {
  title: string
  description: string
  options: PartOption[]
  selected?: string
  onSelect: (value: string) => void
}

export function PartSelector({ title, description, options, selected, onSelect }: PartSelectorProps) {
  return (
    <div className="space-y-4">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-balance">{title}</h2>
        <p className="text-muted-foreground text-pretty">{description}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {options.map((option) => (
          <Card
            key={option.value}
            className={cn(
              "p-6 cursor-pointer transition-all hover:scale-105 hover:shadow-lg",
              selected === option.value
                ? "border-primary bg-primary/5 ring-2 ring-primary"
                : "border-border hover:border-primary/50",
            )}
            onClick={() => onSelect(option.value)}
          >
            <div className="flex flex-col items-center gap-3">
              <span className="text-5xl">{option.emoji}</span>
              <span className="font-semibold text-center">{option.label}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
