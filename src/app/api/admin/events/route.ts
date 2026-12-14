import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import type { EventFlier, RedtailsEvent } from "../../../data/events";
import { isAdmin } from "../../../lib/adminAuth";
import { getAllEvents, readEventForm, saveAllEvents, uploadFliers } from "../../../lib/events";

// Add a new event. It starts as "Waiting for approval" and doesn't show on the
// site until it's approved. `keepFliers` (used by Duplicate) lists fliers
// already used by another event to reuse.
export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }

  const form = await request.formData();
  const parsed = readEventForm(form);
  if ("error" in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const events = await getAllEvents();
  const existingFliers = new Map(events.flatMap((e) => e.fliers.map((f) => [f.src, f] as const)));
  const requestedKeep: string[] = JSON.parse(String(form.get("keepFliers") ?? "[]"));
  const kept: EventFlier[] = requestedKeep
    .map((src) => existingFliers.get(src))
    .filter((f): f is EventFlier => Boolean(f));

  const id = randomUUID();
  const added = await uploadFliers(id, parsed.newFliers, `${parsed.fields.title} flier`);

  const event: RedtailsEvent = {
    id,
    ...parsed.fields,
    fliers: [...kept, ...added],
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  await saveAllEvents([event, ...events]);
  return NextResponse.json(event);
}
