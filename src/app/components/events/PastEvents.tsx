"use client";
import React, { useState } from "react";
import { Box, Dialog, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { EventCategory, RedtailsEvent, formatEventDate, getPastEvents } from "../../data/events";
import { usePublishedEvents } from "./EventList";

type PastEventsProps = {
  category?: EventCategory;
  title?: string;
};

/**
 * A gallery of fliers from events that have already happened. Click a flier
 * to see it larger. Renders nothing until there's at least one past event.
 */
const PastEvents = ({ category, title = "Past Events" }: PastEventsProps) => {
  const events = usePublishedEvents();
  const [open, setOpen] = useState<RedtailsEvent | null>(null);

  if (events === null) return null;
  const past = getPastEvents(events, category).filter((event) => event.fliers.length > 0);
  if (past.length === 0) return null;

  return (
    <Box component="section" aria-labelledby="past-events-heading" sx={{ width: "100%", mt: 8 }}>
      <Typography
        id="past-events-heading"
        variant="h5"
        component="h2"
        sx={{ textAlign: "center", fontWeight: "bold", color: "text.primary", mb: 1 }}
      >
        {title}
      </Typography>
      <Typography variant="body2" sx={{ textAlign: "center", color: "text.secondary", mb: 3 }}>
        A look back at adventures we&apos;ve shared. Click a flier to see it larger.
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)", md: "repeat(4, 1fr)" },
          gap: 2,
        }}
      >
        {past.map((event) => {
          // Only the first flier, so English/Spanish pairs don't show twice.
          const flier = event.fliers[0];
          return (
            <Box
              key={event.id}
              component="button"
              type="button"
              onClick={() => setOpen(event)}
              aria-label={`${event.title}, ${formatEventDate(event)}. View flier larger.`}
              title={event.title}
              sx={{
                p: 0,
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "8px",
                overflow: "hidden",
                cursor: "zoom-in",
                bgcolor: "background.paper",
                aspectRatio: "2 / 3",
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover, &:focus-visible": { transform: "translateY(-2px)", boxShadow: 4 },
              }}
            >
              <Box
                component="img"
                src={flier.src}
                alt=""
                loading="lazy"
                sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </Box>
          );
        })}
      </Box>

      <Dialog
        open={open !== null}
        onClose={() => setOpen(null)}
        maxWidth="md"
        aria-label={open ? `${open.title} flier` : undefined}
      >
        {open && (
          <Box sx={{ position: "relative", bgcolor: "background.paper" }}>
            <IconButton
              aria-label="Close"
              onClick={() => setOpen(null)}
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
                bgcolor: "rgba(0,0,0,0.6)",
                color: "#fff",
                "&:hover": { bgcolor: "rgba(0,0,0,0.8)" },
              }}
            >
              <CloseIcon />
            </IconButton>
            <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 1 }}>
              {open.fliers.map((flier) => (
                <Box
                  key={flier.src}
                  component="img"
                  src={flier.src}
                  alt={flier.alt}
                  sx={{ display: "block", maxWidth: "100%", maxHeight: "85vh", objectFit: "contain", minWidth: 0, flex: 1 }}
                />
              ))}
            </Box>
          </Box>
        )}
      </Dialog>
    </Box>
  );
};

export default PastEvents;
