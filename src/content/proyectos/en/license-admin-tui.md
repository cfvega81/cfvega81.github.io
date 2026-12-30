---
locale: en
title: License Admin TUI
description: "Terminal interface for administering License Server, covering access management, certificates, audit logs and trust assemblies."
date: 2026-12-27
role: Developer
stack: [Go, Bubble Tea, Lip Gloss]
aiAssisted: true
featured: false
diagram:
  caption: "License Admin TUI flow"
  layers:
    - id: operator
      label: Operator
      detail: "Keyboard · command palette"
    - id: tui
      label: License Admin TUI
      detail: "Go · Bubble Tea · Lip Gloss"
      highlight: true
    - id: server
      label: License Server
      detail: "Admin API · X-Admin-Key"
  relations:
    - from: operator
      to: tui
      label: "Keys · commands"
    - from: tui
      to: server
      label: "Admin HTTP"
    - from: server
      to: tui
      label: "Accesses · logs · certs"
---

## Overview

Fast, focused terminal interface for administering License Server without graphical tools or manually building HTTP requests.

## Capabilities

- List accesses and view their details.
- Create, update, enable, disable and delete accesses.
- Rotate certificates and generate RSA-2048 keys and CSR requests locally.
- View access logs and audit records.
- Download `LicenseTrust.dll` assemblies for production or development.
- Fully keyboard-driven operation through quick actions and commands.

## Security

Generated client material is stored under `LICENSE_CLIENT_DIR/<deviceId>/` with the private key created with `0600` permissions.

## AI-assisted development

Developed with AI-assisted development workflows.
