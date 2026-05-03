# CorridorWatch

**Live fee and FX rate comparison dashboard for Stellar anchors.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Stellar](https://img.shields.io/badge/Stellar-Network-06b6d4)](https://stellar.org)
[![Drips Wave 5](https://img.shields.io/badge/Drips-Wave%205-orange)](https://drips.network)

---

## The Problem

A financial institution evaluating Stellar corridor options today has to:

1. Manually visit each anchor's website
2. Read scattered documentation
3. Test each SEP endpoint individually
4. Build a spreadsheet to compare results

There is no tool that aggregates live anchor data — fees, supported assets, SEP compliance, uptime — in one place. The Stellar Anchor Directory shows a list. CorridorWatch shows a decision tool.

---

## What CorridorWatch Does

Select a send country, a receive country, and an asset. CorridorWatch fetches every relevant Stellar anchor's public `stellar.toml` file, reads their SEP-6 and SEP-24 transfer server endpoints, and presents the results side by side in under 10 seconds.

No accounts. No API keys. All data is publicly available on the Stellar network — CorridorWatch just aggregates it for the first time.

---

## Two Views

**Corridor Compare** — Pick send region, receive region, and asset. See every supporting anchor with their SEP compliance badges, supported assets, transfer server URLs, and direct links to their TOML files and Stellar Explorer pages.

**Anchor Health Monitor** — Live ping of every known anchor's TOML endpoint. Green/yellow/red status with response times in milliseconds. Useful for institutions monitoring their partners' uptime.

---

## Architecture

```
corridorwatch/
├── packages/
│   ├── api/    Fastify proxy — fetches TOML, caches responses, avoids CORS
│   └── app/    Next.js 14 dashboard — the primary product
```

The backend is a thin proxy layer only. It exists because anchor TOML files and SEP endpoints do not set CORS headers for browser requests. All business logic — filtering, comparison, display — lives in the frontend.

### Why a proxy instead of direct browser requests

Every `stellar.toml` is served over HTTPS but without `Access-Control-Allow-Origin` headers. A browser calling these directly would get CORS errors. The Fastify proxy makes the requests server-side, caches each TOML response for 60 seconds to avoid hammering anchor servers, and returns clean JSON to the frontend.

---

## Quick Start

### Prerequisites

- Node.js 20+

### Install

```bash
git clone https://github.com/Klyvora/corridorwatch.git
cd corridorwatch
npm install
```

### Run the API

```bash
cp packages/api/.env.example packages/api/.env
cd packages/api
npx tsx src/index.ts
# API at http://localhost:3001
```

### Run the Dashboard

```bash
cp packages/app/.env.example packages/app/.env.local
cd packages/app
npx next dev
# Dashboard at http://localhost:3000
```

---

## API Reference

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/api/v1/anchors` | List all known anchors |
| `GET` | `/api/v1/anchors/:domain/toml` | Fetch and parse stellar.toml |
| `GET` | `/api/v1/anchors/:domain/info` | Fetch SEP-6 /info endpoint |
| `GET` | `/api/v1/health` | Ping all anchors, return uptime |
| `GET` | `/api/v1/corridor?send=US&receive=NG&asset=USDC` | Compare anchors for corridor |
| `GET` | `/api/v1/regions` | List all supported regions |
| `GET` | `/api/v1/assets` | List all supported assets |

---

## Why This Matters for Stellar

Every new financial institution that evaluates Stellar needs to pick an anchor partner. That decision today is manual, time-consuming, and opaque. CorridorWatch makes it a 10-second comparison. Better tooling for that decision accelerates institutional adoption across the whole network.

---

## Repository

GitHub: [https://github.com/Klyvora/corridorwatch](https://github.com/Klyvora/corridorwatch)

Organization: [Klyvora](https://github.com/Klyvora) | Maintainer: [@mubking](https://github.com/mubking)

---

## License

MIT