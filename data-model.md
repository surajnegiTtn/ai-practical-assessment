# Data Model

## Entity Relationship

```
User 1──* Ticket (createdBy)
User 1──* Ticket (assignedTo)
User 1──* Comment (author)
Ticket 1──* Comment
```

## User

| Field | Type | Notes |
|-------|------|-------|
| id | String (cuid) | Primary key |
| name | String | Required |
| email | String | Unique, required |
| role | String | Admin, Agent, User |

Seeded only — no user-management UI in Core.

## Ticket

| Field | Type | Notes |
|-------|------|-------|
| id | String (cuid) | Primary key |
| title | String | Required, max 200 |
| description | String | Required, max 5000 |
| priority | String | Low, Medium, High, Critical |
| status | String | Default "Open" |
| assignedToId | String? | FK → User, nullable |
| createdById | String | FK → User, required |
| createdAt | DateTime | Auto-set |
| updatedAt | DateTime | Auto-updated |

## Comment

| Field | Type | Notes |
|-------|------|-------|
| id | String (cuid) | Primary key |
| ticketId | String | FK → Ticket, cascade delete |
| message | String | Required, max 2000 |
| createdById | String | FK → User, required |
| createdAt | DateTime | Auto-set |

## Status State Machine

```
Open ──→ In Progress ──→ Resolved ──→ Closed
  │            │
  └──→ Cancelled ←──┘
```

Terminal states: Closed, Cancelled (no outgoing transitions).
