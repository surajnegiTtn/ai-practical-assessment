# Review Fixes

| Issue | Fix |
|-------|-----|
| PrismaClient without adapter | Added `@prisma/adapter-better-sqlite3` and adapter initialization |
| Seed command not configured | Added seed to `prisma.config.ts` |
| Wrong Prisma import path | Updated to `@/generated/prisma/client` |
| Invalid JSX tags | Replaced with standard `div` elements |
| Missing error separation on detail page | Added `statusError` state for status-specific errors |
