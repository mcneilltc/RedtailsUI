import { NextResponse } from "next/server";
import type { RedtailsEvent } from "../../../../data/events";
import { isAdmin } from "../../../../lib/adminAuth";
import {
  deleteUnusedFliers,
  getAllEvents,
  readEventForm,
  saveAllEvents,
  uploadFliers,
} from "../../../../lib/events";

type Params = { params: Promise<{ id: string }> };

const unauthorized = () => NextResponse.json({ error: "Not signed in" }, { status: 401 });
const notFound = () => NextResponse.json({ error: "Event not found" }, { status: 404 });

// Edit an event. `keepFliers` lists the existing flier URLs to keep, in order;
// new `fliers` are added after them. Approval status is left as it was.
export async function PUT(request: Request, { params }: Params) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await params;

  const form = await request.formData();
  const parsed = readEventForm(form);
  if ("error" in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const events = await getAllEvents();
  const index = events.findIndex((event) => event.id === id);
  if (index === -1) return notFound();
  const existing = events[index];

  const requestedKeep: string[] = JSON.parse(String(form.get("keepFliers") ?? "[]"));
  const kept = requestedKeep
    .map((src) => existing.fliers.find((f) => f.src === src))
    .filter((f): f is RedtailsEvent["fliers"][number] => Boolean(f));
  const removed = existing.fliers.filter((f) => !requestedKeep.includes(f.src)).map((f) => f.src);
  const added = await uploadFliers(id, parsed.newFliers, `${parsed.fields.title} flier`);

  // Fields left blank in the form are cleared rather than kept.
  const updated: RedtailsEvent = {
    id,
    status: existing.status,
    createdAt: existing.createdAt,
    ...parsed.fields,
    fliers: [...kept, ...added],
  };
  events[index] = updated;
  await saveAllEvents(events);
  await deleteUnusedFliers(removed, events);
  return NextResponse.json(updated);
}

// Quick actions from the event list: approve, move back to waiting, sold out.
export async function PATCH(request: Request, { params }: Params) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await params;
  const body = (await request.json().catch(() => ({}))) as {
    status?: unknown;
    soldOut?: unknown;
  };

  const events = await getAllEvents();
  const index = events.findIndex((event) => event.id === id);
  if (index === -1) return notFound();

  const updated = { ...events[index] };
  if (body.status === "approved" || body.status === "pending") updated.status = body.status;
  if (typeof body.soldOut === "boolean") updated.soldOut = body.soldOut;

  events[index] = updated;
  await saveAllEvents(events);
  return NextResponse.json(updated);
}

export async function DELETE(_request: Request, { params }: Params) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await params;

  const events = await getAllEvents();
  const event = events.find((e) => e.id === id);
  if (!event) return notFound();

  const remaining = events.filter((e) => e.id !== id);
  await saveAllEvents(remaining);
  await deleteUnusedFliers(event.fliers.map((f) => f.src), remaining);
  return NextResponse.json({ ok: true });
}
