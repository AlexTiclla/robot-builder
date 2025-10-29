import { Card } from "@/components/ui/card"
import type { Robot } from "@/lib/builder/robot-builder"
import { RobotVisual } from "./robot-visual"
import { Badge } from "@/components/ui/badge"

interface RobotSummaryProps {
  robot: Robot
}

export function RobotSummary({ robot }: RobotSummaryProps) {
  const { parts, name, description } = robot

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-balance">¡Robot Completado! 🎉</h2>
        <p className="text-muted-foreground text-pretty">Tu robot personalizado está listo para la acción</p>
      </div>

      <Card className="p-8 space-y-6">
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-bold text-primary">{name}</h3>
          <p className="text-muted-foreground leading-relaxed">{description}</p>
        </div>

        <RobotVisual parts={parts} />

        <div className="space-y-4">
          <h4 className="font-semibold text-center">Especificaciones Técnicas</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Cabeza</p>
              <Badge variant="secondary" className="w-full justify-center">
                {parts.head}
              </Badge>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Torso</p>
              <Badge variant="secondary" className="w-full justify-center">
                {parts.torso}
              </Badge>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Brazos</p>
              <Badge variant="secondary" className="w-full justify-center">
                {parts.arms}
              </Badge>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Piernas</p>
              <Badge variant="secondary" className="w-full justify-center">
                {parts.legs}
              </Badge>
            </div>
          </div>
          {parts.accessories.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground text-center">Accesorios</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {parts.accessories.map((acc) => (
                  <Badge key={acc} variant="outline">
                    {acc}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>

      <Card className="p-6 bg-muted/50">
        <div className="space-y-3">
          <h4 className="font-semibold flex items-center gap-2">
            <span className="text-xl">💡</span>
            Patrón de Diseño: Builder
          </h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Este ejemplo ilustra el <strong>patrón Builder</strong>, que permite construir objetos complejos paso a
            paso. En lugar de crear un robot con un constructor gigante, el Builder te permite configurar cada parte de
            forma independiente y flexible, generando diferentes combinaciones sin necesidad de múltiples constructores.
          </p>
        </div>
      </Card>
    </div>
  )
}
