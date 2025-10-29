# Generador de Robots con Patrón Builder (Next.js + TypeScript)

Este proyecto implementa de forma visual y práctica el **patrón de diseño Builder** mediante una aplicación web moderna desarrollada con **Next.js** y **TypeScript**. Permite construir robots personalizados paso a paso, eligiendo distintas partes y accesorios, y observando los resultados en tiempo real.

---

## ¿De qué trata el proyecto?

La aplicación permite al usuario armar robots personalizados seleccionando cabeza, torso, brazos, piernas y accesorios. Utilizando el patrón Builder, se garantiza flexibilidad y claridad en la construcción de objetos complejos (robots). Además, el proceso es 100% visual, pensado para aprendizaje y para demostrar buenas prácticas de arquitectura frontend.

---

## Estructura real del proyecto

```
robot-builder/
│
├─ app/                # Páginas principales (estructura Next.js)
│   ├─ layout.tsx      # Layout general de la app
│   ├─ page.tsx        # Página principal: interfaz del constructor visual
│   └─ globals.css     # Estilos globales con Tailwind CSS
│
├─ components/         # Componentes UI reutilizables/modulares
│   ├─ part-selector.tsx         # Selección de partes del robot (cabeza, torso...)
│   ├─ accessory-selector.tsx    # Selección de accesorios
│   ├─ robot-summary.tsx         # Resumen del robot construido y explicación de Builder
│   ├─ robot-visual.tsx          # Visualización SVG dinámica del robot
│   ├─ step-indicator.tsx        # Indicador de pasos del proceso
│   ├─ theme-provider.tsx        # Temas (luz/oscuro)
│   └─ ui/                       # Biblioteca UI (botones, tarjetas, inputs...)
│
├─ hooks/              # Hooks personalizados (por ejemplo, para toast o mobile)
│
├─ lib/                # Lógica principal de negocio
│   ├─ robot-builder.ts # Implementación del patrón Builder (clase RobotBuilder)
│   └─ utils.ts         # Utilidades varias
│
├─ public/             # Imágenes y recursos públicos
│
├─ styles/             # Estilos globales (Tailwind, CSS custom)
│
├─ package.json        # Dependencias y scripts
├─ tsconfig.json       # Configuración de TypeScript
├─ next.config.mjs     # Configuración de Next.js
└─ readme.md           # Este archivo
```

---

## ¿Cómo funciona?

- **Selección de partes:** El usuario elige el tipo de cabeza, torso, brazos, piernas y varios accesorios para su robot, paso a paso (Wizard de selección).
- **Visualización:** Cada elección se refleja inmediatamente en una visualización SVG del robot.
- **Builder Pattern:**
  - Toda la lógica para construir el robot reside en `lib/robot-builder.ts`.
  - Se utiliza una clase `RobotBuilder` que encapsula los métodos para fijar parte por parte, añadir accesorios, y finalmente construir un objeto `Robot` completo.
- **Resumen:** Al finalizar, se muestra un resumen del robot y una breve explicación del patrón Builder aplicado.

---

## Uso rápido

1. Instala dependencias:

```bash
pnpm install  # o npm install / yarn install
```

2. Ejecuta en modo desarrollo:

```bash
pnpm dev  # o npm run dev / yarn dev
```

3. Abre en tu navegador:

```
http://localhost:3000
```

---

## Objetivo pedagógico

- Practicar el **patrón Builder** en TypeScript.
- Separar claramente la lógica de construcción (builder) de la presentación (UI).
- Experimentar con componentes visuales y arquitectura moderna de aplicaciones frontend (Next.js, React).

---

## Extensiones posibles

- Mejorar la personalización visual o animaciones.
- Guardar los robots armados y compartirlos.
- Añadir más partes, accesorios o variedad visual.
- Adaptar el tema (soporte para dark mode).

---

¿Listo para construir tu propio robot? 🤖