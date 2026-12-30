---
locale: en
title: Financial Document Management
description: "Financial document management solution for a financial institution, with authentication, authorization and enterprise messaging integration."
date: 2018-06-01
role: Senior Non-SAP Developer
stack: [Blazor 10, .NET 10, C#, Clean Architecture, MediatR, EF Core, ADO.NET, SQL Server, Keycloak, OpenID Connect, JWT, IBM MQ]
featured: true
diagram:
  caption: "Financial Document Management flow"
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
      label: "Communication"
    - from: b
      to: c
      label: "Persistence"
---

## Overview

Financial document management solution for a financial institution, developed at NEORIS with Blazor 10, .NET 10, C#, Clean Architecture, MediatR, EF Core, ADO.NET and SQL Server.

## Integration

Authentication and authorization with Keycloak, OpenID Connect and JWT, and enterprise messaging with IBM MQ.

## Context

Developed at NEORIS (Jun. 2018 – Present).
