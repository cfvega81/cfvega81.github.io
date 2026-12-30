---
locale: es
title: TUI de administración de licencias
description: "Interfaz de terminal para administrar License Server, cubriendo gestión de accesos, certificados, auditoría y ensamblados de confianza."
date: 2026-12-27
role: Desarrollador
stack: [Go, Bubble Tea, Lip Gloss]
aiAssisted: true
featured: false
diagram:
  caption: "Flujo de License Admin TUI"
  layers:
    - id: operator
      label: Operador
      detail: "Teclado · paleta de comandos"
    - id: tui
      label: License Admin TUI
      detail: "Go · Bubble Tea · Lip Gloss"
      highlight: true
    - id: server
      label: License Server
      detail: "API admin · X-Admin-Key"
  relations:
    - from: operator
      to: tui
      label: "Teclas · comandos"
    - from: tui
      to: server
      label: "HTTP admin"
    - from: server
      to: tui
      label: "Accesos · logs · certs"
---

## Resumen

Interfaz de terminal rápida y enfocada para administrar License Server sin depender de herramientas gráficas ni construir solicitudes HTTP manualmente.

## Capacidades

- Consultar accesos y ver su detalle.
- Crear, actualizar, habilitar, deshabilitar y eliminar accesos.
- Rotar certificados y generar localmente claves RSA-2048 y solicitudes CSR.
- Consultar logs de acceso y auditoría.
- Descargar ensamblados `LicenseTrust.dll` para producción o desarrollo.
- Operar íntegramente desde el teclado mediante acciones rápidas y comandos.

## Seguridad

El material generado del cliente se guarda en `LICENSE_CLIENT_DIR/<deviceId>/`, con la clave privada creada con permisos `0600`.

## Desarrollo asistido por IA

Desarrollado con flujos de desarrollo asistido por IA.
