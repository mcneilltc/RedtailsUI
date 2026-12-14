"use client";

import {
  Container,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
} from "@mui/material";
import Grid from '@mui/material/Grid2'; 
import { useTheme } from "@mui/material/styles";
import Image from "next/image"; // Optimize images
import "./styles.css";
import Link from "next/link";
import EventList from "./components/events/EventList";
import SocialFeeds from "./components/social/SocialFeeds";

export default function Home() {
  const theme = useTheme();

  return (
    <Box
      className="background"
      sx={{
        backgroundColor: theme.palette.background.default,
        color: theme.palette.text.primary,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "2rem 0",
      }}
    >
      <main>
        {/* Title Section */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography
            variant="h1"
            component="h1"
            sx={{
              color: theme.palette.text.primary,
              fontWeight: "bold",
              textShadow: '2px 2px 4px rgba(7, 7, 7, 0.7)',
              padding: '0.5rem 1rem'
            }}
          >
            Welcome to Red Tails Outdoors
          </Typography>
        </Box>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography
            variant="h4"
            sx={{
              color: theme.palette.text.secondary,
              mt: 1,
              textShadow: '2px 2px 4px rgba(7, 7, 7, 0.7)',
              padding: '0.5rem 1rem'
            }}
          >
            Explore nature with us—kayaking, hiking, camping, and more!
          </Typography>
        </Box>

        {/* Cards Section */}
        <Container maxWidth="lg" style={{ paddingTop: '150px' }}>
          <Grid container spacing={4} justifyContent="center">
            {/* Kayaking Card */}
            <Grid size={{ xs: 12, sm:6, md: 3 }}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "16px", // Rounded corners
                }}
              >
                {/* Image fills the card's full width at a 3:2 shape on every screen size */}
                <CardMedia sx={{ position: "relative", aspectRatio: "3 / 2", width: "100%" }}>
                  <Image
                    src="/images/kayaks/dapo-olusola.jpg"
                    alt="Kayaking"
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 300px"
                    style={{ objectFit: "cover" }}
                  />
                </CardMedia>
                <CardContent>
                  <Typography variant="h5" gutterBottom>
                    Kayaking
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Experience the thrill of kayaking in beautiful waters.
                  </Typography>
                  <Button size="small" variant="outlined" color="primary" aria-label="Learn more about kayaking" href="kayaking">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </Grid>

            {/* Hiking Card */}
            <Grid size={{ xs: 12, sm:6, md: 3 }}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "16px", // Rounded corners
                }}
              >
                {/* Image fills the card's full width at a 3:2 shape on every screen size */}
                <CardMedia sx={{ position: "relative", aspectRatio: "3 / 2", width: "100%" }}>
                  <Image
                    src="/images/hiking/nichiking.jpg"
                    alt="Hiking"
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 300px"
                    style={{ objectFit: "cover" }}
                  />
                </CardMedia>
                <CardContent>
                  <Typography variant="h5" gutterBottom>
                    Hiking
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Discover breathtaking trails and scenic views.
                  </Typography>
                  <Button size="small" variant="outlined" color="primary" aria-label="Learn more about hiking" href="/hiking-events">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </Grid>

            {/* Camping Card */}
            <Grid size={{ xs: 12, sm:6, md: 3 }}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "16px", // Rounded corners
                }}
              >
                {/* Image fills the card's full width at a 3:2 shape on every screen size */}
                <CardMedia sx={{ position: "relative", aspectRatio: "3 / 2", width: "100%" }}>
                  <Image
                    src="/images/camping/camp1.png"
                    alt="Camping"
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 300px"
                    style={{ objectFit: "cover" }}
                  />
                </CardMedia>
                <CardContent>
                  <Typography variant="h5" gutterBottom>
                    Camping
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Enjoy the great outdoors with our camping experiences.
                  </Typography>
                  <Button size="small" variant="outlined" color="primary" aria-label="Learn more about camping" href="/camping-events">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </Grid>

            {/* Special Events Card */}
            <Grid size={{ xs: 12, sm:6, md: 3 }}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "16px", // Rounded corners
                }}
              >
                {/* Image fills the card's full width at a 3:2 shape on every screen size */}
                <CardMedia sx={{ position: "relative", aspectRatio: "3 / 2", width: "100%" }}>
                  <Image
                    src="/images/people/ian-schneider-event.jpg"
                    alt="Events"
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 300px"
                    style={{ objectFit: "cover" }}
                  />
                </CardMedia>
                <CardContent>
                  <Typography variant="h5" gutterBottom>
                    Special Events
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Join us for exciting events and activities.
                  </Typography>
                  <Button size="small" variant="outlined" color="primary" aria-label="Learn more about our upcoming special events" href="/special-events">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>

        {/* Upcoming Events Section */}
        <Container maxWidth="lg" sx={{ mt: 8 }}>
          <Box
            component="section"
            aria-labelledby="upcoming-events-heading"
            sx={{
              backgroundColor: "background.paper",
              borderRadius: "16px",
              p: { xs: 2, md: 4 },
            }}
          >
            <Typography
              id="upcoming-events-heading"
              variant="h4"
              component="h2"
              sx={{ textAlign: "center", fontWeight: "bold", color: "text.primary" }}
            >
              Upcoming Events
            </Typography>

            {/* Featured special event — sends visitors to the Special Events page */}
            <Box
              component={Link}
              href="/special-events"
              aria-label="2027 Mountain Wellness Retreat — view on the Special Events page"
              sx={{
                display: "block",
                position: "relative",
                aspectRatio: "1670 / 941",
                maxWidth: 900,
                mx: "auto",
                mt: 4,
                borderRadius: "12px",
                overflow: "hidden",
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": { transform: "translateY(-2px)", boxShadow: 6 },
              }}
            >
              <Image
                src="/images/logos/2027MountainWellnessRetreat.png"
                alt="2027 Mountain Wellness Retreat flyer: June 11–14, 2027, North Carolina Mountains."
                fill
                sizes="(max-width: 900px) 100vw, 900px"
                style={{ objectFit: "cover" }}
              />
            </Box>
            <Box sx={{ textAlign: "center", mt: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: "bold", color: "text.primary" }}>
                2027 Mountain Wellness Retreat
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
                June 11 – 14, 2027 | North Carolina Mountains
              </Typography>
              <Button component={Link} href="/special-events" variant="contained" color="primary">
                View Special Events
              </Button>
            </Box>

            {/* Regular events from data/events.ts still show here when there are any */}
            <EventList limit={3} compact hideWhenEmpty />
          </Box>
        </Container>

        {/* Social Media Section */}
        <Container maxWidth="lg" sx={{ mt: 8 }}>
          <SocialFeeds />
        </Container>
      </main>
    </Box>
  );
}