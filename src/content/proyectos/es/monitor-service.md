---
locale: es
title: Servicio de monitoreo
description: "Servicio de monitoreo para Windows que ejecuta chequeos periódicos, evalúa la evidencia con reglas deterministas y genera un reporte PDF con narrativa de diagnóstico asistida por IA opcional."
date: 2026-12-27
role: Desarrollador
stack: [.NET 10, Windows Service, SQLite, FTS5, QuestPDF, xUnit]
aiAssisted: true
featured: false
diagram:
  caption: "Flujo de Monitor Service"
  layers:
    - id: collectors
      label: Colectores
      detail: "Disco · memoria · Defender · logs"
    - id: engine
      label: Motor determinista
      detail: "Evaluadores · FTS5 · narrativa IA"
      highlight: true
    - id: outputs
      label: Reporte e historial
      detail: "PDF · SQLite"
    - id: delivery
      label: Entrega
      detail: "SMTP · retención"
  relations:
    - from: collectors
      to: engine
      label: Evidencia
    - from: engine
      to: outputs
      label: Resultados
    - from: outputs
      to: delivery
      label: Reporte PDF
---

## Resumen

Servicio de monitoreo para Windows que ejecuta chequeos periódicos sobre un equipo o servidor, evalúa la evidencia con reglas deterministas y genera un reporte PDF con el estado de cada área. Opcionalmente agrega una narrativa de diagnóstico asistida por IA y envía el reporte por correo.

## Áreas monitoreadas

- Uso y espacio libre de discos.
- Presión de memoria y procesos con mayor consumo.
- Fragmentación de discos.
- Estado de Microsoft Defender, antigüedad del último escaneo y detecciones.
- Tamaño, cantidad de archivos y antigüedad de carpetas.
- Disponibilidad de logs legados y errores por período.
- Backups diarios de PostgreSQL subidos a OneDrive.

## Diseño

- Determinista primero: los estados de las áreas salen de colectores y evaluadores; la IA solo redacta una narrativa sobre la evidencia y nunca cambia un estado.
- Licenciamiento fail-closed: sin licencia válida no se ejecuta el monitoreo.
- Componentes auxiliares fail-soft: IA, índice FTS5, notificaciones y retención no bloquean ni invalidan la corrida.
- Búsqueda de logs con SQLite FTS5, con carga inicial a demanda y actualización incremental.
- Opera como Windows Service, persiste el historial en SQLite y rota sus propios logs.

## Desarrollo asistido por IA

Desarrollado con flujos de desarrollo asistido por IA.
