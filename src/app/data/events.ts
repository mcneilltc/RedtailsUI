// Shared event types and helpers, used by both the site pages and the admin.
//
// Events are added and edited from the admin page (/admin → Events) and stored
// in Vercel Blob (see lib/events.ts). The `seedEvents` list below is only used
// the very first time, before anything has been saved from the admin page.

export type EventCategory = "kayaking" | "camping" | "hiking" | "special";

export const CATEGORY_LABELS: Record<EventCategory, string> = {
  kayaking: "Kayaking",
  camping: "Camping",
  hiking: "Hiking",
  special: "Special Events",
};

export type EventFlier = {
  src: string;
  alt: string;
  /** Image size in pixels, used to show fliers at matching heights. Defaults to 1024 x 1536 (2:3). */
  width?: number;
  height?: number;
};

export type EventStatus = "pending" | "approved";

export type RedtailsEvent = {
  id: string;
  title: string;
  category: EventCategory;
  /** First day of the event, "YYYY-MM-DD". Used for sorting. */
  date: string;
  /** Last day of a multi-day event, "YYYY-MM-DD". */
  lastDay?: string;
  /** Rain date, "YYYY-MM-DD". The event stays listed until this day. */
  rainDate?: string;
  /** Start time as typed, e.g. "9:30 AM". */
  time?: string;
  location: string;
  /** Peek (or other) booking link. Blank sends people to the Contact page. */
  bookingUrl?: string;
  soldOut?: boolean;
  /** One or more fliers (e.g. English + Spanish), shown side by side. */
  fliers: EventFlier[];
  /** Only "approved" events show on the site. */
  status: EventStatus;
  createdAt?: string;
};

export const seedEvents: RedtailsEvent[] = [
  {
    id: "mens-paddle-2026-10",
    title: "Basecamp on Water: A Men's Paddle Experience",
    category: "kayaking",
    date: "2026-10-24",
    time: "9:30 AM",
    location: "York Hill Boat Ramp, Linwood, NC",
    bookingUrl: "https://book.peek.com/s/c76e9d6c-44fd-4cda-821d-fc3611e33423/D0Ow9",
    status: "approved",
    fliers: [
      {
        src: "/images/kayaks/fliers/mens-paddle.png",
        width: 1024,
        height: 1536,
        alt: "Basecamp on Water men's paddle on the Yadkin River, October 24, 2026",
      },
    ],
  },
  {
    id: "november-drift-2026",
    title: "November Drift: Fall Afternoon Paddle",
    category: "kayaking",
    date: "2026-11-15",
    rainDate: "2026-11-22",
    time: "1:00 PM",
    location: "Morrow Mountain State Park, Albemarle, NC",
    bookingUrl: "https://book.peek.com/s/c76e9d6c-44fd-4cda-821d-fc3611e33423/okka1",
    status: "approved",
    fliers: [
      {
        src: "/images/kayaks/fliers/november-drift.png",
        width: 1122,
        height: 1402,
        alt: "November Drift Fall Afternoon Kayaking",
      },
      {
        src: "/images/kayaks/fliers/november-drift-es.png",
        width: 1122,
        height: 1402,
        alt: "Evento de Kayak de Otoño: Drift de Noviembre",
      },
    ],
  },
  {
    id: "family-campout-2026-09",
    title: "Family Campout & Kayak Experience",
    category: "camping",
    date: "2026-09-12",
    lastDay: "2026-09-13",
    time: "10:00 AM",
    location: "Lake Norman, NC",
    bookingUrl: "https://book.peek.com/s/c76e9d6c-44fd-4cda-821d-fc3611e33423/N3z6k",
    status: "approved",
    fliers: [
      {
        src: "/images/camping/Family-campout.PNG",
        width: 1024,
        height: 1535,
        alt: "Family Campout at Lake Norman State Park",
      },
    ],
  },
];

// ---- Dates ------------------------------------------------------------------

/** Parse "YYYY-MM-DD" as a calendar day (no time-zone shifting). */
const toDate = (day: string) => {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};

const fmt = (day: string, options: Intl.DateTimeFormatOptions) =>
  toDate(day).toLocaleDateString("en-US", { timeZone: "UTC", ...options });

/** The last day the event should stay listed as upcoming. */
export const listedUntil = (event: Pick<RedtailsEvent, "date" | "lastDay" | "rainDate">) =>
  [event.date, event.lastDay, event.rainDate].filter(Boolean).sort().at(-1)!;

/**
 * The date line shown on event cards, e.g.
 * "Saturday, October 24, 2026 · 9:30 AM" or "September 12–13, 2026 · 10:00 AM (rain date Sep 20)".
 */
export const formatEventDate = (
  event: Pick<RedtailsEvent, "date" | "lastDay" | "rainDate" | "time">,
) => {
  const { date, lastDay, rainDate, time } = event;
  let text: string;

  if (lastDay && lastDay > date) {
    const [sy, sm] = date.split("-");
    const [ey, em] = lastDay.split("-");
    if (sy !== ey) {
      text = `${fmt(date, { month: "long", day: "numeric", year: "numeric" })} – ${fmt(lastDay, { month: "long", day: "numeric", year: "numeric" })}`;
    } else if (sm !== em) {
      text = `${fmt(date, { month: "long", day: "numeric" })} – ${fmt(lastDay, { month: "long", day: "numeric" })}, ${ey}`;
    } else {
      text = `${fmt(date, { month: "long", day: "numeric" })}–${fmt(lastDay, { day: "numeric" })}, ${ey}`;
    }
  } else {
    text = fmt(date, { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  }

  if (time?.trim()) text += ` · ${time.trim()}`;
  if (rainDate) text += ` (rain date ${fmt(rainDate, { month: "short", day: "numeric" })})`;
  return text;
};

/** Today's date in the visitor's time zone as "YYYY-MM-DD". */
export const todayString = () => {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

/** Events that have already ended, most recent first. */
export const getPastEvents = (list: RedtailsEvent[], category?: EventCategory) => {
  const today = todayString();
  return list
    .filter((event) => listedUntil(event) < today)
    .filter((event) => !category || event.category === category)
    .sort((a, b) => b.date.localeCompare(a.date));
};

/** Events that haven't ended yet, soonest first. */
export const getUpcomingEvents = (list: RedtailsEvent[], category?: EventCategory) => {
  const today = todayString();
  return list
    .filter((event) => listedUntil(event) >= today)
    .filter((event) => !category || event.category === category)
    .sort((a, b) => a.date.localeCompare(b.date));
};
