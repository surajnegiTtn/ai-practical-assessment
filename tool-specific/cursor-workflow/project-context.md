# Project Context

## Project

Support Ticket Management System — AI Practical Assessment (Core).

## Stack

- Next.js 16 (App Router), TypeScript, Tailwind CSS
- Prisma 7 + SQLite (`@prisma/adapter-better-sqlite3`)
- Zod validation, Vitest tests

## Key Constraints

- Core only — no auth, no pagination (Stretch)
- Status state machine is the signature judgment piece
- Mandatory integration tests for state machine
- Full lifecycle artifacts required in repo
- No secrets committed

## Conventions

- API routes in `src/app/api/`
- Business logic in `src/lib/`
- Zod schemas in `src/lib/validations.ts`
- State machine in `src/lib/ticket-state-machine.ts`
- Client components use `"use client"` directive
- Error responses: `{ error: "message" }` with appropriate HTTP status

## Entities

User (seeded), Ticket, Comment — see `data-model.md`

## Status Transitions

Open → In Progress, Cancelled  
In Progress → Resolved, Cancelled  
Resolved → Closed
