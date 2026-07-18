# Seed Data Reference

Seed script: `prisma/seed.ts`

## Users

| Name | Email | Role |
|------|-------|------|
| Alice Johnson | alice@example.com | Admin |
| Bob Smith | bob@example.com | Agent |
| Carol Davis | carol@example.com | User |

## Tickets

| Title | Priority | Status | Assignee | Creator |
|-------|----------|--------|----------|---------|
| Cannot reset password | High | Open | Bob | Carol |
| Dashboard loading slowly | Medium | In Progress | Bob | Alice |
| Feature request: dark mode | Low | Resolved | Alice | Carol |

## Comments

- On "Cannot reset password": "Checked mail logs — no delivery attempts found." (Bob)
- On "Dashboard loading slowly": "Profiling shows slow database query on reports endpoint." (Bob)

Run seed: `npm run db:seed`
