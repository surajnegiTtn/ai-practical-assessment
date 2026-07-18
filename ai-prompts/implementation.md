# Implementation Prompts

## Prompt 1: API routes with validation

**Context:** `api-contract.md`, Prisma schema, state machine rules.

**AI Response Summary:** Generated Route Handlers for tickets CRUD, status change, comments, and users list with Zod validation.

**Accepted:** Route structure, validation pattern, error handling helper.

**Changed:** Fixed Prisma client import path for Prisma 7.

**Rejected:** N/A.

---

## Prompt 2: Frontend pages

**Context:** API endpoints ready, seeded users available.

**AI Response Summary:** Created ticket list (search/filter), create form, and detail page with update/status/comments sections.

**Accepted:** Page structure, client-side data fetching, status buttons from `getValidNextStatuses()`.

**Changed:** Fixed invalid JSX tags, separated status error state.

**Rejected:** Server Components for forms — need client interactivity.
