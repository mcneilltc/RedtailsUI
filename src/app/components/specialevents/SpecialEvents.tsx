"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid2 as Grid,
  IconButton,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import EventList from "../events/EventList";
import PastEvents from "../events/PastEvents";

// ---- Content -------------------------------------------------------------
// Edit these objects to change the featured event or the experience cards.

const featuredEvent = {
  eyebrow: "Featured Signature Experience",
  title: "2027 Mountain Wellness Retreat",
  meta: "June 11 – 14, 2027 | North Carolina Mountains",
  description:
    "Step away from the everyday. Experience a mountain getaway that brings together outdoor adventure, mental wellness, physical fitness and meaningful connections.",
  image: "/images/logos/2027MountainWellnessRetreat.png",
  imageAlt:
    "2027 Mountain Wellness Retreat flyer: Adventure, Wellness, Connection. June 11–14, 2027, North Carolina Mountains.",
  ctaLabel: "Discover the Retreat",
  // Retreat booklet shown in a pop-up when "Discover the Retreat" is clicked
  bookletUrl: "https://online.fliphtml5.com/zummf/wvbn/#p=1",
  // Where the "Book It" button in the pop-up goes — swap in the booking link when ready
  bookLabel: "Book It",
  bookHref: "https://book.peek.com/s/c76e9d6c-44fd-4cda-821d-fc3611e33423/qjZJJ",
  pillars: [
    { label: "Adventure", image: "/images/logos/Bridge_Aerial.jpeg" },
    { label: "Wellness", image: "/images/logos/wellness.jpeg" },
    { label: "Connection", image: "/images/logos/connection.png" },
  ],
};

const experiences = [
  {
    title: "Corporate & Organizational Outings",
    description: "Build stronger teams beyond the workplace.",
    image: "/images/logos/corpevent.jpeg",
  },
  {
    title: "Private Celebrations",
    description: "Celebrate life's moments in the outdoors.",
    image: "/images/logos/Specialevents.png",
  },
  {
    title: "Custom Group Experiences",
    description: "Personalized adventures for your community or group.",
    image: "/images/logos/KayakMM.png",
  },
];

// ---- Component -----------------------------------------------------------

