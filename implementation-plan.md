# Implementation Plan

## Overview

Build a Next.js full-stack Support Ticket Management System with Prisma + SQLite, focusing on the status state machine as the core engineering challenge.

## Task Breakdown

### Phase 0 — Scaffold
- [x] Initialize Next.js with TypeScript and Tailwind
- [x] Set up Prisma with SQLite
- [x] Create repository structure and assessment docs

### Phase 1 — Database
- [x] Define Prisma schema (User, Ticket, Comment)
- [x] Create migration
- [x] Write seed script

### Phase 2 — Backend API
- [x] Ticket CRUD routes
- [x] Status change route with state machine
- [x] Comments route
- [x] Users list route
- [x] Zod validation on all inputs

### Phase 3 — Tests
- [x] State machine unit tests
- [x] Status API integration tests

### Phase 4 — Frontend
- [x] Ticket list with search and filter
- [x] Create ticket form
- [x] Ticket detail with update, status, and comments

### Phase 5 — Polish
- [x] Error states in UI
- [x] README and setup verification
- [x] Build and test pass

## Milestones

| Milestone | Status |
|-----------|--------|
| Project scaffolded | Done |
| Database + seed working | Done |
| API with state machine | Done |
| Integration tests passing | Done |
| UI complete | Done |
| Documentation complete | Done |

## AI Usage Plan

- Use Cursor for scaffolding, API design, and UI components
- Validate all AI output with build and tests
- Document prompts in `ai-prompts/`
- Iterate when AI suggestions don't match Prisma 7 or Next.js conventions

## Risks

| Risk | Mitigation |
|------|------------|
| State machine bugs | Dedicated integration tests before UI |
| Prisma 7 adapter changes | Follow official docs, pin versions |
| Over-scoping | Core only — no auth, pagination, or Stretch features |

## Mitigation

- Test state machine independently of UI
- Keep Core scope tight
- Run build + test after each major change
