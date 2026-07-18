# Design Notes

## Architecture Overview

```
Browser (React)
    ↓ fetch
Next.js Route Handlers (/api/*)
    ↓
Prisma Client + SQLite adapter
    ↓
SQLite database (prisma/dev.db)
```

Single Next.js application serving both frontend pages and backend API routes.

## Frontend Design

- **Pages:** `/tickets` (list), `/tickets/new` (create), `/tickets/[id]` (detail)
- **Client components** for interactive forms, search, filter, and status buttons
- **Status buttons** only show valid next statuses from `getValidNextStatuses()`
- **Error display** via shared `ErrorMessage` component

## Backend Design

- Route Handlers in `src/app/api/`
- Zod schemas for request validation
- State machine logic isolated in `src/lib/ticket-state-machine.ts`
- Structured error responses via `handleApiError()`

## Database Design

**User** — seeded, no CRUD UI
- id (cuid), name, email (unique), role

**Ticket**
- id, title, description, priority, status (default "Open")
- assignedToId (nullable FK → User)
- createdById (FK → User)
- createdAt, updatedAt

**Comment**
- id, ticketId (FK → Ticket, cascade delete)
- message, createdById (FK → User)
- createdAt

## Validation Strategy

- Zod schemas validate all API request bodies and query params
- Foreign key existence checked before create/update
- State machine checked before status update

## Error Handling Strategy

- 400 for validation errors and invalid transitions
- 404 for missing resources
- 500 for unexpected errors (logged server-side)
- UI shows error messages from API response

## Testing Strategy Link

See `test-strategy.md`. State machine integration tests are the mandatory test tier.
