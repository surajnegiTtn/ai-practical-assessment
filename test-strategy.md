# Test Strategy

## Test Scope

Mandatory Core test tier: **integration tests proving state-machine rules**.

## Unit Tests

State machine pure functions in `src/lib/ticket-state-machine.ts`:
- `canTransition()` — valid and invalid transitions
- `getValidNextStatuses()` — correct next states per current status

## API / Integration Tests

`tests/integration/state-machine.test.ts`:
- Valid transition (Open → In Progress) returns 200
- Invalid transition (Open → Closed) returns 400 with error message
- Terminal state transition (Closed → Open) returns 400
- Missing ticket returns 404

Tests run against an isolated SQLite test database (`prisma/test.db`).

## Component Tests

Not included in Core — UI tested manually against acceptance criteria.

## Edge Case Tests

- Transition from terminal state (Closed)
- Unknown ticket ID

## Tests Not Covered (and why)

| Area | Reason |
|------|--------|
| UI component tests | Core requires API integration tests; UI verified manually |
| Full E2E (Playwright) | Out of Core scope; API tests cover state machine |
| Search/filter API tests | Covered by manual verification; state machine is priority |
| Auth tests | Authentication not implemented (Stretch) |

## Running Tests

```bash
npm test
```

Expected: 8 tests passing.
