---
locale: es
title: "Sistema de gestión de transporte: Carta Porte y CFDI 4.0"
description: "Adecuaciones para Carta Porte y CFDI 4.0, además de un módulo de gestor de documentos con patrón SAGA y SignalR."
date: 2021-06-01
role: Desarrollador Full Stack
stack: [Carta Porte, CFDI 4.0, SAGA, SignalR]
featured: true
diagram:
  caption: "Flujo de sistema de gestión de transporte"
  layers:
    - id: a
      label: Frontend
      detail: "Aurelia.IO · Typescript"
    - id: b
      label: Backend
      detail: ".Net Core · Web Api · C# · Entity Framework · SignalR · SAGA"
    - id: c
      label: Database
      detail: "PostgreSQL"
  relations:
    - from: a
      to: b
      label: "Communication"
    - from: b
      to: c
      label: "Persistence"
---

## Resumen

Adecuaciones del sistema de gestión de transporte para Carta Porte y CFDI 4.0, incluyendo un módulo de gestor de documentos.

## Alcance

- Adecuaciones para Carta Porte.
- Adecuaciones para CFDI 4.0.
- Módulo de gestor de documentos con patrón SAGA y SignalR.

## Periodo

Jun. 2021 – Actualidad.
