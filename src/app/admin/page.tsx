import type { Metadata } from "next";
import { Container } from "@mui/material";
import AdminDashboard from "../components/admin/AdminDashboard";
import AdminLogin from "../components/admin/AdminLogin";
import { isAdmin } from "../lib/adminAuth";
import type { RedtailsEvent } from "../data/events";
import { getAllEvents } from "../lib/events";
import { ShopItem, getShopItems } from "../lib/shop";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

const AdminPage = async () => (
  <Container maxWidth="lg" sx={{ py: 4 }}>
    <AdminContent />
  </Container>
);

const AdminContent = async () => {
  if (!(await isAdmin())) return <AdminLogin />;

  // Load each separately so a problem with one doesn't hide the other.
  const [items, events] = await Promise.all([
    getShopItems().catch((error): ShopItem[] | null => {
      console.error("Could not load shop items", error);
      return null;
    }),
    getAllEvents().catch((error): RedtailsEvent[] | null => {
      console.error("Could not load events", error);
      return null;
    }),
  ]);
  return <AdminDashboard items={items} events={events} />;
};

export default AdminPage;
