"use client";

import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { Box, Button, Grid, Typography, useTheme } from "@mui/material";
import { alpha, keyframes, styled } from "@mui/material/styles";

// === Animations ===
const spinSlow = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
`;

// const bounce = keyframes`
//   0%, 100% { transform: translateY(0); }
//   50% { transform: translateY(-6px); }
// `;

// === Styled Components ===
const Section = styled(Box)(({ theme }) => ({
  position: "relative",
  overflow: "hidden",
  padding: theme.spacing(10, 0),
  background: `linear-gradient(to bottom, ${theme.palette.background.default}, ${alpha(theme.palette.primary.light, 0.05)})`,
}));

const BackgroundCircle = styled(Box)(({}) => ({
  position: "absolute",
  borderRadius: "50%",
  animation: `${spinSlow} 40s linear infinite`,
  zIndex: 0,
}));

const FloatCard = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.spacing(2),
  border: `1px solid ${theme.palette.divider}`,
  boxShadow: theme.shadows[4],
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
  backgroundColor: theme.palette.grey[50],
  borderRadius: theme.spacing(1),
  display: "flex",
  alignItems: "flex-end",
  justifyContent: "center",
  padding: theme.spacing(1),
  gap: theme.spacing(1),
}));

const Bar = styled(Box)<{ height: string; color: string }>(({ height, color }) => ({
  width: 32,
  height,
  backgroundColor: color,
  borderRadius: "4px 4px 0 0",
}));

export const HeroTest3 = () => {
  const theme = useTheme();

  return (
    <Section>
      {/* Background Circles */}
      <BackgroundCircle
        sx={{
          top: "-160px",
          right: "-160px",
          width: 384,
          height: 384,
          backgroundColor: alpha(theme.palette.primary.main, 0.1),
        }}
      />
      <BackgroundCircle
        sx={{
          top: "60%",
          left: "-80px",
          width: 256,
          height: 256,
          backgroundColor: alpha(theme.palette.secondary.main, 0.1),
        }}
      />

      <Box maxWidth="lg" mx="auto" px={{ xs: 2, md: 4 }} position="relative" zIndex={1}>
        <Grid container columns={12} spacing={6} alignItems="center">
          {/* Left */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <Box
              mb={2}
              display="inline-block"
              px={2}
              py={1}
              bgcolor={alpha(theme.palette.primary.main, 0.1)}
              borderRadius="16px"
            >
              <Typography variant="caption" color="primary" fontWeight={500}>
                Manage your finances with ease
              </Typography>
            </Box>

            <Typography variant="h2" fontWeight="bold" mb={2}>
              Take Control of Your{" "}
              <Box
                component="span"
                sx={{
                  background: "linear-gradient(to right, #3b82f6, #06b6d4)",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                Financial Life
              </Box>
            </Typography>

            <Typography variant="body1" color="text.secondary" mb={4}>
              Track expenses, split bills, set budgets, and analyze your spending patterns all in
              one place. The smart way to manage money with friends, family, or roommates.
            </Typography>

            <Box display="flex" flexDirection={{ xs: "column", sm: "row" }} gap={2} mb={4}>
              <Button
                variant="contained"
                size="large"
                endIcon={<KeyboardArrowRightIcon />}
                sx={{ px: 4, py: 2, fontSize: "1rem" }}
              >
                Get Started Free
              </Button>
              <Button
                variant="outlined"
                size="large"
                sx={{ px: 4, py: 2, fontSize: "1rem", borderColor: theme.palette.grey[300] }}
              >
                Watch Demo
              </Button>
            </Box>

            <Box
              mt={2}
              display="flex"
              alignItems="center"
              fontSize="0.875rem"
              color={theme.palette.text.secondary}
            >
              <Box display="flex" mr={2}>
                {["#60a5fa", "#4ade80", "#facc15", "#f87171"].map((color, index) => (
                  <Box
                    key={index}
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      backgroundColor: color,
                      border: "2px solid white",
                      ml: index === 0 ? 0 : -1.5,
                    }}
                  />
                ))}
              </Box>
              <span>
                Join <strong>10,000+</strong> users already using CoinFlow
              </span>
            </Box>
          </Grid>

          {/* Right */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <FloatCard>
              <StatBar>
                <Box display="flex" gap={1}>
                  <Box width={12} height={12} borderRadius="50%" bgcolor="#f87171" />
                  <Box width={12} height={12} borderRadius="50%" bgcolor="#facc15" />
                  <Box width={12} height={12} borderRadius="50%" bgcolor="#4ade80" />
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
                    { label: "Total Income", value: "$3,240.00", color: "#4ade80" },
                    { label: "Total Expenses", value: "$2,140.00", color: "#f87171" },
                    { label: "Budget Status", value: "68% used", color: "#fbbf24" },
                    { label: "Savings", value: "$1,100.00", color: "#22d3ee" },
                  ].map((item, idx) => (
                    <Grid key={idx} size={6}>
                      <Box bgcolor={theme.palette.grey[50]} p={2} borderRadius={2}>
                        <Typography variant="caption" color="text.secondary">
                          {item.label}
                        </Typography>
                        <Typography variant="h6" fontWeight="bold" color={item.color}>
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
