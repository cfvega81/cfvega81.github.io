---
locale: es
title: Sistema de gestión de transporte (2009–2020)
description: "Sistema de gestión de transporte con viajes, liquidaciones y facturación electrónica (CFDI)."
date: 2009-06-01
role: Desarrollador Full Stack
stack: [Silverlight, C#, SQL Server, Entity Framework]
featured: false
diagram:
  caption: "Flujo de sistema de gestión de transporte"
  layers:
    - id: a
      label: Frontend
      detail: "Silverlight · C#"
    - id: b
      label: Backend
      detail: "WCF · C# · Entity Framework"
    - id: c
      label: Database
      detail: "MS SQL Server"
  relations:
    - from: a
      to: b
      label: "Comunicación"
    - from: b
      to: c
      label: "Persistencia"

---

## Resumen

Sistema de gestión de transporte con viajes, liquidaciones y facturación electrónica (CFDI), construido con Silverlight, C#, SQL Server y Entity Framework.

## Periodo

Jun. 2009 – Dic. 2020.
