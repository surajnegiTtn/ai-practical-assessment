# Support Ticket Management System

AI Practical Assessment — full-stack Support Ticket Management app built with **Next.js**, **Prisma**, and **SQLite**.

## Stack

- **Frontend:** Next.js 16 (App Router), React, TypeScript, Tailwind CSS
- **Backend:** Next.js Route Handlers
- **Database:** SQLite via Prisma ORM
- **Validation:** Zod
- **Tests:** Vitest (state-machine integration tests)

## Prerequisites

- Node.js 20+
- npm

## Setup

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Run migrations and seed sample data
npm run db:migrate
npm run db:seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you will be redirected to `/tickets`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run db:migrate` | Apply database migrations |
| `npm run db:seed` | Seed sample users, tickets, comments |
| `npm run db:reset` | Reset database and re-seed |
| `npm test` | Run integration tests |
| `npm run lint` | Run ESLint |

## Features (Core)

- Create, list, view, and update support tickets
- Add comments to tickets
- Enforced ticket status state machine (backend + UI)
- Keyword search and status filter
- Backend validation with meaningful UI error states
- Seeded users (no user-management UI required)

## Status State Machine

| From | Allowed transitions |
|------|---------------------|
| Open | In Progress, Cancelled |
| In Progress | Resolved, Cancelled |
| Resolved | Closed |
| Closed | (terminal) |
| Cancelled | (terminal) |

Invalid transitions are rejected by the API with HTTP 400.

## API Endpoints

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/tickets?search=&status=` | List tickets with search/filter |
| POST | `/api/tickets` | Create ticket |
| GET | `/api/tickets/:id` | Ticket detail with comments |
| PATCH | `/api/tickets/:id` | Update ticket fields |
| PATCH | `/api/tickets/:id/status` | Change status (state machine) |
| POST | `/api/tickets/:id/comments` | Add comment |
| GET | `/api/users` | List seeded users |

## Project Structure

```
src/app/          # Next.js pages and API routes
src/components/   # Shared UI components
src/lib/          # Prisma client, validations, state machine
prisma/           # Schema, migrations, seed
database/         # Assessment database artifacts
tests/            # Integration tests
ai-prompts/       # AI prompt history
tool-specific/    # Cursor workflow artifacts
```

## Assessment Artifacts

This repository includes lifecycle documentation required by the AI Capability Exercise:

- `tool-workflow.md` — AI workflow foundation
- `requirements-analysis.md` — Requirement breakdown
- `acceptance-criteria.md` — Checklist against Core criteria
- `implementation-plan.md` — Build plan and milestones
- `design-notes.md`, `api-contract.md`, `data-model.md`, `ui-flow.md`
- `test-strategy.md`, `test-results.md`
- `reflection.md`, `pr-description.md`
- `ai-prompts/` — Prompt history by activity

## Environment Variables

```env
DATABASE_URL="file:./dev.db"
```

Do not commit `.env` files. Use `.env.example` as a template.
