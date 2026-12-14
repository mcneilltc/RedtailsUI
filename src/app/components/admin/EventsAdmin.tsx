"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Add } from "@mui/icons-material";
import {
  CATEGORY_LABELS,
  RedtailsEvent,
  formatEventDate,
  listedUntil,
  todayString,
} from "../../data/events";
import EventForm from "./EventForm";

type FormState =
  | { mode: "closed" }
  | { mode: "add" }
  | { mode: "edit"; event: RedtailsEvent }
  | { mode: "duplicate"; event: RedtailsEvent };

const EventsAdmin = ({ events }: { events: RedtailsEvent[] }) => {
  const router = useRouter();
  const theme = useTheme();
  const isPhone = useMediaQuery(theme.breakpoints.down("sm"));
  const [form, setForm] = useState<FormState>({ mode: "closed" });
  const [busyId, setBusyId] = useState<string | null>(null);

  // Work out "past" after mount so it uses the admin's own date.
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(todayString()), []);

  const closeForm = () => setForm({ mode: "closed" });
  const handleSaved = () => {
    closeForm();
    router.refresh();
  };

  const patch = async (event: RedtailsEvent, body: Record<string, unknown>) => {
    setBusyId(event.id);
    const res = await fetch(`/api/admin/events/${event.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setBusyId(null);
    if (res.ok) router.refresh();
    else window.alert("Couldn't update that event. Please try again.");
  };

  const handleDelete = async (event: RedtailsEvent) => {
    if (!window.confirm(`Delete "${event.title}"? This can't be undone.`)) return;
    setBusyId(event.id);
    const res = await fetch(`/api/admin/events/${event.id}`, { method: "DELETE" });
    setBusyId(null);
    if (res.ok) router.refresh();
    else window.alert("Couldn't delete that event. Please try again.");
  };

  const isPast = (event: RedtailsEvent) => today !== null && listedUntil(event) < today;
  const byDate = (a: RedtailsEvent, b: RedtailsEvent) => a.date.localeCompare(b.date);

  const waiting = events.filter((e) => e.status === "pending" && !isPast(e)).sort(byDate);
  const upcoming = events.filter((e) => e.status === "approved" && !isPast(e)).sort(byDate);
  const past = events.filter(isPast).sort((a, b) => byDate(b, a)); // most recent first

  const renderRow = (event: RedtailsEvent, past = false) => {
    const busy = busyId === event.id;
    return (
      <Box
        key={event.id}
        sx={{
          display: "flex",
          gap: 2,
          p: 1.5,
          alignItems: "center",
          flexWrap: { xs: "wrap", sm: "nowrap" },
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor: event.status === "pending" && !past ? "warning.main" : "divider",
          borderRadius: "8px",
          opacity: past ? 0.85 : 1,
        }}
      >
        <Box
          sx={{
            width: 60,
            height: 80,
            flex: "none",
            borderRadius: "4px",
            overflow: "hidden",
            bgcolor: "action.hover",
          }}
        >
          {event.fliers[0] && (
            <Box
              component="img"
              src={event.fliers[0].src}
              alt=""
              sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          )}
        </Box>

        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography sx={{ fontWeight: "bold", color: "text.primary" }}>{event.title}</Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {formatEventDate(event)}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {event.location}
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mt: 0.5 }}>
            <Chip label={CATEGORY_LABELS[event.category]} size="small" variant="outlined" />
            {event.status === "pending" &&
              (past ? (
                <Chip label="Hidden from site" size="small" variant="outlined" />
              ) : (
                <Chip label="Waiting for approval" size="small" color="warning" />
              ))}
            {event.soldOut && <Chip label="Sold out" size="small" />}
            {!event.bookingUrl && <Chip label="No booking link" size="small" variant="outlined" />}
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "row", sm: "column" },
            flexWrap: "wrap",
            gap: 0.5,
            alignItems: "stretch",
            width: { xs: "100%", sm: "auto" },
          }}
        >
          {event.status === "pending" && !past && (
            <Button
              size="small"
              variant="contained"
              color="success"
              disabled={busy}
              onClick={() => patch(event, { status: "approved" })}
            >
              Approve
            </Button>
          )}
          {!past && (
            <>
              <Button size="small" disabled={busy} onClick={() => setForm({ mode: "edit", event })}>
                Edit
              </Button>
              <Button size="small" disabled={busy} onClick={() => patch(event, { soldOut: !event.soldOut })}>
                {event.soldOut ? "Mark available" : "Mark sold out"}
              </Button>
            </>
          )}
          <Button size="small" disabled={busy} onClick={() => setForm({ mode: "duplicate", event })}>
            Duplicate
          </Button>
          {event.status === "approved" && (
            <Button size="small" disabled={busy} onClick={() => patch(event, { status: "pending" })}>
              Hide from site
            </Button>
          )}
          {event.status === "pending" && past && (
            <Button size="small" disabled={busy} onClick={() => patch(event, { status: "approved" })}>
              Show on site
            </Button>
          )}
          <Button size="small" color="error" disabled={busy} onClick={() => handleDelete(event)}>
            Delete
          </Button>
        </Box>
      </Box>
    );
  };

  const section = (title: string, hint: string, list: RedtailsEvent[], past = false) => (
    <Box component="section" sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ fontWeight: "bold", color: "text.primary" }}>
        {title} ({list.length})
      </Typography>
      <Typography variant="body2" sx={{ color: "text.secondary", mb: 1.5 }}>
        {hint}
      </Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
        {list.length === 0 ? (
          <Typography variant="body2" sx={{ color: "text.secondary", fontStyle: "italic" }}>
            None right now.
          </Typography>
        ) : (
          list.map((event) => renderRow(event, past))
        )}
      </Box>
    </Box>
  );

  return (
    <Box>
      <Button
        variant="contained"
        startIcon={<Add />}
        onClick={() => setForm({ mode: "add" })}
        fullWidth={isPhone}
        sx={{ mb: 3 }}
      >
        Add Event
      </Button>

      {today !== null && (
        <>
          {section(
            "Waiting for approval",
            "Not on the site yet. Click Approve to publish.",
            waiting,
          )}
          {section("Upcoming", "Live on the site now.", upcoming)}
          {section(
            "Past events",
            "Already happened. Their fliers show in the Past Events gallery on their page (unless hidden). Use Duplicate to run one again.",
            past,
            true,
          )}
        </>
      )}

      <Dialog open={form.mode !== "closed"} onClose={closeForm} fullScreen={isPhone} fullWidth maxWidth="sm">
        <DialogContent>
          {form.mode !== "closed" && (
            <EventForm
              key={form.mode === "add" ? "new" : `${form.mode}-${form.event.id}`}
              event={form.mode === "edit" ? form.event : undefined}
              copyFrom={form.mode === "duplicate" ? form.event : undefined}
              onSaved={handleSaved}
              onCancel={closeForm}
            />
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default EventsAdmin;
