"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { StepIndicator } from "@/components/step-indicator"
import { PartSelector } from "@/components/part-selector"
import { AccessorySelector } from "@/components/accessory-selector"
import { RobotSummary } from "@/components/robot-summary"
import { RobotVisual } from "@/components/robot-visual"
import {
  Director,
  RobotBuilder,
  SinAccesoriosBuilder,
  robotOptions,
  type HeadType,
  type TorsoType,
  type ArmsType,
  type LegsType,
  type Accessory,
  type Robot,
} from "@/lib"
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from "lucide-react"
import { RobotSimple } from "@/lib/robot/robot-simple"
import { RobotCompleto } from "@/lib/robot/robot-completo"

const steps = ["Cabeza", "Torso", "Brazos", "Piernas", "Accesorios", "Resumen"]

export default function RobotBuilderPage() {
  const [currentStep, setCurrentStep] = useState(0)

  // Usamos Director con un ConcreteBuilder por defecto (RobotBuilder).
  // Instanciamos al director en el cliente, en la interfaz.
  const [director] = useState(() => new Director(new RobotBuilder()))

  // Ponemos a las variables usenoaccessorie y setUseNoAccessories a false
  // es decir se usan accesorios por defecto
  const [useNoAccessories, setUseNoAccessories] = useState(false)

  // Estado UI: guardamos las elecciones y recién al final construimos con el Director.
  const [selectedHead, setSelectedHead] = useState<HeadType>()
  const [selectedTorso, setSelectedTorso] = useState<TorsoType>()
  const [selectedArms, setSelectedArms] = useState<ArmsType>()
  const [selectedLegs, setSelectedLegs] = useState<LegsType>()
  const [selectedAccessories, setSelectedAccessories] = useState<Accessory[]>([])
  const [finalRobot, setFinalRobot] = useState<RobotCompleto | RobotSimple | null>(null)


  // Metodoo para cambiar el Builder al director. Cambia a Robot Completo.
  const switchToStandard = () => {
    director.changeBuilder(new RobotBuilder())
    setUseNoAccessories(false)
  }

  // Metodoo para cambiar el Builder al director. Cambia a Robot Simple.
  const switchToNoAccessories = () => {
    // Cuando se presiona 'Sin accesorios', se cambia el Builder a SinAccesoriosBuilder, que usa el
    director.changeBuilder(new SinAccesoriosBuilder())
    setUseNoAccessories(true)
    setSelectedAccessories([]) // cuando se presiona -Sin accesorios- se setea el array selectedaccessories a vacio.
  }

  // Aqui es donde se construye el robot con el Director y el Builder activo
  // Aqui es donde, cuando se esta en el ultimo paso, se construye el robot
  const handleNext = () => {
    if (currentStep === steps.length - 1) {
      let robot;
      if (useNoAccessories) {
        robot = director.buildRobotSimple(
          selectedHead!,
          selectedTorso!,
          selectedArms!,
          selectedLegs!
        );
      } else {
        robot = director.buildRobotCompleto(
          selectedHead!,
          selectedTorso!,
          selectedArms!,
          selectedLegs!,
          selectedAccessories
        );
      }
      setFinalRobot(robot);
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1)
  }

  const handleReset = () => {
    // No llamamos a reset sobre el builder: Director construye al final con los valores actuales.
    setCurrentStep(0)
    setSelectedHead(undefined)
    setSelectedTorso(undefined)
    setSelectedArms(undefined)
    setSelectedLegs(undefined)
    setSelectedAccessories([])
    setFinalRobot(null)
  }

  const handleHeadSelect = (head: string) => {
    setSelectedHead(head as HeadType)
  }

  const handleTorsoSelect = (torso: string) => {
    setSelectedTorso(torso as TorsoType)
  }

  const handleArmsSelect = (arms: string) => {
    setSelectedArms(arms as ArmsType)
  }

  const handleLegsSelect = (legs: string) => {
    setSelectedLegs(legs as LegsType)
  }

  const handleAccessoryToggle = (accessory: string) => {
    if (useNoAccessories) return // bloquear en modo sin accesorios
    const acc = accessory as Accessory
    if (selectedAccessories.includes(acc)) {
      setSelectedAccessories((prev) => prev.filter((a) => a !== acc))
    } else {
      setSelectedAccessories((prev) => [...prev, acc])
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return !!selectedHead
      case 1:
        return !!selectedTorso
      case 2:
        return !!selectedArms
      case 3:
        return !!selectedLegs
      case 4:
        return true // Accesorios son opcionales
      default:
        return true
    }
  }

  if (finalRobot) {
    return (
      <main className="min-h-screen bg-background py-8 px-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <RobotSummary robot={finalRobot} />
          <div className="flex justify-center">
            <Button onClick={handleReset} size="lg" className="gap-2">
              <RotateCcw className="w-5 h-5" />
              Construir Otro Robot
            </Button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold text-balance">Constructor de Robots</h1>
          </div>
          <p className="text-lg text-muted-foreground text-pretty">
            Construye tu robot personalizado paso a paso usando el patrón Builder
          </p>

          {/* Selector de ConcreteBuilder controlado por el Director */}
          <div className="flex items-center justify-center gap-2 pt-2">
            <Button
              variant={useNoAccessories ? "outline" : "default"}
              onClick={switchToStandard}
              size="sm"
            >
              Con accesorios
            </Button>
            <Button
              variant={useNoAccessories ? "default" : "outline"}
              onClick={switchToNoAccessories}
              size="sm"
            >
              Sin accesorios
            </Button>
          </div>
        </div>

        {/* Step Indicator */}
        <StepIndicator steps={steps} currentStep={currentStep} />

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Selection Area */}
          <div className="space-y-6">
            <Card className="p-6">
              {currentStep === 0 && (
                <PartSelector
                  title="Selecciona la Cabeza"
                  description="Elige el tipo de cabeza para tu robot"
                  options={robotOptions.heads}
                  selected={selectedHead}
                  onSelect={handleHeadSelect}
                />
              )}

              {currentStep === 1 && (
                <PartSelector
                  title="Selecciona el Torso"
                  description="Elige el tipo de torso para tu robot"
                  options={robotOptions.torsos}
                  selected={selectedTorso}
                  onSelect={handleTorsoSelect}
                />
              )}

              {currentStep === 2 && (
                <PartSelector
                  title="Selecciona los Brazos"
                  description="Elige el tipo de brazos para tu robot"
                  options={robotOptions.arms}
                  selected={selectedArms}
                  onSelect={handleArmsSelect}
                />
              )}

              {currentStep === 3 && (
                <PartSelector
                  title="Selecciona las Piernas"
                  description="Elige el tipo de piernas para tu robot"
                  options={robotOptions.legs}
                  selected={selectedLegs}
                  onSelect={handleLegsSelect}
                />
              )}

              {currentStep === 4 && (
                <AccessorySelector
                  title="Agrega Accesorios"
                  description={
                    useNoAccessories
                      ? "Este modo ignora accesorios al construir."
                      : "Selecciona accesorios opcionales (puedes elegir varios)"
                  }
                  options={robotOptions.accessories}
                  selected={selectedAccessories}
                  onToggle={handleAccessoryToggle}
                  disabled={useNoAccessories}
                />
              )}
            </Card>

            {/* Navigation Buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 0}
                className="flex-1 gap-2 bg-transparent"
              >
                <ArrowLeft className="w-4 h-4" />
                Anterior
              </Button>
              <Button onClick={handleNext} disabled={!canProceed()} className="flex-1 gap-2">
                {currentStep === steps.length - 1 ? "Finalizar" : "Siguiente"}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Right: Preview Area */}
          <div className="space-y-4">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4 text-center">Vista Previa</h3>
              <RobotVisual
                parts={{
                  head: selectedHead,
                  torso: selectedTorso,
                  arms: selectedArms,
                  legs: selectedLegs,
                  accessories: selectedAccessories,
                }}
              />
            </Card>

            <Card className="p-4 bg-muted/50">
              <div className="space-y-2">
                <h4 className="font-semibold text-sm">Progreso de Construcción</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cabeza:</span>
                    <span className="font-medium">{selectedHead || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Torso:</span>
                    <span className="font-medium">{selectedTorso || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Brazos:</span>
                    <span className="font-medium">{selectedArms || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Piernas:</span>
                    <span className="font-medium">{selectedLegs || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Accesorios:</span>
                    <span className="font-medium">
                      {selectedAccessories.length > 0 ? selectedAccessories.length : "—"}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}