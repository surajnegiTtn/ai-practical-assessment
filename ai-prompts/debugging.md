# Debugging Prompts

## Prompt 1: PrismaClient initialization error

**Error:** `PrismaClient needs to be constructed with a non-empty, valid PrismaClientOptions`

**AI Response Summary:** Prisma 7 requires driver adapters. Install `@prisma/adapter-better-sqlite3` and pass adapter to constructor.

**Accepted:** Adapter pattern for SQLite.

**Changed:** Applied to both `src/lib/prisma.ts` and `prisma/seed.ts`.

**Rejected:** Downgrading to Prisma 5 — staying on current version is better practice.

---

## Prompt 2: Seed command not found

**Error:** "No seed command configured"

**AI Response Summary:** Prisma 7 moved seed config to `prisma.config.ts`.

**Accepted:** Added `seed: "tsx prisma/seed.ts"` to migrations config.

**Rejected:** N/A.
