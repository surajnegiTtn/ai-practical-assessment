import { TICKET_PRIORITIES, TICKET_STATUSES } from "@/lib/constants";

const statusStyles: Record<string, string> = {
  Open: "bg-blue-100 text-blue-800",
  "In Progress": "bg-amber-100 text-amber-800",
  Resolved: "bg-green-100 text-green-800",
  Closed: "bg-zinc-200 text-zinc-700",
  Cancelled: "bg-red-100 text-red-800",
};

const priorityStyles: Record<string, string> = {
  Low: "bg-zinc-100 text-zinc-700",
  Medium: "bg-sky-100 text-sky-800",
  High: "bg-orange-100 text-orange-800",
  Critical: "bg-red-100 text-red-800",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[status] ?? "bg-zinc-100 text-zinc-700"}`}
    >
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: string }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${priorityStyles[priority] ?? "bg-zinc-100 text-zinc-700"}`}
    >
      {priority}
    </span>
  );
}

export function ErrorMessage({ message }: { message: string | null }) {
  if (!message) return null;

  return (
    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
      {message}
    </div>
  );
}

export { TICKET_PRIORITIES, TICKET_STATUSES };
