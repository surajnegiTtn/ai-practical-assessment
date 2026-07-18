import { NextRequest, NextResponse } from "next/server";
import { handleApiError, jsonError } from "@/lib/api-error";
import { prisma } from "@/lib/prisma";
import { updateTicketSchema } from "@/lib/validations";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;

    const ticket = await prisma.ticket.findUnique({
      where: { id },
      include: {
        assignee: { select: { id: true, name: true, email: true, role: true } },
        creator: { select: { id: true, name: true, email: true, role: true } },
        comments: {
          include: {
            author: { select: { id: true, name: true, email: true } },
          },
          orderBy: { createdAt: "asc" },
        },
      },
    });

    if (!ticket) {
      return jsonError("Ticket not found", 404);
    }

    return NextResponse.json(ticket);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const data = updateTicketSchema.parse(body);

    const existing = await prisma.ticket.findUnique({ where: { id } });
    if (!existing) {
      return jsonError("Ticket not found", 404);
    }

    if (data.assignedToId) {
      const assignee = await prisma.user.findUnique({
        where: { id: data.assignedToId },
      });
      if (!assignee) {
        return jsonError("Assignee user not found", 400);
      }
    }

    const ticket = await prisma.ticket.update({
      where: { id },
      data,
      include: {
        assignee: { select: { id: true, name: true, email: true } },
        creator: { select: { id: true, name: true, email: true } },
      },
    });

    return NextResponse.json(ticket);
  } catch (error) {
    return handleApiError(error);
  }
}
