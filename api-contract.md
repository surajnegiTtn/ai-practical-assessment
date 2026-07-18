# API Contract

## GET /api/tickets

**Purpose:** List tickets with optional search and status filter.

**Query params:**
- `search` (optional) — keyword search in title and description
- `status` (optional) — filter by status enum

**Response 200:**
```json
[
  {
    "id": "cuid",
    "title": "string",
    "description": "string",
    "priority": "Low | Medium | High | Critical",
    "status": "Open | In Progress | Resolved | Closed | Cancelled",
    "assignedToId": "cuid | null",
    "createdById": "cuid",
    "createdAt": "ISO datetime",
    "updatedAt": "ISO datetime",
    "assignee": { "id": "cuid", "name": "string", "email": "string" } | null,
    "creator": { "id": "cuid", "name": "string", "email": "string" },
    "_count": { "comments": 0 }
  }
]
```

---

## POST /api/tickets

**Purpose:** Create a new ticket.

**Request:**
```json
{
  "title": "string (required, 1-200 chars)",
  "description": "string (required, 1-5000 chars)",
  "priority": "Low | Medium | High | Critical",
  "createdById": "cuid (required)",
  "assignedToId": "cuid | null (optional)"
}
```

**Response 201:** Created ticket object.

**Errors:** 400 for validation failure or missing user references.

---

## GET /api/tickets/:id

**Purpose:** Get ticket detail with comments.

**Response 200:** Ticket with assignee, creator, and comments array.

**Errors:** 404 if ticket not found.

---

## PATCH /api/tickets/:id

**Purpose:** Update ticket fields (not status).

**Request:**
```json
{
  "title": "string (optional)",
  "description": "string (optional)",
  "priority": "enum (optional)",
  "assignedToId": "cuid | null (optional)"
}
```

**Response 200:** Updated ticket.

**Errors:** 400 validation, 404 not found.

---

## PATCH /api/tickets/:id/status

**Purpose:** Change ticket status (state machine enforced).

**Request:**
```json
{
  "status": "Open | In Progress | Resolved | Closed | Cancelled"
}
```

**Valid transitions:**
- Open → In Progress, Cancelled
- In Progress → Resolved, Cancelled
- Resolved → Closed

**Response 200:** Updated ticket.

**Errors:**
- 400 — invalid transition: `{ "error": "Invalid status transition from \"Open\" to \"Closed\"" }`
- 404 — ticket not found

---

## POST /api/tickets/:id/comments

**Purpose:** Add a comment to a ticket.

**Request:**
```json
{
  "message": "string (required, 1-2000 chars)",
  "createdById": "cuid (required)"
}
```

**Response 201:** Created comment with author.

**Errors:** 400 validation, 404 ticket not found.

---

## GET /api/users

**Purpose:** List seeded users for dropdowns.

**Response 200:**
```json
[
  { "id": "cuid", "name": "string", "email": "string", "role": "string" }
]
```
