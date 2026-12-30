---
locale: en
title: Transportation Management System Modernization
description: "Modernization of a transportation management system from Silverlight and SQL Server to Aurelia, ASP.NET Core, EF Core and PostgreSQL."
date: 2021-01-01
role: Full Stack Developer
stack: [Aurelia, ASP.NET Core, EF Core, PostgreSQL, GitHub Actions, IIS]
featured: false
diagram:
  caption: "Transportation Management System flow"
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

## Overview

Modernization of a transportation management system from Silverlight and SQL Server to Aurelia, ASP.NET Core, EF Core and PostgreSQL.

## Scope

- Migration from Silverlight and SQL Server to Aurelia, ASP.NET Core, EF Core and PostgreSQL.
- Deployment automation with GitHub Actions and IIS.

## Period

Jan. 2021 – Jun. 2021.
