# Tool Workflow

## 1. Primary AI Tool Used

**Cursor** — used as the primary AI pair-programming tool throughout the lifecycle.

## 2. How I Provide Project Context

- Shared the assessment PDF requirements and phase-wise plan at the start
- Used Cursor rules and project documentation (`tool-specific/cursor-workflow/`) for persistent context
- Referenced existing file structure and conventions before asking for new code
- Pointed AI to specific files when iterating (e.g. state machine, API routes)

## 3. Requirement Analysis

- Broke down the PDF into entities, features, acceptance criteria, and mandatory tests
- Documented assumptions in `requirements-analysis.md` before implementation
- Identified the status state machine as the highest-risk Core requirement

## 4. Planning and Design

- Created `implementation-plan.md`, `api-contract.md`, `data-model.md`, and `ui-flow.md` before coding
- Defined API endpoints and validation rules upfront
- Planned test strategy around state-machine integration tests first

## 5. Code Generation

- Used AI to scaffold Next.js project structure, Prisma schema, API routes, and UI pages
- Reviewed all generated code before accepting — especially state machine logic and validation
- Iterated on Prisma 7 adapter setup when initial client initialization failed

## 6. How I Validate AI-Generated Code

- Run `npm run build` and `npm test` after significant changes
- Manually verify API responses for valid and invalid status transitions
- Cross-check generated code against acceptance criteria checklist
- Reject suggestions that don't match project conventions or add unnecessary complexity

## 7. Testing

- Asked AI to generate state-machine integration tests covering valid/invalid transitions
- Run tests in isolation with a separate test database
- Document results in `test-results.md`

## 8. Debugging

- When Prisma 7 required driver adapters, used error messages to guide the fix
- Documented issues and resolutions in `debugging-notes.md`
- Validated fixes by re-running seed and test commands

## 9. Code Review

- Used AI for self-review of API validation, error handling, and UI error states
- Documented review observations and changes in `code-review-notes.md`

## 10. Information I Avoid Sharing

- API keys, tokens, passwords, or credentials
- Internal company URLs or proprietary data unrelated to the exercise
- Production database connection strings

## 11. Reuse in a Real Project

- Maintain `project-context.md` and cursor rules for persistent standards
- Keep prompt history grouped by lifecycle activity
- Always validate AI output with tests and builds before merging
- Use spec-driven workflow: requirements → API contract → implementation → tests
