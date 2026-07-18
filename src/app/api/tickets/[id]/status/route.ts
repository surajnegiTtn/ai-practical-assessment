import { NextRequest, NextResponse } from "next/server";
import { handleApiError, jsonError } from "@/lib/api-error";
import { prisma } from "@/lib/prisma";
import { canTransition } from "@/lib/ticket-state-machine";
import { updateStatusSchema } from "@/lib/validations";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const { status } = updateStatusSchema.parse(body);

    const ticket = await prisma.ticket.findUnique({ where: { id } });
    if (!ticket) {
      return jsonError("Ticket not found", 404);
    }

    if (!canTransition(ticket.status, status)) {
      return jsonError(
        `Invalid status transition from "${ticket.status}" to "${status}"`,
        400,
      );
    }

    const updated = await prisma.ticket.update({
      where: { id },
      data: { status },
      include: {
        assignee: { select: { id: true, name: true, email: true } },
        creator: { select: { id: true, name: true, email: true } },
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    return handleApiError(error);
  }
}
