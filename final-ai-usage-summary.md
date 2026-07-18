# Final AI Usage Summary

## Tool

**Cursor** — primary AI tool for the entire exercise.

## Lifecycle Coverage

| Activity | AI Used | Artifacts |
|----------|---------|-----------|
| Requirements | Yes | `requirements-analysis.md`, `acceptance-criteria.md` |
| Planning | Yes | `implementation-plan.md`, `api-contract.md`, `data-model.md` |
| Design | Yes | `design-notes.md`, `ui-flow.md` |
| Implementation | Yes | `src/` application code |
| Testing | Yes | `tests/integration/state-machine.test.ts` |
| Debugging | Yes | `debugging-notes.md` |
| Code Review | Yes | `code-review-notes.md`, `review-fixes.md` |
| Documentation | Yes | `README.md`, lifecycle docs |
| Reflection | Yes | `reflection.md` |

## Key Iterations

1. **Stack selection** — Next.js + Prisma + SQLite chosen for fast local setup
2. **Prisma 7 adapter** — AI initially generated Prisma 5-style client; fixed after build error
3. **State machine** — AI generated transition rules; validated with dedicated tests
4. **UI scaffolding** — AI generated pages; reviewed and fixed JSX issues

## Validation Approach

- Build (`npm run build`) after structural changes
- Tests (`npm test`) for state machine correctness
- Manual UI walkthrough against acceptance criteria
- No secrets committed; `.env.example` provided

## Honest Assessment

AI significantly accelerated scaffolding and boilerplate. The state machine logic and Prisma 7 setup required human review and correction. The most valuable AI usage was in structured planning docs and test generation — not blind copy-paste of application code.
