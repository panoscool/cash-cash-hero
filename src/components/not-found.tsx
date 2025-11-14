"use client";

import { Calculate, Home, WarningAmber } from "@mui/icons-material";
import { Box, Button, Card, Stack, Typography } from "@mui/material";
import { alpha, keyframes, styled } from "@mui/material/styles";
import Link from "next/link";

// === Keyframe Animations ===
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const bounceIn = keyframes`
  0% { opacity: 0; transform: translateY(20px); }
  50% { opacity: 1; transform: translateY(-5px); }
  100% { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  100% { transform: scale(1.03); }
`;

const rock = keyframes`
  0% { transform: rotate(0deg); }
  25% { transform: rotate(-5deg); }
  50% { transform: rotate(0deg); }
  75% { transform: rotate(5deg); }
  100% { transform: rotate(0deg); }
`;

const float = keyframes`
  0% { transform: translateY(0px); }
  100% { transform: translateY(-8px); }
`;

// === Styled Components ===
const Container = styled(Box)(({ theme }) => ({
  height: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px",
  "&::before": {
    content: '""',
    display: "block",
    position: "fixed",
    zIndex: -1,
    inset: 0,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundImage:
      "radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))",
    ...theme.applyStyles("dark", {
      backgroundImage:
        "radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))",
    }),
  },
}));

const ErrorCard = styled(Card)(({ theme }) => ({
  position: "relative",
  overflow: "hidden",
  maxWidth: 600,
  textAlign: "center",
  borderRadius: 16,
  borderTop: `6px solid ${theme.palette.warning.main}`,

  [theme.breakpoints.down("sm")]: {
    padding: 25,
  },
}));

const BackgroundCircle = styled(Box, {
  shouldForwardProp: (prop) => prop !== "delay",
})<{ delay?: string }>(({ theme, delay }) => ({
  position: "absolute",
  borderRadius: "50%",
  backgroundColor: alpha(theme.palette.secondary.main, 0.1),
  animation: `${pulse} 8s infinite alternate ease-in-out`,
  animationDelay: delay || "0s",

  ...theme.applyStyles("dark", {
    backgroundColor: alpha(theme.palette.secondary.main, 0.1),
  }),
}));

const AnimatedBox = styled(Box)(({ delay = "0s" }: { delay?: string }) => ({
  opacity: 0,
  animation: `${fadeIn} 0.6s ease-out forwards`,
  animationDelay: delay,
  animationFillMode: "forwards",
}));

const RockingIcon = styled(Box)({
  animation: `${rock} 2.5s infinite alternate ease-in-out 1s`,
});

const FloatingIcon = styled(Box)({
  animation: `${float} 4s infinite alternate ease-in-out`,
});

const Coin = styled(Box)(
  ({ delay = "0s", size }: { delay: string; size: number }) => ({
    width: size,
    height: size,
    backgroundColor: "#f9d56e",
    borderRadius: "50%",
    animation: `${bounceIn} 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards`,
    animationDelay: delay,
    opacity: 0,
  }),
);

const NotFound = () => {
  return (
    <Container>
      <ErrorCard>
        <Box flex={1} position="relative" px={{ xs: 3, md: 6 }} py={6}>
          {/* Background Circles */}
          <BackgroundCircle
            sx={{
              top: 32,
              right: -10,
              width: { xs: 300, md: 400 },
              height: { xs: 300, md: 400 },

              transform: "translate(25%, -25%)",
            }}
          />
          <BackgroundCircle
            sx={{
              bottom: -120,
              right: -32,
              width: { xs: 200, md: 300 },
              height: { xs: 200, md: 300 },
              transform: "translate(25%, 25%)",
            }}
            delay="1s"
          />

          <Box position="relative" zIndex={1} maxWidth="768px" mx="auto">
            {/* Animated Icons Section */}
            <Box position="relative" height={256} mb={6}>
              {/* Warning Icon */}
              <AnimatedBox
                delay="0.2s"
                sx={{ position: "absolute", top: 40, right: "25%" }}
              >
                <RockingIcon>
                  <WarningAmber color="warning" fontSize="large" />
                </RockingIcon>
              </AnimatedBox>

              {/* Calculator with $ */}
              <AnimatedBox
                delay="0.4s"
                sx={{ position: "absolute", bottom: 40, right: "33%" }}
              >
                <FloatingIcon>
                  <Calculate sx={{ fontSize: 64 }} />
                </FloatingIcon>
                <Typography
                  sx={{
                    position: "absolute",
                    right: -24,
                    bottom: 0,
                    fontSize: 24,
                    fontWeight: "bold",
                    color: "#6abe45",
                    animation: `${fadeIn} 0.6s ease-out forwards`,
                    animationDelay: "0.8s",
                  }}
                >
                  $
                </Typography>
              </AnimatedBox>

              {/* Coins */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 64,
                  left: { xs: "-10%", md: "25%" },
                }}
              >
                <Stack direction="row" alignItems="flex-end" spacing={-1.5}>
                  <Coin size={40} delay="0.6s" />
                  <Coin size={32} delay="0.7s" sx={{ mt: 1 }} />
                  <Coin size={24} delay="0.8s" sx={{ mt: 2 }} />
                </Stack>
              </Box>
            </Box>

            {/* Text Content */}
            <Box textAlign={{ xs: "center", md: "left" }}>
              <AnimatedBox delay="0.3s">
                <Typography variant="h4" fontWeight="bold" mb={1}>
                  Page Not Found
                </Typography>
              </AnimatedBox>

              <AnimatedBox delay="0.4s">
                <Typography
                  variant="h2"
                  fontWeight="bold"
                  color="warning"
                  mb={3}
                >
                  404
                </Typography>
              </AnimatedBox>

              <AnimatedBox delay="0.6s">
                <Typography variant="body1" color="text.secondary" mb={5}>
                  The page you requested doesn&apos;t exist. Please check the
                  URL or navigate back home.
                </Typography>
              </AnimatedBox>

              <AnimatedBox delay="0.7s">
                <Button
                  component={Link}
                  href="/"
                  startIcon={<Home />}
                  sx={{
                    bgcolor: "#6abe45",
                    color: "#fff",
                    px: 3,
                    py: 1.5,
                    fontWeight: 600,
                    borderRadius: 2,
                    "&:hover": {
                      bgcolor: "#5aa73b",
                      transform: "translateY(-2px)",
                    },
                    transition: "all 0.2s ease",
                  }}
                >
                  Return Home
                </Button>
              </AnimatedBox>
            </Box>
          </Box>
        </Box>
      </ErrorCard>
    </Container>
  );
};

export default NotFound;
