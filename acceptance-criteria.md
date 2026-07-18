# Acceptance Criteria

## Core

- [x] A user can create a ticket via the UI
- [x] A user can view all tickets from the database
- [x] A user can open a ticket detail view
- [x] A user can update ticket fields and reassign
- [x] A user can add comments
- [x] Status changes only through valid transitions; invalid ones are rejected
- [x] Keyword search and status filter work
- [x] Data remains available after restart
- [x] Backend validation prevents invalid records
- [x] No secrets committed to the repo
- [x] State-machine integration tests pass

## Validation

- [x] Title and description are required
- [x] Priority must be a valid enum value
- [x] Creator and assignee must reference existing users
- [x] Status must be a valid enum value
- [x] Invalid transitions return HTTP 400 with clear message

## Error Handling

- [x] API returns structured `{ error: "message" }` responses
- [x] UI displays API errors on forms and status actions
- [x] 404 for missing tickets

## Testing

- [x] Integration tests for valid transitions
- [x] Integration tests for invalid transitions
- [x] Integration tests for terminal state rejection
- [x] Integration tests for missing ticket (404)

## Documentation

- [x] README with setup instructions
- [x] Environment variable example (`.env.example`)
- [x] Database migration and seed scripts
- [x] Lifecycle artifacts in repository
