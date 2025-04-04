import { ArrowDownward, ArrowForward } from "@mui/icons-material";
import {
  Avatar,
  AvatarGroup,
  Box,
  Button,
  Container,
  keyframes,
  Paper,
  Stack,
  Typography,
  useColorScheme,
} from "@mui/material";

// Custom keyframes
const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

export const HeroTest2 = () => {
  const { mode } = useColorScheme();
  const isDark = mode === "dark";

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        background: (theme) =>
          `linear-gradient(to bottom, ${theme.palette.background.default}, ${theme.palette.background.paper})`,
        py: { xs: 6, md: 10 },
      }}
    >
      {/* Background circles */}
      <Box sx={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
        <Box
          sx={{
            position: "absolute",
            top: -160,
            right: -160,
            height: 384,
            width: 384,
            borderRadius: "50%",
            bgcolor: "primary.main",
            opacity: 0.1,
            animation: `${spin} 60s linear infinite`,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: "60%",
            left: -80,
            height: 256,
            width: 256,
            borderRadius: "50%",
            bgcolor: "secondary.main",
            opacity: 0.1,
            animation: `${spin} 60s linear infinite`,
          }}
        />
      </Box>

      <Container sx={{ position: "relative", maxWidth: "lg" }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", lg: "row" },
            alignItems: { lg: "center" },
            gap: 4,
          }}
        >
          {/* Left side - text content */}
          <Box sx={{ flex: { lg: "0 0 50%" }, mb: { xs: 5, lg: 0 } }}>
            <Box
              component="span"
              sx={{
                display: "inline-block",
                px: 1.5,
                py: 0.5,
                mb: 2,
                bgcolor: "primary.main",
                opacity: 0.1,
                borderRadius: "full",
              }}
            >
              <Typography variant="body2" color="primary" fontWeight="medium">
                Manage your finances with ease
              </Typography>
            </Box>

            <Typography
              variant="h1"
              component="h1"
              sx={{
                fontSize: { xs: "2.5rem", md: "3rem", lg: "3.75rem" },
                fontWeight: "bold",
                mb: 3,
                "& .gradient-text": {
                  background: "linear-gradient(90deg, #2563eb, #8b5cf6)",
                  backgroundClip: "text",
                  color: "transparent",
                },
              }}
            >
              Take Control of Your <span className="gradient-text">Financial Life</span>
            </Typography>

            <Typography
              variant="body1"
              sx={{
                fontSize: "1.125rem",
                color: isDark ? "grey.300" : "grey.600",
                mb: 4,
              }}
            >
              Track expenses, split bills, set budgets, and analyze your spending patterns all in
              one place. The smart way to manage money with friends, family, or roommates.
            </Typography>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 4 }}>
              <Button
                variant="contained"
                color="primary"
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: "1.125rem",
                }}
                endIcon={<ArrowForward sx={{ fontSize: 18 }} />}
              >
                Get Started Free
              </Button>

              <Button
                variant="outlined"
                sx={{
                  borderColor: isDark ? "grey.700" : "grey.300",
                  px: 4,
                  py: 1.5,
                  fontSize: "1.125rem",
                }}
              >
                Watch Demo
              </Button>
            </Stack>

            <Stack
              direction="row"
              spacing={1.5}
              alignItems="center"
              sx={{
                mt: 4,
                color: isDark ? "grey.400" : "grey.500",
              }}
            >
              <AvatarGroup
                max={4}
                sx={{
                  "& .MuiAvatar-root": {
                    width: 32,
                    height: 32,
                    border: 2,
                    borderColor: isDark ? "grey.800" : "white",
                  },
                }}
              >
                <Avatar sx={{ bgcolor: "blue.400" }}></Avatar>
                <Avatar sx={{ bgcolor: "green.400" }}></Avatar>
                <Avatar sx={{ bgcolor: "yellow.400" }}></Avatar>
                <Avatar sx={{ bgcolor: "red.400" }}></Avatar>
              </AvatarGroup>
              <Typography variant="body2">
                Join{" "}
                <Box component="span" sx={{ fontWeight: "semibold" }}>
                  10,000+
                </Box>{" "}
                users already using CoinFlow
              </Typography>
            </Stack>
          </Box>

          {/* Right side - Dashboard preview */}
          <Box sx={{ flex: { lg: "0 0 50%" } }}>
            <Paper
              elevation={6}
              sx={{
                overflow: "hidden",
                borderRadius: 3,
                border: 1,
                borderColor: isDark ? "grey.800" : "grey.100",
                animation: `${float} 6s ease-in-out infinite`,
                bgcolor: isDark ? "grey.900" : "white",
              }}
            >
              <Box
                sx={{
                  height: 40,
                  bgcolor: isDark ? "grey.800" : "grey.50",
                  borderBottom: 1,
                  borderColor: isDark ? "grey.700" : "grey.100",
                  display: "flex",
                  alignItems: "center",
                  px: 2,
                }}
              >
                <Stack direction="row" spacing={1}>
                  <Box
                    sx={{ height: 12, width: 12, borderRadius: "50%", bgcolor: "red.400" }}
                  ></Box>
                  <Box
                    sx={{ height: 12, width: 12, borderRadius: "50%", bgcolor: "yellow.400" }}
                  ></Box>
                  <Box
                    sx={{ height: 12, width: 12, borderRadius: "50%", bgcolor: "green.400" }}
                  ></Box>
                </Stack>
              </Box>

              <Box sx={{ p: 2 }}>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="h6" fontWeight="semibold" sx={{ mb: 1 }}>
                    Monthly Overview
                  </Typography>
                  <Box
                    sx={{
                      height: 160,
                      bgcolor: isDark ? "grey.800" : "grey.50",
                      borderRadius: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 2,
                    }}
                  >
                    {/* Placeholder for chart */}
                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="flex-end"
                      sx={{ height: 96, px: 2 }}
                    >
                      <Box
                        sx={{
                          width: 32,
                          height: "100%",
                          bgcolor: "#4CAF50",
                          borderTopLeftRadius: 4,
                          borderTopRightRadius: 4,
                        }}
                      ></Box>
                      <Box
                        sx={{
                          width: 32,
                          height: "75%",
                          bgcolor: "#F44336",
                          borderTopLeftRadius: 4,
                          borderTopRightRadius: 4,
                        }}
                      ></Box>
                      <Box
                        sx={{
                          width: 32,
                          height: "83.3%",
                          bgcolor: "#4CAF50",
                          borderTopLeftRadius: 4,
                          borderTopRightRadius: 4,
                        }}
                      ></Box>
                      <Box
                        sx={{
                          width: 32,
                          height: "66.6%",
                          bgcolor: "#F44336",
                          borderTopLeftRadius: 4,
                          borderTopRightRadius: 4,
                        }}
                      ></Box>
                      <Box
                        sx={{
                          width: 32,
                          height: "80%",
                          bgcolor: "#4CAF50",
                          borderTopLeftRadius: 4,
                          borderTopRightRadius: 4,
                        }}
                      ></Box>
                      <Box
                        sx={{
                          width: 32,
                          height: "50%",
                          bgcolor: "#F44336",
                          borderTopLeftRadius: 4,
                          borderTopRightRadius: 4,
                        }}
                      ></Box>
                    </Stack>
                  </Box>
                </Box>

                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: 1,
                  }}
                >
                  <Box
                    sx={{
                      bgcolor: isDark ? "grey.800" : "grey.50",
                      p: 1.5,
                      borderRadius: 2,
                    }}
                  >
                    <Typography variant="body2" color={isDark ? "grey.400" : "grey.500"}>
                      Total Income
                    </Typography>
                    <Typography variant="h6" fontWeight="bold" color="#4CAF50">
                      $3,240.00
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      bgcolor: isDark ? "grey.800" : "grey.50",
                      p: 1.5,
                      borderRadius: 2,
                    }}
                  >
                    <Typography variant="body2" color={isDark ? "grey.400" : "grey.500"}>
                      Total Expenses
                    </Typography>
                    <Typography variant="h6" fontWeight="bold" color="#F44336">
                      $2,140.00
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      bgcolor: isDark ? "grey.800" : "grey.50",
                      p: 1.5,
                      borderRadius: 2,
                    }}
                  >
                    <Typography variant="body2" color={isDark ? "grey.400" : "grey.500"}>
                      Budget Status
                    </Typography>
                    <Typography variant="h6" fontWeight="bold" color="#FF9800">
                      68% used
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      bgcolor: isDark ? "grey.800" : "grey.50",
                      p: 1.5,
                      borderRadius: 2,
                    }}
                  >
                    <Typography variant="body2" color={isDark ? "grey.400" : "grey.500"}>
                      Savings
                    </Typography>
                    <Typography variant="h6" fontWeight="bold" color="#2196F3">
                      $1,100.00
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Paper>
          </Box>
        </Box>

        <Box
          sx={{
            mt: 10,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Button
            component="a"
            href="#features"
            variant="text"
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transition: "colors 0.2s",
              "&:hover": {
                color: "primary.main",
              },
            }}
            endIcon={
              <Box sx={{ mt: 1, animation: "bounce 1s infinite" }}>
                <ArrowDownward />
              </Box>
            }
          >
            Explore Features
          </Button>
        </Box>
      </Container>
    </Box>
  );
};
