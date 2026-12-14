"use client";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  FormControlLabel,
  IconButton,
  MenuItem,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { AddPhotoAlternate, Close } from "@mui/icons-material";
import {
  CATEGORY_LABELS,
  EventCategory,
  EventFlier,
  RedtailsEvent,
  formatEventDate,
} from "../../data/events";
import { resizePhoto } from "./ItemForm";

/** Measures an image file's pixel size so fliers can be shown at matching heights. */
async function measure(file: File) {
  try {
    const bitmap = await createImageBitmap(file);
    return { width: bitmap.width, height: bitmap.height };
  } catch {
    return {};
  }
}

type EventFormProps = {
  /** Event being edited. Undefined when adding a new one. */
  event?: RedtailsEvent;
  /** When duplicating: the event to copy details and fliers from (dates are left blank). */
  copyFrom?: RedtailsEvent;
  onSaved: () => void;
  onCancel: () => void;
};

const EventForm = ({ event, copyFrom, onSaved, onCancel }: EventFormProps) => {
  const source = event ?? copyFrom;
  const [category, setCategory] = useState<EventCategory | "">(source?.category ?? "");
  const [title, setTitle] = useState(source?.title ?? "");
  // Dates are only carried over when editing, not when duplicating.
  const [date, setDate] = useState(event?.date ?? "");
  const [lastDay, setLastDay] = useState(event?.lastDay ?? "");
  const [rainDate, setRainDate] = useState(event?.rainDate ?? "");
  const [time, setTime] = useState(source?.time ?? "");
  const [location, setLocation] = useState(source?.location ?? "");
  const [bookingUrl, setBookingUrl] = useState(source?.bookingUrl ?? "");
  const [soldOut, setSoldOut] = useState(event?.soldOut ?? false);
  const [keepFliers, setKeepFliers] = useState<EventFlier[]>(source?.fliers ?? []);
  const [newFliers, setNewFliers] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const urls = newFliers.map((file) => URL.createObjectURL(file));
    setPreviews(urls);
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, [newFliers]);

  const handleFliers = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    setNewFliers((prev) => [...prev, ...files]);
    e.target.value = ""; // allow picking the same file again after removing it
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (keepFliers.length + newFliers.length === 0) {
      setError("Please add a flier image.");
      return;
    }
    setSaving(true);

    const form = new FormData();
    form.set("category", category);
    form.set("title", title);
    form.set("date", date);
    form.set("lastDay", lastDay);
    form.set("rainDate", rainDate);
    form.set("time", time);
    form.set("location", location);
    form.set("bookingUrl", bookingUrl);
    form.set("soldOut", String(soldOut));
    form.set("keepFliers", JSON.stringify(keepFliers.map((f) => f.src)));

    const resized = await Promise.all(newFliers.map(resizePhoto));
    const sizes = await Promise.all(resized.map(measure));
    resized.forEach((file) => form.append("fliers", file));
    form.set("flierSizes", JSON.stringify(sizes));

    const res = await fetch(event ? `/api/admin/events/${event.id}` : "/api/admin/events", {
      method: event ? "PUT" : "POST",
      body: form,
    });
    setSaving(false);
    if (res.ok) {
      onSaved();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Something went wrong. Please try again.");
    }
  };

  const thumbSx = {
    position: "relative",
    width: 96,
    height: 128,
    borderRadius: "4px",
    overflow: "hidden",
    border: "1px solid #ccc",
  } as const;

  const removeButtonSx = {
    position: "absolute",
    top: 2,
    right: 2,
    bgcolor: "rgba(0,0,0,0.6)",
    color: "#fff",
    "&:hover": { bgcolor: "rgba(0,0,0,0.8)" },
  } as const;

  const heading = event ? "Edit Event" : copyFrom ? "Duplicate Event" : "Add Event";

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <Typography variant="h6" sx={{ fontWeight: "bold", color: "text.primary" }}>
        {heading}
      </Typography>
      {copyFrom && (
        <Alert severity="info">
          Details and fliers were copied from &ldquo;{copyFrom.title}&rdquo;. Choose the new date and
          update anything that&apos;s different.
        </Alert>
      )}
      {!event && (
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          New events show on the site once they&apos;re approved.
        </Typography>
      )}
      {error && <Alert severity="error">{error}</Alert>}

      <TextField
        select
        label="Which page should this event appear on?"
        value={category}
        onChange={(e) => setCategory(e.target.value as EventCategory)}
        required
        fullWidth
      >
        {(Object.keys(CATEGORY_LABELS) as EventCategory[]).map((key) => (
          <MenuItem key={key} value={key}>
            {CATEGORY_LABELS[key]}
          </MenuItem>
        ))}
      </TextField>

      <TextField label="Event title" value={title} onChange={(e) => setTitle(e.target.value)} required fullWidth />

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
        <TextField
          label="Event date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          slotProps={{ inputLabel: { shrink: true } }}
        />
        <TextField
          label="Start time (optional)"
          placeholder="e.g. 9:30 AM"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <TextField
          label="Last day (multi-day events only)"
          type="date"
          value={lastDay}
          onChange={(e) => setLastDay(e.target.value)}
          slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: date || undefined } }}
        />
        <TextField
          label="Rain date (optional)"
          type="date"
          value={rainDate}
          onChange={(e) => setRainDate(e.target.value)}
          slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: date || undefined } }}
        />
      </Box>
      {date && (
        <Typography variant="body2" sx={{ color: "text.secondary", mt: -1 }}>
          Shows on the site as: <strong>{formatEventDate({ date, lastDay, rainDate, time })}</strong>
        </Typography>
      )}

      <TextField
        label="Location"
        placeholder="e.g. Lake Norman State Park, Troutman, NC"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        required
        fullWidth
      />
      <TextField
        label="Booking link (optional)"
        helperText="Paste the Peek link. Leave blank and the button will say “Contact Us to Book” instead."
        value={bookingUrl}
        onChange={(e) => setBookingUrl(e.target.value)}
        type="url"
        fullWidth
      />

      <Box>
        <Typography variant="body2" sx={{ color: "text.secondary", mb: 1 }}>
          Flier image(s). Add a second flier for a Spanish version; they show side by side.
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {keepFliers.map((flier) => (
            <Box key={flier.src} sx={thumbSx}>
              <Box component="img" src={flier.src} alt="" sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <IconButton
                size="small"
                aria-label="Remove flier"
                onClick={() => setKeepFliers((prev) => prev.filter((f) => f.src !== flier.src))}
                sx={removeButtonSx}
              >
                <Close fontSize="small" />
              </IconButton>
            </Box>
          ))}
          {previews.map((src, index) => (
            <Box key={src} sx={thumbSx}>
              <Box component="img" src={src} alt="" sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <IconButton
                size="small"
                aria-label="Remove flier"
                onClick={() => setNewFliers((prev) => prev.filter((_, i) => i !== index))}
                sx={removeButtonSx}
              >
                <Close fontSize="small" />
              </IconButton>
            </Box>
          ))}
          <Button
            component="label"
            variant="outlined"
            sx={{ width: 96, height: 128, flexDirection: "column", fontSize: "0.75rem" }}
          >
            <AddPhotoAlternate />
            Add flier
            <input type="file" accept="image/*" multiple hidden onChange={handleFliers} />
          </Button>
        </Box>
      </Box>

      <FormControlLabel
        control={<Switch checked={soldOut} onChange={(e) => setSoldOut(e.target.checked)} />}
        label="Sold out (shows a “Sold Out” button instead of “Book Now”)"
      />

      <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
        <Button onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
        <Button type="submit" variant="contained" disabled={saving}>
          {saving ? "Saving…" : "Save"}
        </Button>
      </Box>
    </Box>
  );
};

export default EventForm;
