---
locale: es
title: Modernización del sistema de gestión de transporte
description: "Modernización de un sistema de gestión de transporte de Silverlight y SQL Server a Aurelia, ASP.NET Core, EF Core y PostgreSQL."
date: 2021-01-01
role: Desarrollador Full Stack
stack: [Aurelia, ASP.NET Core, EF Core, PostgreSQL, GitHub Actions, IIS]
featured: false
diagram:
  caption: "Flujo de sistema de gestión de transporte"
  layers:
    - id: a
      label: Frontend
      detail: "Aurelia.IO · Typescript"
    - id: b
      label: Backend
      detail: ".Net Core · Web Api · C# · Entity Framework"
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

Modernización de un sistema de gestión de transporte de Silverlight y SQL Server a Aurelia, ASP.NET Core, EF Core y PostgreSQL.

## Alcance

- Migración de Silverlight y SQL Server a Aurelia, ASP.NET Core, EF Core y PostgreSQL.
- Automatización de despliegues con GitHub Actions e IIS.

## Periodo

Ene. 2021 – Jun. 2021.
