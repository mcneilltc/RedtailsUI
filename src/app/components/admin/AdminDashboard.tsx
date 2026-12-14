"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Alert, Box, Button, Tab, Tabs, Typography } from "@mui/material";
import type { RedtailsEvent } from "../../data/events";
import type { ShopItem } from "../../lib/shop";
import EventsAdmin from "./EventsAdmin";
import ShopAdmin from "./ShopAdmin";

type AdminDashboardProps = {
  /** null when event storage couldn't be reached. */
  events: RedtailsEvent[] | null;
  /** null when shop storage couldn't be reached. */
  items: ShopItem[] | null;
};

const storageHelp = (
  <>
    Make sure a Vercel Blob store is connected to this project and BLOB_READ_WRITE_TOKEN is set
    for this environment (run <code>vercel env pull</code> and restart for local development).
  </>
);

const AdminDashboard = ({ events, items }: AdminDashboardProps) => {
  const router = useRouter();
  const [tab, setTab] = useState<"events" | "shop">("events");
  const waitingCount = events?.filter((e) => e.status === "pending").length ?? 0;

  const handleSignOut = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", pb: 4 }}>
      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1, mb: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: "bold", color: "text.primary", flexGrow: 1 }}>
          Red Tails Admin
        </Typography>
        <Button onClick={handleSignOut}>Sign Out</Button>
      </Box>

      <Tabs value={tab} onChange={(_e, value) => setTab(value)} sx={{ mb: 3, borderBottom: 1, borderColor: "divider" }}>
        <Tab value="events" label={waitingCount > 0 ? `Events (${waitingCount} waiting)` : "Events"} />
        <Tab value="shop" label="Shop" />
      </Tabs>

      {tab === "events" &&
        (events ? (
          <EventsAdmin events={events} />
        ) : (
          <Alert severity="error">Couldn&apos;t reach event storage. {storageHelp}</Alert>
        ))}
      {tab === "shop" &&
        (items ? (
          <ShopAdmin items={items} />
        ) : (
          <Alert severity="error">Couldn&apos;t reach shop storage. {storageHelp}</Alert>
        ))}
    </Box>
  );
};

export default AdminDashboard;
