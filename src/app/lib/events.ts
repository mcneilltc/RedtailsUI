// Event storage. In production, events live in Vercel Blob: one JSON file
// holds every event and each flier image is its own blob (same setup as the
// shop). Only import this from server code.
//
// Local development without BLOB_READ_WRITE_TOKEN falls back to a git-ignored
// file (.local-data/events.json) and saves fliers to public/uploads/events/,
// so testing never touches the live site's data.

import { randomUUID } from "crypto";
import { mkdir, readFile, unlink, writeFile } from "fs/promises";
import path from "path";
import { del, get, put } from "@vercel/blob";
import {
  CATEGORY_LABELS,
  EventCategory,
  EventFlier,
  RedtailsEvent,
  seedEvents,
} from "../data/events";

const EVENTS_PATH = "events/events.json";
const useBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

const LOCAL_DATA_FILE = path.join(process.cwd(), ".local-data", "events.json");
const LOCAL_UPLOAD_DIR = path.join(process.cwd(), "public", "uploads", "events");

function assertStorage() {
  if (!useBlob() && process.env.NODE_ENV === "production") {
    throw new Error("BLOB_READ_WRITE_TOKEN is not set");
  }
}

/** Every event, including ones waiting for approval and past ones. */
export async function getAllEvents(): Promise<RedtailsEvent[]> {
  assertStorage();
  let text: string | null = null;

  if (useBlob()) {
    // useCache: false skips the CDN so edits show up immediately.
    const result = await get(EVENTS_PATH, { access: "public", useCache: false });
    if (result) text = await new Response(result.stream).text();
  } else {
    text = await readFile(LOCAL_DATA_FILE, "utf8").catch(() => null);
  }

  // Nothing saved yet: start from the events that used to live in the code.
  return text ? (JSON.parse(text) as RedtailsEvent[]) : seedEvents;
}

/** Only approved events — what the public site shows. */
export async function getPublishedEvents() {
  return (await getAllEvents()).filter((event) => event.status === "approved");
}

export async function saveAllEvents(events: RedtailsEvent[]) {
  assertStorage();
  const json = JSON.stringify(events, null, 2);
  if (useBlob()) {
    await put(EVENTS_PATH, json, {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
    });
  } else {
    await mkdir(path.dirname(LOCAL_DATA_FILE), { recursive: true });
    await writeFile(LOCAL_DATA_FILE, json);
  }
}

type NewFlier = { file: File; width?: number; height?: number };

export async function uploadFliers(eventId: string, fliers: NewFlier[], alt: string) {
  return Promise.all(
    fliers.map(async ({ file, width, height }): Promise<EventFlier> => {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
      let src: string;
      if (useBlob()) {
        const blob = await put(`events/fliers/${eventId}-${safeName}`, file, {
          access: "public",
          contentType: file.type || undefined,
          addRandomSuffix: true,
        });
        src = blob.url;
      } else {
        await mkdir(LOCAL_UPLOAD_DIR, { recursive: true });
        const name = `${eventId}-${randomUUID().slice(0, 8)}-${safeName}`;
        await writeFile(path.join(LOCAL_UPLOAD_DIR, name), Buffer.from(await file.arrayBuffer()));
        src = `/uploads/events/${name}`;
      }
      return { src, alt, width, height };
    }),
  );
}

/**
 * Deletes uploaded flier files that no remaining event uses. Fliers that ship
 * with the site (under /images/) are never deleted.
 */
export async function deleteUnusedFliers(srcs: string[], remaining: RedtailsEvent[]) {
  const inUse = new Set(remaining.flatMap((event) => event.fliers.map((f) => f.src)));
  const unused = srcs.filter((src) => !inUse.has(src));

  const blobUrls = unused.filter((src) => src.startsWith("https://"));
  if (useBlob() && blobUrls.length > 0) await del(blobUrls);

  const localFiles = unused.filter((src) => src.startsWith("/uploads/events/"));
  await Promise.all(
    localFiles.map((src) => unlink(path.join(LOCAL_UPLOAD_DIR, path.basename(src))).catch(() => {})),
  );
}

const isDay = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value);

/** Reads the add/edit form sent by the admin page. Returns an error message if invalid. */
export function readEventForm(form: FormData) {
  const text = (name: string) => String(form.get(name) ?? "").trim();

  const title = text("title");
  const category = text("category") as EventCategory;
  const date = text("date");
  const lastDay = text("lastDay");
  const rainDate = text("rainDate");
  const time = text("time");
  const location = text("location");
  const bookingUrl = text("bookingUrl");
  const soldOut = form.get("soldOut") === "true";

  // New flier files, with their pixel sizes measured in the browser.
  const files = form.getAll("fliers").filter((v): v is File => v instanceof File && v.size > 0);
  const sizes: { width?: number; height?: number }[] = JSON.parse(text("flierSizes") || "[]");
  const newFliers = files.map((file, i) => ({ file, ...sizes[i] }));

  if (!title) return { error: "Please enter a title." } as const;
  if (!(category in CATEGORY_LABELS)) return { error: "Please choose which page the event goes on." } as const;
  if (!isDay(date)) return { error: "Please choose the event date." } as const;
  if (lastDay && (!isDay(lastDay) || lastDay < date)) {
    return { error: "The last day can't be before the event date." } as const;
  }
  if (rainDate && (!isDay(rainDate) || rainDate < date)) {
    return { error: "The rain date can't be before the event date." } as const;
  }
  if (!location) return { error: "Please enter a location." } as const;
  if (bookingUrl && !/^https?:\/\//.test(bookingUrl)) {
    return { error: "The booking link must start with http:// or https://" } as const;
  }

  return {
    fields: {
      title,
      category,
      date,
      lastDay: lastDay || undefined,
      rainDate: rainDate || undefined,
      time: time || undefined,
      location,
      bookingUrl: bookingUrl || undefined,
      soldOut,
    },
    newFliers,
  } as const;
}
