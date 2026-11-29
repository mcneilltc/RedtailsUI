"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Container,
  Divider,
  Grid2 as Grid,
  List,
  ListItem,
  ListItemIcon,
  Typography,
} from "@mui/material";
import CircleIcon from "@mui/icons-material/Circle";
import ContactUsForm from "../contactus/ContactUsForm";

// ---- Content -------------------------------------------------------------
// Edit these objects to change the featured event or the experience cards.

const featuredEvent = {
  eyebrow: "Featured Signature Experience",
  title: "2027 Outdoor Wellness Retreat",
  meta: "June 2027 | North Carolina Mountains",
  description:
    "Step away from the everyday. Experience a mountain getaway that brings together outdoor adventure, mental wellness, physical fitness and meaningful connections.",
  image: "/images/camping/scott-goodwill-camping.jpg",
  ctaLabel: "Discover the Retreat",
  ctaHref: "#plan-your-event",
  pillars: [
    { label: "Adventure", image: "/images/kayaks/dapo-olusola.jpg" },
    { label: "Wellness", image: "/images/hiking/hiking.png" },
    { label: "Connection", image: "/images/camping/autumn-mott-rodeheaver-camping.jpg" },
  ],
};

const experiences = [
  {
    title: "Corporate & Organizational Outings",
    description: "Build stronger teams beyond the workplace.",
    image: "/images/kayaks/kayaking.png",
  },
  {
    title: "Private Celebrations",
    description: "Celebrate life's moments in the outdoors.",
    image: "/images/people/ian-schneider-event.jpg",
  },
  {
    title: "Scouting Adventures",
    description:
      "Gear and expert guidance for Scouts working on rank requirements and paddle sports merit badges.",
    image: "/images/kayaks/john-salvino.jpg",
  },
  {
    title: "Custom Group Experiences",
    description: "Family reunions, clubs and community groups — designed around you.",
    image: "/images/hiking/nichiking.jpg",
  },
];

const fees = [
  "Base Package: $250 for a 3-hour session, including up to 6 single kayaks or stand-up paddle boards (mix and match).",
  "Additional Kayaks or Paddle boards: $30 per kayak or paddle board.",
  "Extended Time: $75 per additional hour.",
  "A deposit is required at the time of booking to secure your event. For more details or to customize your experience, please contact us directly.",
];

// ---- Component -----------------------------------------------------------

const SpecialEvents = () => {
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
          Beyond the Ordinary.
        </Typography>
        <Typography sx={{ color: "#d2b48c", fontSize: { xs: "1.35rem", md: "1.75rem" }, mb: 2 }}>
          Special Events &amp; Experiences
        </Typography>
        <Typography sx={{ fontSize: { xs: "1rem", md: "1.2rem" }, opacity: 0.9 }}>
          Meaningful adventures. Intentional connections. Unforgettable experiences.
        </Typography>
      </Box>

      {/* Purpose + featured event */}
      <Box sx={{ bgcolor: "background.default", py: { xs: 5, md: 7 } }}>
        <Container maxWidth="lg">
          <Typography
            sx={{ textAlign: "center", letterSpacing: "0.08em", textTransform: "uppercase", color: "text.secondary", mb: 2 }}
          >
            Adventures with Purpose
          </Typography>
          <Typography
            sx={{ textAlign: "center", fontSize: { xs: "1.1rem", md: "1.35rem" }, color: "text.primary", maxWidth: 900, mx: "auto" }}
          >
            Through unique outdoor experiences, professional collaborations and community partnerships, Red Tails
            Outdoors brings people together to explore, reconnect and grow.
          </Typography>

          <Divider sx={{ my: { xs: 4, md: 5 } }} />

          <Typography
            component="h2"
            sx={{ textAlign: "center", fontWeight: "bold", fontSize: { xs: "1.75rem", md: "2.25rem" }, color: "text.primary", mb: 3 }}
          >
            Upcoming Special Events
          </Typography>

          <Card elevation={3} sx={{ borderRadius: 3, overflow: "hidden", bgcolor: "background.paper" }}>
            <Box sx={{ position: "relative", height: { xs: 240, sm: 340, md: 460 } }}>
              <Image
                src={featuredEvent.image}
                alt={featuredEvent.title}
                fill
                sizes="(max-width: 1200px) 100vw, 1200px"
                style={{ objectFit: "cover" }}
              />
            </Box>
            <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
              <Typography
                sx={{ letterSpacing: "0.08em", textTransform: "uppercase", color: "#8b5e3c", fontSize: "0.95rem", mb: 1 }}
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
                component={Link}
                href={featuredEvent.ctaHref}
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

          <Typography sx={{ textAlign: "center", color: "text.secondary", opacity: 0.85, mt: 3, fontSize: "1.1rem" }}>
            More extraordinary experiences coming soon.
          </Typography>
        </Container>
      </Box>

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
              <Grid key={exp.title} size={{ xs: 12, sm: 6 }}>
                <Card elevation={0} sx={{ bgcolor: "transparent", color: "inherit", height: "100%" }}>
                  <CardActionArea component={Link} href="#plan-your-event" sx={{ borderRadius: 3 }}>
                    <Box sx={{ position: "relative", aspectRatio: "4 / 3", borderRadius: 3, overflow: "hidden" }}>
                      <Image
                        src={exp.image}
                        alt={exp.title}
                        fill
                        sizes="(max-width: 600px) 100vw, 600px"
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
        </Container>
      </Box>

      {/* Pricing + contact */}
      <Box id="plan-your-event" sx={{ bgcolor: "background.default", py: { xs: 5, md: 7 }, scrollMarginTop: "80px" }}>
        <Container maxWidth="md">
          <Typography
            component="h2"
            sx={{ textAlign: "center", fontWeight: "bold", fontSize: { xs: "1.75rem", md: "2.25rem" }, color: "text.primary", mb: 2 }}
          >
            Plan Your Event
          </Typography>
          <Typography sx={{ color: "text.secondary", mb: 3, textAlign: "center" }}>
            We supply kayaks, stand-up paddle boards, life jackets and basic instruction so your group can focus on the
            experience. Our team is dedicated to making every outing safe and memorable.
          </Typography>
          <Typography variant="h5" sx={{ mb: 1, color: "text.primary" }}>
            Fees
          </Typography>
          <List sx={{ mb: 3 }}>
            {fees.map((fee) => (
              <ListItem key={fee} sx={{ alignItems: "flex-start" }}>
                <ListItemIcon sx={{ minWidth: 28, mt: "0.45rem" }}>
                  <CircleIcon sx={{ fontSize: 8, color: "text.secondary" }} />
                </ListItemIcon>
                <Typography sx={{ color: "text.secondary" }}>{fee}</Typography>
              </ListItem>
            ))}
          </List>
          <ContactUsForm />
        </Container>
      </Box>
    </>
  );
};

export default SpecialEvents;
