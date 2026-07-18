# UI Flow

## Screens

### 1. Ticket List (`/tickets`)

- Header with app title and "New Ticket" button
- Search input (keyword) and status filter dropdown
- Table: title, status badge, priority badge, assignee, comment count
- Click title → ticket detail
- Empty state with link to create first ticket

### 2. Create Ticket (`/tickets/new`)

- Form: title, description, priority, created by (user dropdown), assignee (optional)
- Submit → POST `/api/tickets` → redirect to detail page
- Error message displayed on validation failure

### 3. Ticket Detail (`/tickets/[id]`)

**Sections:**

1. **Header** — title, status badge, priority badge, creator, assignee
2. **Update ticket** — edit title, description, priority, assignee; save
3. **Change status** — buttons for valid next statuses only; error on invalid
4. **Comments** — list existing comments; form to add new comment

### Navigation

```
/ → redirect to /tickets
/tickets → list
/tickets/new → create
/tickets/[id] → detail
```

## Error States

- API errors shown in red banner above relevant form
- Status change errors shown separately from general errors
- Loading state while fetching ticket list/detail

## User Selection

Since there is no auth, users are selected from seeded dropdowns for:
- Ticket creator (create form)
- Comment author (detail page)
