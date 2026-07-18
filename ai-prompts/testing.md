# Testing Prompts

## Prompt 1: State machine integration tests

**Context:** Mandatory Core test tier — prove valid transitions succeed, invalid are rejected.

**AI Response Summary:** Vitest tests for `canTransition()`, `getValidNextStatuses()`, and status API route with isolated test database.

**Accepted:** Test cases covering valid, invalid, terminal, and 404 scenarios.

**Changed:** Set `DATABASE_URL` in test setup before imports.

**Rejected:** Mocking Prisma entirely — integration tests against real DB are more meaningful.

---

## Results

8 tests passing. See `test-results.md`.
