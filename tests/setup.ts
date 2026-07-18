import path from "node:path";
import { execSync } from "node:child_process";
import { beforeAll, afterAll } from "vitest";

const testDbPath = path.join(process.cwd(), "prisma", "test.db");
process.env.DATABASE_URL = `file:${testDbPath}`;

beforeAll(() => {
  execSync("npx prisma migrate deploy", {
    stdio: "inherit",
    env: { ...process.env, DATABASE_URL: `file:${testDbPath}` },
  });
});

afterAll(() => {
  try {
    execSync(`rm -f "${testDbPath}"`);
  } catch {
    // ignore cleanup errors
  }
});
