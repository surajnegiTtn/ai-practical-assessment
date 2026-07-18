# Cursor Rules / Instructions

## Code Style

- Follow existing Next.js App Router conventions
- TypeScript strict mode
- Minimal changes — don't refactor unrelated code
- Match naming in existing files

## Architecture

- API logic in Route Handlers (`src/app/api/`)
- Shared logic in `src/lib/`
- UI components in `src/components/`
- No new dependencies unless justified

## State Machine

- All status changes go through `PATCH /api/tickets/:id/status`
- Use `canTransition()` from `src/lib/ticket-state-machine.ts`
- Never allow status changes via general ticket update endpoint
- UI must only show valid next statuses

## Validation

- Use Zod schemas from `src/lib/validations.ts`
- Return 400 with clear error messages
- Check foreign key existence before writes

## Testing

- Run `npm test` after changes to state machine or status API
- Integration tests are mandatory for Core

## Security

- Never commit `.env` files
- No hardcoded credentials
- No auth bypass patterns

## AI Usage

- Document significant prompts in `ai-prompts/`
- Validate all AI-generated code with build and tests
- Don't copy-paste without understanding

## Assessment

- Keep lifecycle docs up to date
- Core before Stretch
- Make thinking visible in documentation
