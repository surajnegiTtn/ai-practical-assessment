import { describe, expect, it, beforeEach } from "vitest";
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { PATCH as patchStatus } from "@/app/api/tickets/[id]/status/route";
import {
  canTransition,
  getValidNextStatuses,
} from "@/lib/ticket-state-machine";

describe("ticket state machine rules", () => {
  it("allows valid transitions", () => {
    expect(canTransition("Open", "In Progress")).toBe(true);
    expect(canTransition("In Progress", "Resolved")).toBe(true);
    expect(canTransition("Resolved", "Closed")).toBe(true);
    expect(canTransition("Open", "Cancelled")).toBe(true);
    expect(canTransition("In Progress", "Cancelled")).toBe(true);
  });

  it("rejects invalid transitions", () => {
    expect(canTransition("Open", "Closed")).toBe(false);
    expect(canTransition("Open", "Resolved")).toBe(false);
    expect(canTransition("Closed", "Open")).toBe(false);
    expect(canTransition("Cancelled", "Open")).toBe(false);
    expect(canTransition("Resolved", "In Progress")).toBe(false);
  });

  it("returns only valid next statuses", () => {
    expect(getValidNextStatuses("Open")).toEqual(["In Progress", "Cancelled"]);
    expect(getValidNextStatuses("Closed")).toEqual([]);
  });
});

describe("status API integration", () => {
  let ticketId = "";
  let userId = "";

  beforeEach(async () => {
    await prisma.comment.deleteMany();
    await prisma.ticket.deleteMany();
    await prisma.user.deleteMany();

    const user = await prisma.user.create({
      data: {
        name: "Test User",
        email: `test-${Date.now()}@example.com`,
        role: "Agent",
      },
    });

    const ticket = await prisma.ticket.create({
      data: {
        title: "State machine test ticket",
        description: "Used for integration tests",
        priority: "Medium",
        status: "Open",
        createdById: user.id,
      },
    });

    userId = user.id;
    ticketId = ticket.id;
  });

  it("accepts valid status transitions", async () => {
    const request = new NextRequest(`http://localhost/api/tickets/${ticketId}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status: "In Progress" }),
    });

    const response = await patchStatus(request, {
      params: Promise.resolve({ id: ticketId }),
    });

    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.status).toBe("In Progress");
  });

  it("rejects invalid status transitions", async () => {
    const request = new NextRequest(`http://localhost/api/tickets/${ticketId}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status: "Closed" }),
    });

    const response = await patchStatus(request, {
      params: Promise.resolve({ id: ticketId }),
    });

    expect(response.status).toBe(400);
    const body = await response.json();
    expect(body.error).toContain("Invalid status transition");
  });

  it("rejects transitions from terminal states", async () => {
    await prisma.ticket.update({
      where: { id: ticketId },
      data: { status: "Closed" },
    });

    const request = new NextRequest(`http://localhost/api/tickets/${ticketId}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status: "Open" }),
    });

    const response = await patchStatus(request, {
      params: Promise.resolve({ id: ticketId }),
    });

    expect(response.status).toBe(400);
  });

  it("returns 404 for unknown ticket", async () => {
    const request = new NextRequest("http://localhost/api/tickets/missing/status", {
      method: "PATCH",
      body: JSON.stringify({ status: "In Progress" }),
    });

    const response = await patchStatus(request, {
      params: Promise.resolve({ id: "missing" }),
    });

    expect(response.status).toBe(404);
  });

  it("creates ticket with seeded user reference", async () => {
    expect(userId).toBeTruthy();
    expect(ticketId).toBeTruthy();
  });
});
