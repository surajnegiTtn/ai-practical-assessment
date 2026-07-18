# PR Description

## Summary

Scaffold and implement Core Support Ticket Management System using Next.js, Prisma, and SQLite for the AI Practical Assessment.

## Features Implemented

- Ticket create, list, view, update
- Comment creation on tickets
- Status state machine with backend enforcement
- Keyword search and status filter
- Seeded users for creator/assignee/comment author selection
- Meaningful error states in UI

## Technical Changes

- Next.js 16 App Router with Route Handlers for API
- Prisma 7 with SQLite and better-sqlite3 adapter
- Zod validation on all API inputs
- Vitest integration tests for state machine
- Tailwind CSS for UI styling

## Database Changes

- Initial migration: User, Ticket, Comment tables
- Seed data: 3 users, 3 tickets, 2 comments

## Testing Done

- 8 integration tests passing (state machine rules)
- Production build successful
- Manual UI verification against acceptance criteria

## AI Usage Summary

Cursor used for scaffolding, API/UI implementation, test generation, and debugging Prisma 7 adapter setup. All AI output reviewed and validated with build and tests.

## Screenshots / Demo Notes

Run `npm run dev` and navigate to `http://localhost:3000/tickets`.

## Known Limitations

- No authentication (Core — optional Stretch)
- No pagination or sorting
- Case-sensitive keyword search
- User selection via dropdown (no user management UI)

## Future Improvements

- Authentication and role-based access
- Pagination, sorting, priority/assignee filters
- OpenAPI documentation
- Docker and CI setup
- E2E tests
