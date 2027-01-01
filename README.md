# UniFind

**Campus Lost & Found and Helpdesk platform for the University of Ghana, Legon.**
DCIT 415 Capstone Project

![Status](https://img.shields.io/badge/status-M2%20architecture-blue)
![Course](https://img.shields.io/badge/course-DCIT%20415-orange)
<!-- CI badge goes here once .github/workflows/ci.yml is added (M5) -->

UniFind brings two campus services into one web platform:

| Service | What it does |
|---|---|
| **Lost & Found** | Report lost or found items, search and filter posts, and submit private claims. |
| **Campus Helpdesk** | Raise support tickets (Wi-Fi, accommodation, academic records, printing, fees) and track them to resolution. |

This release adds three features to the original scope:

- **QR-registered valuables:** register an item, print its QR label, and let a finder reach you without seeing your identity.
- **Anonymous owner–finder messaging:** owners and finders talk through UniFind; no email, phone number or student ID is shared.
- **Chain of custody:** every handover of a found item between collection points is logged, up to release to the verified owner.

---

## Contents

- [Project status](#project-status)
- [Documentation](#documentation)
- [Architecture at a glance](#architecture-at-a-glance)
- [Repository structure](#repository-structure)
- [Getting started](#getting-started)
- [How we work](#how-we-work)
- [Team](#team)

---

## Project status

| Milestone | Deliverable | Location | Status |
|---|---|---|---|
| M1 – Requirements | Stakeholders, user stories + Gherkin, ISO 25010 NFRs, MoSCoW backlog, context map | [`docs/requirements.md`](docs/requirements.md) | 🟢 Ready to submit |
| M2 – Architecture | C4 L1–L3, 3 ADRs, quality-attribute scenarios | [`docs/architecture/`](docs/architecture), [`docs/adr/`](docs/adr) | ⚪ Not started |
| M3 – Code quality | Standards, linter/formatter, debt register, refactoring PR | – | ⚪ Not started |
| M4 – Containerised prototype | Dockerfile, docker-compose, `/health`, resilience pattern | `Dockerfile`, `docker-compose.yml` | ⚪ Not started |
| M5 – CI/CD | GitHub Actions pipeline, staging URL, SLO + runbook | `.github/workflows/ci.yml` | ⚪ Not started |
| M6 – Testing | Test strategy, unit/integration/BDD/E2E, ≥ 70% branch coverage | `docs/TEST_STRATEGY.md`, [`tests/`](tests) | ⚪ Not started |
| M7 – Security & privacy | Threat model (DFD + STRIDE), scans in CI, Act 843 mapping | `docs/THREAT_MODEL.md` | ⚪ Not started |
| M8 – Plan & risk | WBS, PERT, CPM, risk register, RACI | `docs/PLAN.md` | ⚪ Not started |
| Final | Working system on staging, report, demo | – | ⚪ Not started |

**Staging URL:** to be added at M5.

---

## Documentation

| Document | Purpose |
|---|---|
| [`docs/requirements.md`](docs/requirements.md) | M1 requirements |
| [`docs/ai-use.md`](docs/ai-use.md) | AI-use statement for every milestone (handbook Section 9) |
| [`docs/adr/`](docs/adr) | Architecture Decision Records |
| [`docs/architecture/`](docs/architecture) | C4 diagrams and quality scenarios |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | Branches, commits and pull-request rules |

---

## Architecture at a glance

**System context:** who uses UniFind and which external systems it depends on.

![UniFind system context](docs/images/system-context.png)

**Bounded contexts:** each one becomes a module in [`src/`](src).

![UniFind bounded context map](docs/images/bounded-context-map.png)

---

## Repository structure

```
unifind/
├── README.md
├── CONTRIBUTING.md
├── docs/
│   ├── requirements.md      # M1
│   ├── ai-use.md            # AI-use statements, one section per milestone
│   ├── architecture/        # C4 diagrams, quality scenarios (M2)
│   ├── adr/                 # ADR-001-*.md ... (M2)
│   └── images/              # diagrams used in the docs
├── src/                     # API (Node.js/Express), modular monolith (ADR-002)
│   ├── app.js               # builds the Express app
│   ├── server.js            # starts it
│   ├── shared/              # config, HTTP errors, auth middleware, data access, event bus
│   └── modules/             # one folder per bounded context
│       ├── identity/        # users, roles, sign-in (M3: working end to end)
│       ├── lost-found/      # posts, search, claims
│       ├── valuables-qr/    # valuables, QR identifiers, scans
│       ├── messaging/       # anonymous owner–finder conversations
│       ├── custody/         # collection points, custody events, release
│       ├── helpdesk/        # tickets, agent queue, SLA
│       ├── notifications/   # in-app notifications
│       └── admin-reporting/ # dashboards, moderation, reporting
├── db/migrations/           # SQL migrations, run with npm run db:migrate
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── features/            # BDD (Gherkin)
│   └── e2e/
└── .github/                 # PR and issue templates; workflows/ci.yml at M5
```

Still to come: `Dockerfile` and `docker-compose.yml` (M4), `.github/workflows/ci.yml` (M5), `docs/TEST_STRATEGY.md` (M6), `docs/THREAT_MODEL.md` (M7), `docs/PLAN.md` (M8).

---

## Getting started

API (needs Node.js 20+ and a local PostgreSQL with test data only):

```bash
npm install
cp .env.example .env        # then set DATABASE_URL and JWT_SECRET
npm run db:migrate
npm run dev                 # http://localhost:4000/health
npm test                    # no database needed
```

| Method | Path | Auth | Story |
|---|---|---|---|
| GET | `/health` | public | M4 health check |
| POST | `/api/auth/register` | public | US-20 |
| POST | `/api/auth/sign-in` | public, sets an httpOnly cookie | US-21 |
| POST | `/api/auth/sign-out` | clears the cookie | US-21 |
| GET | `/api/auth/me` | signed in | US-21, US-22 |

Errors come back as `{ "error": { "code", "message" } }`.

---

## How we work

- Nobody pushes to `main`. Work on a feature branch and open a pull request.
- Every pull request needs **at least one review** before merging.
- Each pull request links its GitHub issue or user story (for example `US-08`).
- Use only test data. No real personal data and no real credentials, ever.

Full rules are in [`CONTRIBUTING.md`](CONTRIBUTING.md).

---

## Team

| Member | Role |
|---|---|
| Erin | Project Manager and Product Owner |
| Nesta | Technical Lead and Architect |
| Faa-ez | Frontend: Lost & Found |
| Rophel | Frontend: Helpdesk and Admin |
| Franklin | Backend: Authentication and Lost & Found |
| Ileme | Backend: Database and Helpdesk |
| Richie | QA, Security and DevOps |

---

*AI tools were used in this project and are disclosed in [`docs/ai-use.md`](docs/ai-use.md).*
