"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import {
  ErrorMessage,
  PriorityBadge,
  StatusBadge,
  TICKET_PRIORITIES,
} from "@/components/ui";
import { getValidNextStatuses } from "@/lib/ticket-state-machine";

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

type Comment = {
  id: string;
  message: string;
  createdAt: string;
  author: { id: string; name: string; email: string };
};

type Ticket = {
  id: string;
  title: string;
  description: string;
  priority: string;
  status: string;
  assignedToId: string | null;
  createdById: string;
  assignee: User | null;
  creator: User;
  comments: Comment[];
};

export default function TicketDetailPage() {
  const params = useParams<{ id: string }>();
  const ticketId = params.id;

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("");
  const [assignedToId, setAssignedToId] = useState("");
  const [commentMessage, setCommentMessage] = useState("");
  const [commentAuthorId, setCommentAuthorId] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadPageData() {
      setLoading(true);
      setError(null);

      try {
        const [usersResponse, ticketResponse] = await Promise.all([
          fetch("/api/users"),
          fetch(`/api/tickets/${ticketId}`),
        ]);

        if (cancelled) return;

        if (usersResponse.ok) {
          const usersData = await usersResponse.json();
          setUsers(usersData);
          if (usersData.length > 0) {
            setCommentAuthorId(usersData[0].id);
          }
        }

        const ticketBody = await ticketResponse.json();
        if (!ticketResponse.ok) {
          setError(ticketBody.error ?? "Failed to load ticket");
          setTicket(null);
          return;
        }

        setTicket(ticketBody);
        setTitle(ticketBody.title);
        setDescription(ticketBody.description);
        setPriority(ticketBody.priority);
        setAssignedToId(ticketBody.assignedToId ?? "");
      } catch {
        if (!cancelled) {
          setError("Failed to load ticket");
          setTicket(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPageData();

    return () => {
      cancelled = true;
    };
  }, [ticketId]);

  const reloadTicket = useCallback(async () => {
    const response = await fetch(`/api/tickets/${ticketId}`);
    const body = await response.json();

    if (!response.ok) {
      setError(body.error ?? "Failed to load ticket");
      return;
    }

    setTicket(body);
    setTitle(body.title);
    setDescription(body.description);
    setPriority(body.priority);
    setAssignedToId(body.assignedToId ?? "");
  }, [ticketId]);

  async function handleUpdate(event: FormEvent) {
    event.preventDefault();
    setError(null);

    const response = await fetch(`/api/tickets/${ticketId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        description,
        priority,
        assignedToId: assignedToId || null,
      }),
    });

    const body = await response.json();
    if (!response.ok) {
      setError(body.error ?? "Failed to update ticket");
      return;
    }

    setTicket((current) => (current ? { ...current, ...body } : current));
  }

  async function handleStatusChange(nextStatus: string) {
    setStatusError(null);

    const response = await fetch(`/api/tickets/${ticketId}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });

    const body = await response.json();
    if (!response.ok) {
      setStatusError(body.error ?? "Invalid status transition");
      return;
    }

    setTicket((current) => (current ? { ...current, status: body.status } : current));
  }

  async function handleAddComment(event: FormEvent) {
    event.preventDefault();
    setError(null);

    const response = await fetch(`/api/tickets/${ticketId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: commentMessage,
        createdById: commentAuthorId,
      }),
    });

    const body = await response.json();
    if (!response.ok) {
      setError(body.error ?? "Failed to add comment");
      return;
    }

    setCommentMessage("");
    await reloadTicket();
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50">
        <AppHeader />
        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
          <p className="text-sm text-zinc-500">Loading ticket...</p>
        </main>
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="min-h-screen bg-zinc-50">
        <AppHeader />
        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
          <ErrorMessage message={error ?? "Ticket not found"} />
          <Link href="/tickets" className="mt-4 inline-block text-sm text-blue-600">
            Back to tickets
          </Link>
        </main>
      </div>
    );
  }

  const nextStatuses = getValidNextStatuses(ticket.status);

  return (
    <div className="min-h-screen bg-zinc-50">
      <AppHeader />
      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        <div>
          <Link href="/tickets" className="text-sm text-blue-600 hover:underline">
            ← Back to tickets
          </Link>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold text-zinc-900">{ticket.title}</h1>
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </div>
          <p className="mt-2 text-sm text-zinc-500">
            Created by {ticket.creator.name} · Assigned to{" "}
            {ticket.assignee?.name ?? "Unassigned"}
          </p>
        </div>

        <ErrorMessage message={error} />
        <ErrorMessage message={statusError} />

        <section className="rounded-xl border border-zinc-200 bg-white p-6">
          <h2 className="text-lg font-medium text-zinc-900">Update ticket</h2>
          <form onSubmit={handleUpdate} className="mt-4 space-y-4">
            <label className="block text-sm">
              <span className="font-medium text-zinc-700">Title</span>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-zinc-700">Description</span>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2"
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="font-medium text-zinc-700">Priority</span>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2"
                >
                  {TICKET_PRIORITIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm">
                <span className="font-medium text-zinc-700">Assignee</span>
                <select
                  value={assignedToId}
                  onChange={(e) => setAssignedToId(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2"
                >
                  <option value="">Unassigned</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Save changes
            </button>
          </form>
        </section>

        <section className="rounded-xl border border-zinc-200 bg-white p-6">
          <h2 className="text-lg font-medium text-zinc-900">Change status</h2>
          <p className="mt-1 text-sm text-zinc-500">
            Only valid lifecycle transitions are allowed.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {nextStatuses.length === 0 ? (
              <p className="text-sm text-zinc-500">No further transitions available.</p>
            ) : (
              nextStatuses.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => handleStatusChange(status)}
                  className="rounded-lg border border-zinc-300 px-3 py-2 text-sm hover:bg-zinc-50"
                >
                  Move to {status}
                </button>
              ))
            )}
          </div>
        </section>

        <section className="rounded-xl border border-zinc-200 bg-white p-6">
          <h2 className="text-lg font-medium text-zinc-900">Comments</h2>
          <div className="mt-4 space-y-4">
            {ticket.comments.length === 0 ? (
              <p className="text-sm text-zinc-500">No comments yet.</p>
            ) : (
              ticket.comments.map((comment) => (
                <article key={comment.id} className="rounded-lg bg-zinc-50 p-4">
                  <p className="text-sm text-zinc-800">{comment.message}</p>
                  <p className="mt-2 text-xs text-zinc-500">
                    {comment.author.name} · {new Date(comment.createdAt).toLocaleString()}
                  </p>
                </article>
              ))
            )}
          </div>

          <form onSubmit={handleAddComment} className="mt-6 space-y-3">
            <label className="block text-sm">
              <span className="font-medium text-zinc-700">Add comment</span>
              <textarea
                required
                rows={3}
                value={commentMessage}
                onChange={(e) => setCommentMessage(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-zinc-700">Author</span>
              <select
                value={commentAuthorId}
                onChange={(e) => setCommentAuthorId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2"
              >
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
            >
              Add comment
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
