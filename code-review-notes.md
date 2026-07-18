# Code Review Notes

## AI-Assisted Review Summary

Reviewed API routes, state machine logic, validation schemas, and UI error handling with Cursor.

## My Review Observations

1. **State machine** — correctly isolated in `ticket-state-machine.ts`, used only in status route
2. **Validation** — Zod schemas cover all API inputs; foreign key checks before writes
3. **Error handling** — consistent `{ error: message }` pattern across routes
4. **UI** — status buttons driven by `getValidNextStatuses()` — prevents invalid UI actions
5. **Prisma singleton** — prevents connection leaks in Next.js dev mode

## Changes Made After Review

- Fixed Prisma 7 adapter initialization
- Corrected import paths for generated Prisma client
- Separated status error display from general form errors on detail page
- Removed accidental invalid JSX tags during scaffolding

## Suggestions Rejected (and why)

| Suggestion | Reason |
|------------|--------|
| Add authentication middleware | Out of Core scope; optional Stretch |
| Use React Query for data fetching | Adds dependency; `fetch` + `useState` sufficient for Core |
| Server Actions instead of API routes | API routes better demonstrate full-stack separation for assessment |
| Pagination on ticket list | Stretch feature, not required for Core |
