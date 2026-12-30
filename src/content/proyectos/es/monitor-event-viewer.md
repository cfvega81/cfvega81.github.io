---
locale: es
title: Visor de eventos del Monitor (WindowsEventGadget)
description: "Gadget WPF para Windows que muestra eventos locales del Visor de eventos como una conversación y controla el monitoreo mediante seis comandos."
date: 2026-12-28
role: Desarrollador
stack: [.NET 10, WPF, MVVM, Windows Event Log, xUnit]
aiAssisted: true
featured: false
diagram:
  caption: "Capas de WindowsEventGadget"
  layers:
    - id: source
      label: Visor de eventos
      detail: "Canales locales de eventos"
    - id: reader
      label: Lector incremental
      detail: "Extracción de solo lectura"
      highlight: true
    - id: state
      label: Checkpoints y dedupe
      detail: "Ámbitos de filtro · dedupe acotado"
    - id: ui
      label: UI WPF / MVVM
      detail: "Conversación · comandos · bandeja"
    - id: storage
      label: Persistencia JSON local
      detail: "Preferencias · checkpoints"
  relations:
    - from: source
      to: reader
      label: Eventos
    - from: reader
      to: state
      label: Lotes
    - from: state
      to: ui
      label: Conversación
    - from: ui
      to: storage
      label: Escrituras atómicas
    - from: storage
      to: ui
      label: Restaurar estado
---

## Resumen

Gadget WPF para Windows que muestra eventos locales del Visor de eventos como una conversación y permite controlar el monitoreo mediante seis comandos.

## Funcionalidad

- Lectura incremental y de solo lectura de eventos con `System.Diagnostics.Eventing.Reader`.
- Comandos `/on`, `/off`, `/refresh`, `/refresh-now`, `/filter` y `/help`.
- Checkpoints por ámbito de filtro, deduplicación acotada y una sola extracción simultánea.
- Interfaz WPF/MVVM con temas, bandeja del sistema, Always on Top, historial de comandos y detalle de eventos.
- Persistencia JSON local de preferencias y checkpoints mediante escrituras atómicas.
- Pruebas unitarias para dominio, comandos, configuración, concurrencia, cancelación y recuperación.

## Desarrollo asistido por IA

Desarrollado con flujos de desarrollo asistido por IA.
