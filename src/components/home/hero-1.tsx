"use client";

import { ArrowForwardRounded } from "@mui/icons-material";
import { Box, Button, Grid, Paper, Stack, Typography } from "@mui/material";
import { alpha, keyframes, styled } from "@mui/material/styles";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils/format-number";

const spinSlow = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
`;

const Section = styled(Box)(({ theme }) => ({
  position: "relative",
  overflow: "hidden",
  padding: theme.spacing(10, 0),
}));

const BackgroundCircle = styled(Box)(({}) => ({
  position: "absolute",
  borderRadius: "50%",
  animation: `${spinSlow} 40s linear infinite`,
  zIndex: 0,
}));

const FloatCard = styled(Paper)(({ theme }) => ({
  borderRadius: theme.spacing(2),
  animation: `${float} 6s ease-in-out infinite`,
  overflow: "hidden",
}));

const StatBar = styled(Box)(({ theme }) => ({
  height: 40,
  backgroundColor: theme.palette.grey[50],
  borderBottom: `1px solid ${theme.palette.divider}`,
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 2),
}));

const ChartPlaceholder = styled(Box)(({ theme }) => ({
  height: 160,
  borderRadius: theme.spacing(1),
  backgroundColor: theme.palette.grey[100],
  display: "flex",
  alignItems: "flex-end",
  justifyContent: "center",
  paddingInline: theme.spacing(1),
  paddingBlock: theme.spacing(3),
  gap: theme.spacing(1),

  ...theme.applyStyles("dark", {
    backgroundColor: theme.palette.grey[900],
  }),
}));

const Bar = styled(Box)<{ height: string; color: string }>(
  ({ height, color }) => ({
    width: 32,
    height,
    backgroundColor: color,
    borderRadius: "4px 4px 0 0",
  }),
);

export const HeroSection1 = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Section id="hero" sx={{ bgcolor: "background.paper" }}>
      {/* Background Circles */}
      <BackgroundCircle
        sx={{
          top: "-160px",
          right: "-160px",
          width: 384,
          height: 384,
          bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
        }}
      />
      <BackgroundCircle
        sx={{
          top: "70%",
          left: "-70px",
          width: 256,
          height: 256,
          bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.1),
        }}
      />

      <Box
        maxWidth="lg"
        mx="auto"
        px={{ xs: 2, md: 4 }}
        position="relative"
        zIndex={1}
      >
        <Grid container columns={12} spacing={6} alignItems="center">
          {/* Left */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <Box mb={2} display="inline-block" px={2} py={1}>
              <Typography variant="caption" color="primary" fontWeight="bold">
                Manage your finances with ease
              </Typography>
            </Box>

            <Typography variant="h2" fontSize={36} fontWeight="bold" mb={2}>
              Take Control of Your{" "}
              <Box
                component="span"
                sx={{
                  background: "linear-gradient(to right, #3b82f6, #06b6d4)",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                Finances
              </Box>
            </Typography>

            <Typography variant="body1" color="text.secondary" mb={4}>
              Track expenses, split bills, and analyze your spending patterns
              all in one place. The smart way to manage money with friends,
              family, or roommates.
            </Typography>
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
          </Grid>

          {/* Right */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <FloatCard>
              <StatBar sx={{ bgcolor: "background.paper" }}>
                <Box display="flex" gap={1}>
                  <Box
                    width={12}
                    height={12}
                    borderRadius="50%"
                    bgcolor="#f87171"
                  />
                  <Box
                    width={12}
                    height={12}
                    borderRadius="50%"
                    bgcolor="#facc15"
                  />
                  <Box
                    width={12}
                    height={12}
                    borderRadius="50%"
                    bgcolor="#4ade80"
                  />
                </Box>
              </StatBar>

              <Box p={2}>
                <Typography variant="subtitle1" fontWeight="bold" mb={1}>
                  Monthly Overview
                </Typography>

                <ChartPlaceholder>
                  <Bar height="100%" color="#4ade80" />
                  <Bar height="75%" color="#f87171" />
                  <Bar height="85%" color="#4ade80" />
                  <Bar height="66%" color="#f87171" />
                  <Bar height="80%" color="#4ade80" />
                  <Bar height="50%" color="#f87171" />
                </ChartPlaceholder>

                <Grid container columns={12} spacing={1} mt={2}>
                  {[
                    {
                      label: "Total Income",
                      value: formatCurrency(3240),
                      color: "#4ade80",
                    },
                    {
                      label: "Total Expenses",
                      value: formatCurrency(2140),
                      color: "#f87171",
                    },
                    {
                      label: "Balance",
                      value: formatCurrency(1100),
                      color: "#fbbf24",
                    },
                    {
                      label: "Splits",
                      value: formatCurrency(500),
                      color: "#22d3ee",
                    },
                  ].map((item, idx) => (
                    <Grid
                      key={idx}
                      size={6}
                      sx={(theme) => ({
                        bgcolor: theme.palette.grey[100],
                        borderRadius: theme.spacing(1),
                        ...theme.applyStyles("dark", {
                          bgcolor: theme.palette.grey[900],
                        }),
                      })}
                    >
                      <Box p={2} borderRadius={2}>
                        <Typography variant="caption" color="text.secondary">
                          {item.label}
                        </Typography>
                        <Typography
                          variant="h6"
                          fontWeight="bold"
                          color={item.color}
                        >
                          {item.value}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </FloatCard>
          </Grid>
        </Grid>
      </Box>
    </Section>
  );
};
