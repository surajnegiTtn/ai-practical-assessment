# Design Prompts

## Prompt 1: API contract design

**Context:** Assessment requires frontend, backend API, database, validation, and state machine.

**AI Response Summary:** Designed REST endpoints for tickets, status, comments, and users. Defined request/response shapes and state machine transitions.

**Accepted:** Endpoint structure, state machine rules matching assessment spec.

**Changed:** Added Zod validation schemas, separated status route from general update.

**Rejected:** GraphQL — REST is simpler and matches assessment expectations.

---

## Prompt 2: Data model

**Context:** Three entities — User (seeded), Ticket, Comment.

**AI Response Summary:** Prisma schema with foreign keys, cascade delete on comments, nullable assignee.

**Accepted:** Entity relationships, field types, default status "Open".

**Changed:** Used `assignedToId`/`createdById` naming for clarity.

**Rejected:** N/A.
