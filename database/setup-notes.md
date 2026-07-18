# Database Setup Notes

## Choice

**SQLite** via Prisma ORM with the `@prisma/adapter-better-sqlite3` driver adapter.

SQLite was chosen for zero-configuration local development — no separate database server required. The schema and API are database-agnostic enough to migrate to PostgreSQL later.

## Files

| File | Purpose |
|------|---------|
| `prisma/schema.prisma` | Source-of-truth schema |
| `prisma/migrations/` | Prisma-managed migrations |
| `database/schema-or-migrations/001_init.sql` | Copy of initial migration for assessment structure |
| `prisma/seed.ts` | Seed script (3 users, 3 tickets, 2 comments) |

## Setup Steps

```bash
cp .env.example .env
npm run db:migrate
npm run db:seed
```

## Reset

```bash
npm run db:reset
```

This drops the database, re-applies migrations, and runs the seed script.

## Seed Data

**Users:**
- Alice Johnson (Admin) — alice@example.com
- Bob Smith (Agent) — bob@example.com
- Carol Davis (User) — carol@example.com

**Tickets:**
- "Cannot reset password" — Open, High priority
- "Dashboard loading slowly" — In Progress, Medium priority
- "Feature request: dark mode" — Resolved, Low priority

## Environment

```env
DATABASE_URL="file:./dev.db"
```

The database file is created at `dev.db` in the project root when using the default URL.