const SpecialEvents = () => {
  const [bookletOpen, setBookletOpen] = useState(false);

  return (
    <>
      {/* Hero */}
      <Box sx={{ position: "relative", height: { xs: 320, md: 520 } }}>
        <Image
          src="/images/hiking/kristjan-kotar.jpg"
          alt="Sun setting over a mountain ridge"
          fill
          priority
          style={{ objectFit: "cover" }}
        />
        <Box sx={{ position: "absolute", top: "1rem", left: "1rem", zIndex: 2 }}>
          <Link href="/" passHref>
            <Button variant="contained" aria-label="Back to Home">
              ← Back to Home
            </Button>
          </Link>
        </Box>
      </Box>

      {/* Tagline band */}
      <Box sx={{ bgcolor: "#1f2b25", color: "#fdfaf6", py: { xs: 5, md: 6 }, px: 2, textAlign: "center" }}>
        <Typography
          component="h1"
          sx={{ fontWeight: "bold", fontSize: { xs: "2rem", md: "2.75rem" }, mb: 1.5 }}
        >
          Beyond the Ordinary
        </Typography>
        <Typography sx={{ color: "#d2b48c", fontSize: { xs: "1.35rem", md: "1.75rem" }, mb: 2 }}>
          Special Events &amp; Experiences
        </Typography>
        <Typography sx={{ fontSize: { xs: "1rem", md: "1.2rem" }, opacity: 0.9 }}>
          Meaningful adventures. Intentional connections. Unforgettable experiences.
        </Typography>
      </Box>

      {/* Purpose + featured event */}
      <Box sx={{ bgcolor: "background.default", py: { xs: 7, md: 9 } }}>
        <Container maxWidth="lg">

          <Typography
            component="h2"
            sx={{ textAlign: "center", fontWeight: "bold", fontSize: { xs: "1.75rem", md: "2.25rem" }, color: "text.primary", mb: 3 }}
          >
            Upcoming Special Events
          </Typography>

          <Card elevation={3} sx={{ borderRadius: 3, overflow: "hidden", bgcolor: "background.paper" }}>
            {/* The flyer has text on it, so it is shown whole at its own 16:9 shape. */}
            <Box sx={{ position: "relative", aspectRatio: "1670 / 941" }}>
              <Image
                src={featuredEvent.image}
                alt={featuredEvent.imageAlt}
                fill
                sizes="(max-width: 1200px) 100vw, 1200px"
                style={{ objectFit: "cover" }}
              />
            </Box>
            <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
              <Typography
                sx={{
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: (t) => (t.palette.mode === "dark" ? "#c9b68c" : "#8b5e3c"),
                  fontSize: "0.95rem",
                  mb: 1,
                }}
              >
                {featuredEvent.eyebrow}
              </Typography>
              <Typography
                component="h3"
                sx={{ fontWeight: "bold", fontSize: { xs: "1.75rem", md: "2.5rem" }, color: "text.primary", lineHeight: 1.15, mb: 1 }}
              >
                {featuredEvent.title}
              </Typography>
              <Typography sx={{ color: "text.secondary", opacity: 0.85, fontSize: "1.1rem", mb: 1.5 }}>
                {featuredEvent.meta}
              </Typography>
              <Typography sx={{ color: "text.primary", fontSize: { xs: "1rem", md: "1.15rem" }, mb: 3 }}>
                {featuredEvent.description}
              </Typography>

              <Grid container spacing={1.5} sx={{ mb: 3 }}>
                {featuredEvent.pillars.map((pillar) => (
                  <Grid key={pillar.label} size={{ xs: 12, sm: 4 }}>
                    <Box sx={{ position: "relative", aspectRatio: "4 / 3", borderRadius: 3, overflow: "hidden" }}>
                      <Image
                        src={pillar.image}
                        alt={pillar.label}
                        fill
                        sizes="(max-width: 600px) 100vw, 400px"
                        style={{ objectFit: "cover" }}
                      />
                    </Box>
                    <Typography sx={{ textAlign: "center", mt: 1, color: "text.secondary", fontSize: "1.1rem" }}>
                      {pillar.label}
                    </Typography>
                  </Grid>
                ))}
              </Grid>

              <Button
                onClick={() => setBookletOpen(true)}
                fullWidth
                size="large"
                variant="contained"
                sx={{
                  bgcolor: "#1f2b25",
                  color: "#fdfaf6",
                  py: 1.75,
                  fontSize: "1.15rem",
                  textTransform: "none",
                  borderRadius: 2,
                  "&:hover": { bgcolor: "#2e3f36" },
                }}
              >
                {featuredEvent.ctaLabel}
              </Button>
            </CardContent>
          </Card>

          {/* More special events added from the admin page (hidden when there are none) */}
          <EventList category="special" hideWhenEmpty />
          <PastEvents category="special" title="Past Special Events" />
        </Container>
      </Box>

      {/* Retreat booklet pop-up */}
      <Dialog
        open={bookletOpen}
        onClose={() => setBookletOpen(false)}
        fullWidth
        maxWidth="lg"
        aria-labelledby="retreat-booklet-title"
        PaperProps={{ sx: { borderRadius: 3, bgcolor: "background.paper" } }}
      >
        <DialogTitle
          id="retreat-booklet-title"
          sx={{ display: "flex", alignItems: "center", gap: 1, pr: 1, color: "text.primary", fontWeight: "bold" }}
        >
          <Box sx={{ flexGrow: 1 }}>{featuredEvent.title}</Box>
          <IconButton aria-label="Close booklet" onClick={() => setBookletOpen(false)} sx={{ color: "text.primary" }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ p: 0, height: { xs: "65vh", md: "75vh" } }}>
          <Box
            component="iframe"
            src={featuredEvent.bookletUrl}
            title={`${featuredEvent.title} booklet`}
            allowFullScreen
            sx={{ display: "block", width: "100%", height: "100%", border: 0 }}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, gap: 1, flexWrap: "wrap" }}>
          <Button
            href={featuredEvent.bookletUrl}
            target="_blank"
            rel="noopener noreferrer"
            endIcon={<OpenInNewIcon />}
            sx={{ textTransform: "none", color: "text.secondary", mr: "auto" }}
          >
            Open booklet in a new tab
          </Button>
          <Button
            component={Link}
            href={featuredEvent.bookHref}
            variant="contained"
            size="large"
            sx={{
              px: 5,
              fontWeight: "bold",
              textTransform: "none",
              fontSize: "1.1rem",
              borderRadius: 2,
              bgcolor: "#c9b68c",
              color: "#1f2b25",
              "&:hover": { bgcolor: "#d8c8a2" },
            }}
          >
            {featuredEvent.bookLabel}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Experience cards */}
      <Box sx={{ bgcolor: "#141816", color: "#fdfaf6", py: { xs: 5, md: 7 } }}>
        <Container maxWidth="lg">
          <Typography
            component="h2"
            sx={{ textAlign: "center", fontWeight: "bold", fontSize: { xs: "1.75rem", md: "2.25rem" }, mb: 1.5 }}
          >
            Make It Your Adventure
          </Typography>
          <Typography sx={{ textAlign: "center", opacity: 0.85, fontSize: { xs: "1rem", md: "1.2rem" }, mb: 4 }}>
            Customized outdoor experiences designed around your group, your goals and your occasion.
          </Typography>

          <Grid container spacing={3}>
            {experiences.map((exp) => (
              <Grid key={exp.title} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card elevation={0} sx={{ bgcolor: "transparent", color: "inherit", height: "100%" }}>
                  <CardActionArea component={Link} href="/contactus-page" sx={{ borderRadius: 3 }}>
                    <Box sx={{ position: "relative", aspectRatio: "4 / 3", borderRadius: 3, overflow: "hidden" }}>
                      <Image
                        src={exp.image}
                        alt={exp.title}
                        fill
                        sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 400px"
                        style={{ objectFit: "cover", transition: "transform 0.3s" }}
                      />
                    </Box>
                    <Box sx={{ pt: 2, pb: 1 }}>
                      <Typography component="h3" sx={{ fontWeight: "bold", fontSize: "1.35rem", mb: 0.5 }}>
                        {exp.title}
                      </Typography>
                      <Typography sx={{ opacity: 0.8, fontSize: "1.05rem" }}>{exp.description}</Typography>
                    </Box>
                  </CardActionArea>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Button
            component={Link}
            href="/contactus-page"
            fullWidth
            size="large"
            variant="contained"
            sx={{
              mt: 3,
              py: 1.75,
              fontSize: "1.15rem",
              fontWeight: "bold",
              textTransform: "none",
              borderRadius: 2,
              bgcolor: "#c9b68c",
              color: "#1f2b25",
              "&:hover": { bgcolor: "#d8c8a2" },
            }}
          >
            Request a Custom Experience
          </Button>
        </Container>
      </Box>
    </>
  );
};

export default SpecialEvents;
