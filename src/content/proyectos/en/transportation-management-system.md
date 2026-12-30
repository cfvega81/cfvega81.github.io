---
locale: en
title: "Transportation Management System: Carta Porte and CFDI 4.0"
description: "Adaptations for Carta Porte and CFDI 4.0, plus a document manager module using the SAGA pattern and SignalR."
date: 2021-06-01
role: Full Stack Developer
stack: [Carta Porte, CFDI 4.0, SAGA, SignalR]
featured: true
diagram:
  caption: "Transportation Management System flow"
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

## Overview

Transportation management system adaptations for Carta Porte and CFDI 4.0, including a document manager module.

## Scope

- Carta Porte adaptations.
- CFDI 4.0 adaptations.
- Document manager module with the SAGA pattern and SignalR.

## Period

Jun. 2021 – Present.
