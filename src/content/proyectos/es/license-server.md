---
locale: es
title: Servidor de licencias
description: "Servicio central de licenciamiento para el ecosistema Monitor que emite leases firmados con RSA, administra el ciclo de vida de accesos y genera el ancla de confianza LicenseTrust."
date: 2026-12-27
role: Desarrollador
stack: [.NET 10, ASP.NET Core, SQLite, Roslyn, xUnit]
aiAssisted: true
featured: true
diagram:
  caption: "Arquitectura de License Server"
  layers:
    - id: clients
      label: Clientes
      detail: "Monitor · herramientas admin"
    - id: api
      label: API de licencias
      detail: "Lease · endpoints admin"
      highlight: true
    - id: storage
      label: Datos y llaves
      detail: "SQLite · CA · auditoría"
    - id: trust
      label: Ancla de confianza
      detail: "LicenseTrust.dll"
  relations:
    - from: clients
      to: api
      label: "Lease firmado · API admin"
    - from: api
      to: storage
      label: "Accesos · auditoría · CA"
    - from: api
      to: trust
      label: "Ensamblado generado"
---

## Resumen

Servicio central de licenciamiento para el ecosistema Monitor. Emite leases firmados criptográficamente (RSA) a clientes registrados, administra el ciclo de vida de los accesos y distribuye el ancla de confianza LicenseTrust que valida los leases sin recompilar el cliente. Es fail-closed por diseño.

## Capacidades

- Emite leases firmados con RSA (`POST /lease`) con vigencia configurable, validación de firma del cliente, identidad registrada, nonce anti-replay y ventana de reloj.
- Administra accesos (`/admin/*`): alta, listado, edición, habilitación, deshabilitación, baja, rotación de certificados y consulta de auditoría.
- Gestiona certificados internos: CA raíz e intermedia con claves cifradas por passphrase y certificados de cliente emitidos mediante CSR.
- Genera `LicenseTrust.dll` en memoria con Roslyn, incluyendo la URL del servidor y el pin de su clave pública.
- Protege la administración con `X-Admin-Key` mediante comparación en tiempo constante, allowlists de IP y rate limiting dedicado.
- Persiste accesos, auditoría, logs de acceso y revocaciones en SQLite.

## Desarrollo asistido por IA

Desarrollado con flujos de desarrollo asistido por IA.
