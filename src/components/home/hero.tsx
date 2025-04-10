import { ArrowForwardRounded } from "@mui/icons-material";
import { Button, Container, Grid, Stack, Typography } from "@mui/material";
import Image from "next/image";
import { MAX_WIDTH, Section } from "./common";
import Link from "next/link";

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
        <Grid container spacing={4} alignItems="center">
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack spacing={4}>
              <div>
                <Typography variant="h3" component="h1" fontWeight="bold" gutterBottom>
                  Take control of your finances
                </Typography>
                <Typography variant="h5" color="text.secondary">
                  Track expenses, manage budgets, and split costs with friends and family. All in
                  one simple app.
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
                <Button size="large" variant="outlined" onClick={() => scrollTo("how-it-works")}>
                  See how it works
                </Button>
              </Stack>
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Image alt="window" src={"/window.svg"} width={200} height={100} />
          </Grid>
        </Grid>
      </Container>
    </Section>
  );
};
