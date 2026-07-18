# Debugging Notes

## Issue 1: Prisma 7 Client Initialization

### Problem

Running `npm run db:seed` failed with:
```
PrismaClientInitializationError: PrismaClient needs to be constructed with a non-empty, valid PrismaClientOptions
```

### How I Investigated

- Read the generated `client.ts` — example showed adapter-based initialization
- Searched Prisma 7 docs — driver adapters are now mandatory

### How AI Helped

- AI suggested installing `@prisma/adapter-better-sqlite3` and `better-sqlite3`
- Provided the correct `PrismaBetterSqlite3` adapter pattern

### What I Validated

- Re-ran `npm run db:seed` — seed completed successfully
- Verified data in database via UI

### Final Fix

Updated `src/lib/prisma.ts` and `prisma/seed.ts` to use:
```typescript
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });
```

## Issue 2: Prisma Seed Configuration

### Problem

`prisma db seed` reported "No seed command configured".

### How I Investigated

- Checked Prisma 7 config — seed moved from `package.json` to `prisma.config.ts`

### Final Fix

Added `seed: "tsx prisma/seed.ts"` to `migrations` section in `prisma.config.ts`.

## Issue 3: Generated Prisma Import Path

### Problem

Seed script couldn't resolve `../src/generated/prisma`.

### Final Fix

Changed import to `../src/generated/prisma/client` (Prisma 7 output structure).
