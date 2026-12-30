---
locale: en
title: Transportation Management System (2009–2020)
description: "Transportation management system covering trips, settlements and electronic invoicing (CFDI)."
date: 2009-06-01
role: Full Stack Developer
stack: [Silverlight, C#, SQL Server, Entity Framework]
featured: false
diagram:
  caption: "Transportation Management System flow"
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
      label: "Communication"
    - from: b
      to: c
      label: "Persistence"
---

## Overview

Transportation management system covering trips, settlements and electronic invoicing (CFDI), built with Silverlight, C#, SQL Server and Entity Framework.

## Period

Jun. 2009 – Dec. 2020.
