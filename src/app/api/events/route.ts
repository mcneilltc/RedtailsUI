import { NextResponse } from "next/server";
import { getPublishedEvents } from "../../lib/events";

// Always read fresh so new or approved events show up right away.
export const dynamic = "force-dynamic";

// Approved events for the public site pages.
export async function GET() {
  try {
    return NextResponse.json(await getPublishedEvents());
  } catch (error) {
    console.error("Could not load events", error);
    return NextResponse.json({ error: "Could not load events" }, { status: 500 });
  }
}
