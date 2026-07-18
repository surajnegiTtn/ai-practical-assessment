import { NextRequest, NextResponse } from "next/server";
import { handleApiError, jsonError } from "@/lib/api-error";
import { prisma } from "@/lib/prisma";
import { createCommentSchema } from "@/lib/validations";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const data = createCommentSchema.parse(body);

    const ticket = await prisma.ticket.findUnique({ where: { id } });
    if (!ticket) {
      return jsonError("Ticket not found", 404);
    }

    const author = await prisma.user.findUnique({ where: { id: data.createdById } });
    if (!author) {
      return jsonError("Comment author not found", 400);
    }

    const comment = await prisma.comment.create({
      data: {
        ticketId: id,
        message: data.message,
        createdById: data.createdById,
      },
      include: {
        author: { select: { id: true, name: true, email: true } },
      },
    });

    return NextResponse.json(comment, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
