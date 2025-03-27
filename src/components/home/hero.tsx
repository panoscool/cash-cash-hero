import { ArrowForwardRounded } from "@mui/icons-material";
import { Button, Container, Stack, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { styled } from "@mui/material/styles";
import Image from "next/image";
import { MAX_WIDTH, SECTION_PADDING_Y } from "./common";

const Section = styled("section")(({ theme }) => ({
  paddingBlock: theme.spacing(SECTION_PADDING_Y),
  backgroundColor: theme.palette.background.default,

  [theme.breakpoints.up("md")]: {
    paddingBlock: theme.spacing(SECTION_PADDING_Y * 2),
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
    <Section>
      <Container maxWidth={MAX_WIDTH}>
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
                <Button size="large" variant="contained" endIcon={<ArrowForwardRounded />}>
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
