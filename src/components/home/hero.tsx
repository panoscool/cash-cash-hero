import { ArrowForwardRounded } from "@mui/icons-material";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import Image from "next/image";
import Link from "next/link";
import { MAX_WIDTH, Section } from "./common";

const Picture = styled(Image)(({ theme }) => ({
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.short,
    easing: theme.transitions.easing.easeInOut,
  }),
  "&:hover": {
    transform: "scale(1.05)",
  },
}));

export const HeroSection = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Section id="hero" sx={{ bgcolor: "background.paper" }}>
      <Container maxWidth={MAX_WIDTH} component="section">
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            flexDirection: { xs: "column", md: "row" },
            gap: 4,
          }}
        >
          <Stack spacing={4}>
            <div>
              <Typography
                variant="h3"
                component="h1"
                fontWeight="bold"
                gutterBottom
              >
                Take control of your finances
              </Typography>
              <Typography variant="h5" color="text.secondary">
                Track expenses, manage budgets, and split costs with friends and
                family. All in one simple app.
              </Typography>
            </div>
            <Stack
              direction="row"
              spacing={2}
              justifyContent={{ xs: "center", md: "flex-start" }}
            >
              <Button
                size="large"
                variant="contained"
                endIcon={<ArrowForwardRounded />}
                component={Link}
                href="/sign-up"
              >
                Start for free
              </Button>
              <Button
                size="large"
                variant="outlined"
                onClick={() => scrollTo("how-it-works")}
              >
                See how it works
              </Button>
            </Stack>
          </Stack>

          <Box
            sx={{
              position: "relative",
              height: { xs: "auto", md: 420 },
              width: "100%",
              aspectRatio: "2 / 1",
              overflow: "hidden",
            }}
          >
            <Picture
              alt="hero-image"
              src="/hero.png"
              fill
              style={{ objectFit: "contain" }}
            />
          </Box>
        </Box>
      </Container>
    </Section>
  );
};
