import { TICKET_STATUSES, type TicketStatus } from "./constants";

const VALID_TRANSITIONS: Record<TicketStatus, TicketStatus[]> = {
  Open: ["In Progress", "Cancelled"],
  "In Progress": ["Resolved", "Cancelled"],
  Resolved: ["Closed"],
  Closed: [],
  Cancelled: [],
};

export function isTicketStatus(value: string): value is TicketStatus {
  return TICKET_STATUSES.includes(value as TicketStatus);
}

export function canTransition(from: string, to: string): boolean {
  if (!isTicketStatus(from) || !isTicketStatus(to)) {
    return false;
  }

  return VALID_TRANSITIONS[from].includes(to);
}

export function getValidNextStatuses(current: string): TicketStatus[] {
  if (!isTicketStatus(current)) {
    return [];
  }

  return VALID_TRANSITIONS[current];
}
