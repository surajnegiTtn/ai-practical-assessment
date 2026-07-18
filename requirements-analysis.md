# Requirement Analysis

## Selected Project Option

**Support Ticket Management System** — Core tier (mandatory).

## My Understanding

An internal support ticket application where users create tickets, assign them, add comments, and progress them through a defined lifecycle. Users are seeded (no user-management UI). The hardest Core requirement is the **status state machine** — only specific transitions are allowed, enforced by the backend.

## Functional Requirements

1. Create tickets with title, description, priority, assignee, and creator
2. List all tickets from the database
3. View ticket detail including comments
4. Update ticket fields (title, description, priority, assignee)
5. Change status only through valid transitions
6. Add comments to tickets
7. Keyword search across title/description
8. Filter tickets by status
9. Persist all data across restarts
10. Validate required fields on the backend
11. Show meaningful error states in the UI

## Non-Functional Requirements

- Runnable locally from README instructions
- No secrets committed to the repository
- TypeScript for type safety
- Integration tests for state machine rules
- Clean, maintainable code structure

## Assumptions

- No authentication required (Core)
- Creator/comment author selected from seeded users via dropdown
- SQLite is sufficient for local persistence
- Case-sensitive keyword search is acceptable for Core

## Clarifications (questions for a product owner)

- Should search be case-insensitive? (Implemented as case-sensitive via SQLite `contains`)
- Should cancelled tickets be editable? (Yes — only status transitions are restricted)
- Who can change status? (Any user for Core — no auth)

## Edge Cases

- Invalid status transition (e.g. Open → Closed) → API returns 400
- Terminal states (Closed, Cancelled) → no further transitions
- Missing required fields → validation error
- Assignee/creator referencing non-existent user → 400 error
- Ticket not found → 404 error
- Empty search/filter → returns all tickets
