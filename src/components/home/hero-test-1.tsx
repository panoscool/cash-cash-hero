import { ArrowForward, KeyboardArrowDown } from "@mui/icons-material";
import {
  Avatar,
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";

export const HeroTest1 = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        py: { xs: 10, md: 20 },
        bgcolor: isDark
          ? "background.default"
          : "linear-gradient(to bottom, background.paper, secondary.light)",
      }}
    >
      {/* Background circles */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          zIndex: 0,
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: -160,
            right: -160,
            width: 384,
            height: 384,
            borderRadius: "50%",
            backgroundColor: "primary.main",
            opacity: 0.1,
            animation: "spin 20s linear infinite",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: "60%",
            left: -80,
            width: 256,
            height: 256,
            borderRadius: "50%",
            backgroundColor: "secondary.main",
            opacity: 0.1,
            animation: "spin 30s linear reverse infinite",
          }}
        />
      </Box>

      <Container sx={{ position: "relative", zIndex: 1 }}>
        <Grid container spacing={8} alignItems="center">
          {/* Text Section */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              mb={3}
              display="inline-block"
              px={2}
              py={1}
              bgcolor="primary.light"
              borderRadius={5}
            >
              <Typography color="primary.main" fontWeight={500} fontSize="0.875rem">
                Manage your finances with ease
              </Typography>
            </Box>
            <Typography variant="h3" fontWeight="bold" gutterBottom>
              Take Control of Your{" "}
              <Box
                component="span"
                sx={{
                  background:
                    theme.palette.mode === "dark"
                      ? "linear-gradient(to right, #00c6ff, #0072ff)"
                      : "linear-gradient(to right, #ff512f, #dd2476)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Financial Life
              </Box>
            </Typography>
            <Typography variant="h6" color="text.secondary" paragraph>
              Track expenses, split bills, set budgets, and analyze your spending patterns all in
              one place. The smart way to manage money with friends, family, or roommates.
            </Typography>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button variant="contained" size="large" endIcon={<ArrowForward />}>
                Get Started Free
              </Button>
              <Button variant="outlined" size="large">
                Watch Demo
              </Button>
            </Stack>

            <Stack direction="row" spacing={1} mt={4}>
              <Stack direction="row" spacing={-1} mr={1}>
                {["#42a5f5", "#66bb6a", "#ffca28", "#ef5350"].map((color, i) => (
                  <Avatar
                    key={i}
                    sx={{ width: 32, height: 32, bgcolor: color, border: "2px solid white" }}
                  />
                ))}
              </Stack>
              <Typography variant="body2" color="text.secondary">
                Join{" "}
                <Box component="span" fontWeight="600">
                  10,000+
                </Box>{" "}
                users already using CoinFlow
              </Typography>
            </Stack>
          </Grid>

          {/* Dashboard Section */}
          <Grid size={{ xs: 12, md: 6 }} display="flex" justifyContent="center">
            <Paper
              elevation={8}
              sx={{
                borderRadius: 4,
                overflow: "hidden",
                animation: "float 6s ease-in-out infinite",
              }}
            >
              <Box height={40} bgcolor={isDark ? "grey.900" : "grey.100"} display="flex" px={2}>
                <Stack direction="row" spacing={1}>
                  <Box width={12} height={12} borderRadius="50%" bgcolor="#ef5350" />
                  <Box width={12} height={12} borderRadius="50%" bgcolor="#ffca28" />
                  <Box width={12} height={12} borderRadius="50%" bgcolor="#66bb6a" />
                </Stack>
              </Box>
              <Box p={3}>
                <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                  Monthly Overview
                </Typography>
                <Box height={160} display="flex" justifyContent="center" alignItems="flex-end">
                  <Stack direction="row" spacing={1} height={96} px={2}>
                    {[80, 60, 70, 50, 65, 40].map((h, i) => (
                      <Box
                        key={i}
                        width={16}
                        height={h}
                        borderRadius={1}
                        sx={{
                          bgcolor: i % 2 === 0 ? "success.light" : "error.light",
                        }}
                      />
                    ))}
                  </Stack>
                </Box>

                <Grid container spacing={2} mt={1} alignContent="flex-end">
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Box bgcolor={isDark ? "grey.900" : "grey.50"} p={2} borderRadius={2}>
                      <Typography variant="caption" color="text.secondary">
                        Total Income
                      </Typography>
                      <Typography variant="h6" color="success.main">
                        $3,240.00
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Box bgcolor={isDark ? "grey.900" : "grey.50"} p={2} borderRadius={2}>
                      <Typography variant="caption" color="text.secondary">
                        Total Expenses
                      </Typography>
                      <Typography variant="h6" color="error.main">
                        $2,140.00
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Box bgcolor={isDark ? "grey.900" : "grey.50"} p={2} borderRadius={2}>
                      <Typography variant="caption" color="text.secondary">
                        Budget Status
                      </Typography>
                      <Typography variant="h6" color="warning.main">
                        68% used
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Box bgcolor={isDark ? "grey.900" : "grey.50"} p={2} borderRadius={2}>
                      <Typography variant="caption" color="text.secondary">
                        Savings
                      </Typography>
                      <Typography variant="h6" color="info.main">
                        $1,100.00
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </Paper>
          </Grid>
        </Grid>

        <Box mt={10} display="flex" justifyContent="center">
          <Button
            variant="text"
            href="#features"
            endIcon={<KeyboardArrowDown />}
            sx={{ color: "text.secondary" }}
          >
            Explore Features
          </Button>
        </Box>
      </Container>
    </Box>
  );
};
