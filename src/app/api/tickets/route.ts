import { NextRequest, NextResponse } from "next/server";
import { handleApiError, jsonError } from "@/lib/api-error";
import { prisma } from "@/lib/prisma";
import { createTicketSchema, ticketListQuerySchema } from "@/lib/validations";

export async function GET(request: NextRequest) {
  try {
    const params = Object.fromEntries(request.nextUrl.searchParams.entries());
    const { search, status } = ticketListQuerySchema.parse(params);

    const tickets = await prisma.ticket.findMany({
      where: {
        ...(status ? { status } : {}),
        ...(search
          ? {
              OR: [
                { title: { contains: search } },
                { description: { contains: search } },
              ],
            }
          : {}),
      },
      include: {
        assignee: { select: { id: true, name: true, email: true } },
        creator: { select: { id: true, name: true, email: true } },
        _count: { select: { comments: true } },
      },
      orderBy: { updatedAt: "desc" },
    });

    return NextResponse.json(tickets);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = createTicketSchema.parse(body);

    const creator = await prisma.user.findUnique({ where: { id: data.createdById } });
    if (!creator) {
      return jsonError("Creator user not found", 400);
    }

    if (data.assignedToId) {
      const assignee = await prisma.user.findUnique({
        where: { id: data.assignedToId },
      });
      if (!assignee) {
        return jsonError("Assignee user not found", 400);
      }
    }

    const ticket = await prisma.ticket.create({
      data: {
        title: data.title,
        description: data.description,
        priority: data.priority,
        assignedToId: data.assignedToId ?? null,
        createdById: data.createdById,
      },
      include: {
        assignee: { select: { id: true, name: true, email: true } },
        creator: { select: { id: true, name: true, email: true } },
      },
    });

    return NextResponse.json(ticket, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
