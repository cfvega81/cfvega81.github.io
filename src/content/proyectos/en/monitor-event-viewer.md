---
locale: en
title: Monitor Event Viewer (WindowsEventGadget)
description: "WPF desktop gadget that displays local Windows Event Viewer events as a conversation and controls monitoring through six commands."
date: 2026-12-28
role: Developer
stack: [.NET 10, WPF, MVVM, Windows Event Log, xUnit]
aiAssisted: true
featured: false
diagram:
  caption: "WindowsEventGadget layers"
  layers:
    - id: source
      label: Windows Event Log
      detail: "Local event channels"
    - id: reader
      label: Incremental reader
      detail: "Read-only extraction"
      highlight: true
    - id: state
      label: Checkpoints and dedupe
      detail: "Filter scopes · bounded dedupe"
    - id: ui
      label: WPF / MVVM UI
      detail: "Conversation · commands · tray"
    - id: storage
      label: Local JSON storage
      detail: "Preferences · checkpoints"
  relations:
    - from: source
      to: reader
      label: Events
    - from: reader
      to: state
      label: Batches
    - from: state
      to: ui
      label: Conversation
    - from: ui
      to: storage
      label: Atomic writes
    - from: storage
      to: ui
      label: Restore state
---

## Overview

WPF gadget for Windows that displays local Event Viewer events as a conversation and allows controlling monitoring through six commands.

## Features

- Incremental, read-only event reading with `System.Diagnostics.Eventing.Reader`.
- Commands `/on`, `/off`, `/refresh`, `/refresh-now`, `/filter` and `/help`.
- Checkpoints per filter scope, bounded deduplication and a single simultaneous extraction.
- WPF/MVVM interface with themes, system tray, Always on Top, command history and event detail.
- Local JSON persistence of preferences and checkpoints using atomic writes.
- Unit tests covering domain, commands, configuration, concurrency, cancellation and recovery.

## AI-assisted development

Developed with AI-assisted development workflows.
