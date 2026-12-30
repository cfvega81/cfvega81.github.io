---
locale: es
title: Gestión de documentos financieros
description: "Solución de manejo de documentos financieros para una institución financiera, con integración de autenticación, autorización y mensajería empresarial."
date: 2018-06-01
role: Desarrollador Sr. Non SAP
stack: [Blazor 10, .NET 10, C#, Clean Architecture, MediatR, EF Core, ADO.NET, SQL Server, Keycloak, OpenID Connect, JWT, IBM MQ]
featured: true
diagram:
  caption: "Flujo de Gestión de documentos financieros"
  layers:
    - id: a
      label: Frontend
      detail: "Blazor"
    - id: b
      label: Backend
      detail: ".Net 10 · C# · ADO.Net · CQRS"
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

Solución de manejo de documentos financieros para una institución financiera, desarrollada en NEORIS con Blazor 10, .NET 10, C#, Clean Architecture, MediatR, EF Core, ADO.NET y SQL Server.

## Integración

Autenticación y autorización con Keycloak, OpenID Connect y JWT, y mensajería empresarial con IBM MQ.

## Contexto

Desarrollado en NEORIS (Jun. 2018 – Actualidad).
