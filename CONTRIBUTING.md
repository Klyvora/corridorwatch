# Contributing to CorridorWatch

CorridorWatch is open-source infrastructure for the Stellar ecosystem. Every contribution improves the tool for financial institutions and developers evaluating Stellar corridors.

---

## Setup

```bash
git clone https://github.com/Klyvora/corridorwatch.git
cd corridorwatch
npm install
```

Run the API and frontend in separate terminals:

```bash
# Terminal 1
cd packages/api && npx tsx src/index.ts

# Terminal 2
cd packages/app && npx next dev
```

---

## Branch Naming

| Branch | Purpose |
|--------|---------|
| `main` | Stable only |
| `develop` | All PRs target here |
| `feat/<name>` | New features |
| `fix/<name>` | Bug fixes |
| `chore/<name>` | Tooling, deps, docs |

---

## Open Contribution Paths

**Add more anchors to the seed registry** (`packages/api/src/anchors.ts`) — The current list covers 10 anchors. The Stellar network has 69+. Adding verified anchor entries with correct home domains, regions, and assets is a high-value, low-risk contribution.

**SEP-12 KYC requirements display** — Fetch each anchor's KYC field requirements from their SEP-12 endpoint and display them so institutions can compare onboarding complexity.

**Historical uptime tracking** — Store health check results in SQLite and display a 7-day uptime chart per anchor.

**Fee extraction from SEP-6 /info** — Parse the structured fee data from each anchor's `/info` response and display min/max fees per asset.

**Asset coverage map view** — A third dashboard view showing which anchors support which fiat currencies, filterable by asset.

**Automated anchor discovery** — Replace the seed list with automatic discovery from the Stellar Anchor Directory API.

---

## PR Checklist

- One concern per PR
- `npm run lint` passes
- No em dashes in code or docs

One maintainer review required.

---

## License

Contributions are licensed under [MIT](./LICENSE).