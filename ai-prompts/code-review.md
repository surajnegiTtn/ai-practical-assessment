# Code Review Prompts

## Prompt 1: Self-review of API layer

**Context:** All API routes implemented.

**AI Response Summary:** Reviewed validation, error handling, state machine isolation, and foreign key checks. Suggested separating status errors in UI.

**Accepted:** Status error separation, consistent error response format.

**Changed:** Added `statusError` state on detail page.

**Rejected:** Adding rate limiting — out of Core scope.

---

## Prompt 2: Security review

**Context:** No auth in Core.

**AI Response Summary:** Confirmed no secrets in repo, `.env` gitignored, input validation on all endpoints.

**Accepted:** `.env.example` template, Zod validation.

**Rejected:** N/A.
