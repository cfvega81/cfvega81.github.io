---
locale: en
title: Monitor Service
description: "Windows monitoring service that runs periodic checks, evaluates evidence with deterministic rules and generates a PDF report with an optional AI-assisted diagnostic narrative."
date: 2026-12-27
role: Developer
stack: [.NET 10, Windows Service, SQLite, FTS5, QuestPDF, xUnit]
aiAssisted: true
featured: false
diagram:
  caption: "Monitor Service pipeline"
  layers:
    - id: collectors
      label: Collectors
      detail: "Disk · memory · Defender · logs"
    - id: engine
      label: Deterministic engine
      detail: "Evaluators · FTS5 · AI narrative"
      highlight: true
    - id: outputs
      label: Report and history
      detail: "PDF · SQLite"
    - id: delivery
      label: Delivery
      detail: "SMTP · retention"
  relations:
    - from: collectors
      to: engine
      label: Evidence
    - from: engine
      to: outputs
      label: Results
    - from: outputs
      to: delivery
      label: PDF report
---

## Overview

Windows monitoring service that runs periodic checks on a machine or server, evaluates evidence with deterministic rules and generates a PDF report with the status of each area. It optionally adds an AI-assisted diagnostic narrative and sends the report by email.

## Monitoring areas

- Disk space usage and free space.
- Memory pressure and top-consuming processes.
- Disk fragmentation.
- Microsoft Defender status, last scan age and detections.
- Folder size, file count and age.
- Legacy log availability and errors by period.
- Daily PostgreSQL backups uploaded to OneDrive.

## Design

- Deterministic first: area states come from collectors and evaluators; AI only writes a narrative about the evidence and never changes a state.
- Fail-closed licensing: without a valid license the monitoring run does not execute.
- Fail-soft auxiliary components: AI, FTS5 index, notifications and retention do not block or invalidate the run.
- Log search with SQLite FTS5, with on-demand initial load and incremental updates.
- Runs as a Windows Service, persists history in SQLite and rotates its own logs.

## AI-assisted development

Developed with AI-assisted development workflows.
