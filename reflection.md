# Reflection

## What I Built

A Support Ticket Management System with Next.js, Prisma, and SQLite. Core features include ticket CRUD, comments, keyword search, status filtering, and an enforced status state machine with integration tests.

## How I Used AI (across the lifecycle)

- **Requirements:** Broke down assessment PDF into structured docs
- **Planning:** Generated implementation plan, API contract, and data model
- **Implementation:** Scaffolded Next.js app, Prisma schema, API routes, and UI pages
- **Testing:** Generated state-machine integration tests
- **Debugging:** Diagnosed Prisma 7 adapter requirement
- **Review:** Self-reviewed API validation and error handling

## What AI Helped With Most

- Rapid scaffolding of project structure and boilerplate
- Generating Zod validation schemas and API route patterns
- Creating integration test cases for state machine rules
- Identifying Prisma 7 breaking changes (driver adapters)

## What AI Got Wrong

- Initial Prisma client setup without adapter (Prisma 7 change)
- Occasional invalid JSX element names during component generation
- Suggested patterns from older Prisma versions

## How I Validated AI Output

- `npm run build` after each major change
- `npm test` for state machine rules
- Manual UI testing against acceptance criteria
- Cross-referenced generated code with assessment requirements

## What I Would Improve Next

- Add case-insensitive search
- Add Stretch features: auth, pagination, priority/assignee filters
- Add E2E tests with Playwright
- Extract shared form components
- Add API documentation (OpenAPI/Swagger)

## Reusable Workflow

- Start with requirements docs before coding
- Use `tool-specific/cursor-workflow/` for persistent context
- Group prompt history by lifecycle activity in `ai-prompts/`
- Always run build + tests before considering a feature done
- Document debugging issues as they happen
