import { z } from "zod";
import { TICKET_PRIORITIES, TICKET_STATUSES } from "./constants";

export const createTicketSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  description: z.string().trim().min(1, "Description is required").max(5000),
  priority: z.enum(TICKET_PRIORITIES),
  assignedToId: z.string().cuid().optional().nullable(),
  createdById: z.string().cuid("A valid creator is required"),
});

export const updateTicketSchema = z.object({
  title: z.string().trim().min(1).max(200).optional(),
  description: z.string().trim().min(1).max(5000).optional(),
  priority: z.enum(TICKET_PRIORITIES).optional(),
  assignedToId: z.string().cuid().nullable().optional(),
});

export const updateStatusSchema = z.object({
  status: z.enum(TICKET_STATUSES),
});

export const createCommentSchema = z.object({
  message: z.string().trim().min(1, "Comment message is required").max(2000),
  createdById: z.string().cuid("A valid author is required"),
});

export const ticketListQuerySchema = z.object({
  search: z.string().optional(),
  status: z.enum(TICKET_STATUSES).optional(),
});
