import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";

const url = process.env.DATABASE_URL ?? "file:./dev.db";
const adapter = new PrismaBetterSqlite3({ url });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.comment.deleteMany();
  await prisma.ticket.deleteMany();
  await prisma.user.deleteMany();

  const alice = await prisma.user.create({
    data: {
      name: "Alice Johnson",
      email: "alice@example.com",
      role: "Admin",
    },
  });

  const bob = await prisma.user.create({
    data: {
      name: "Bob Smith",
      email: "bob@example.com",
      role: "Agent",
    },
  });

  const carol = await prisma.user.create({
    data: {
      name: "Carol Davis",
      email: "carol@example.com",
      role: "User",
    },
  });

  const ticketOne = await prisma.ticket.create({
    data: {
      title: "Cannot reset password",
      description: "User reports password reset email never arrives.",
      priority: "High",
      status: "Open",
      assignedToId: bob.id,
      createdById: carol.id,
    },
  });

  const ticketTwo = await prisma.ticket.create({
    data: {
      title: "Dashboard loading slowly",
      description: "Analytics dashboard takes over 10 seconds to load.",
      priority: "Medium",
      status: "In Progress",
      assignedToId: bob.id,
      createdById: alice.id,
    },
  });

  await prisma.ticket.create({
    data: {
      title: "Feature request: dark mode",
      description: "Users have requested a dark mode toggle in settings.",
      priority: "Low",
      status: "Resolved",
      assignedToId: alice.id,
      createdById: carol.id,
    },
  });

  await prisma.comment.createMany({
    data: [
      {
        ticketId: ticketOne.id,
        message: "Checked mail logs — no delivery attempts found.",
        createdById: bob.id,
      },
      {
        ticketId: ticketTwo.id,
        message: "Profiling shows slow database query on reports endpoint.",
        createdById: bob.id,
      },
    ],
  });

  console.log("Seed completed:", {
    users: 3,
    tickets: 3,
    comments: 2,
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
