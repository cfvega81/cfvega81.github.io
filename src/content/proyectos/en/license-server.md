---
locale: en
title: License Server
description: "Central licensing service for the Monitor ecosystem that issues RSA-signed leases, manages access lifecycle and generates the LicenseTrust trust anchor."
date: 2026-12-27
role: Developer
stack: [.NET 10, ASP.NET Core, SQLite, Roslyn, xUnit]
aiAssisted: true
featured: true
diagram:
  caption: "License Server architecture"
  layers:
    - id: clients
      label: Clients
      detail: "Monitor client · Admin tools"
    - id: api
      label: License API
      detail: "Lease · Admin endpoints"
      highlight: true
    - id: storage
      label: Data and keys
      detail: "SQLite · CA · audit"
    - id: trust
      label: Trust anchor
      detail: "LicenseTrust.dll"
  relations:
    - from: clients
      to: api
      label: "Signed lease · admin API"
    - from: api
      to: storage
      label: "Accesses · audit · CA"
    - from: api
      to: trust
      label: "Generated assembly"
---

## Overview

Central licensing service for the Monitor ecosystem. It issues cryptographically signed (RSA) leases to registered clients, manages the access lifecycle and distributes the LicenseTrust trust anchor that validates leases without recompiling the client. It is fail-closed by design.

## Capabilities

- Issues RSA-signed leases (`POST /lease`) with configurable validity, client signature validation, registered identity, anti-replay nonce and clock-window checks.
- Manages accesses (`/admin/*`): create, list, edit, enable, disable, delete, certificate rotation and audit queries.
- Manages internal certificates: root and intermediate CA with passphrase-encrypted keys, and client certificates issued through CSR.
- Generates `LicenseTrust.dll` in memory with Roslyn, including the server URL and public-key pin.
- Protects administration with `X-Admin-Key` using constant-time comparison, IP allowlists and dedicated rate limiting.
- Persists accesses, audit records, access logs and revocations in SQLite.

## AI-assisted development

Developed with AI-assisted development workflows.
