"use client";

import { Box, Button, Card, Typography } from "@mui/material";
import { alpha, keyframes, styled } from "@mui/material/styles";
import { useRouter } from "next/navigation";
import { startTransition } from "react";

// Pulse glow animation
const pulseGlow = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.6);
  }
  70% {
    box-shadow: 0 0 0 12px rgba(239, 68, 68, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(239, 68, 68, 0);
  }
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
  maxWidth: 600,
  textAlign: "center",
  borderRadius: 16,
  padding: 40,
  borderTop: `6px solid ${theme.palette.error.main}`,

  [theme.breakpoints.down("sm")]: {
    padding: 25,
  },
}));

const Ledger = styled(Box)({
  position: "relative",
  maxWidth: 300,
  margin: "0 auto 60px",
});

const LedgerPage = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
  border: `1px solid ${theme.palette.divider}`,
  boxShadow: "3px 3px 8px rgba(36, 26, 26, 0.1)",
  padding: 20,
  transform: "rotate(-5deg)",
  position: "relative",
  zIndex: 2,

  ...theme.applyStyles("dark", {
    backgroundColor: alpha(theme.palette.common.black, 0.3),
  }),
}));

const LedgerLine = styled(Box)(({ theme }) => ({
  height: 2,
  backgroundColor: theme.palette.divider,
  margin: "15px 0",
}));

const Dollars = styled(Box)({
  fontFamily: "monospace",
  fontSize: "1.2rem",
  display: "flex",
  justifyContent: "space-between",
});

const Calculation = styled(Box)({
  marginTop: 25,
  fontSize: "1.2rem",
  display: "flex",
  justifyContent: "space-between",
});

const ErrorIcon = styled(Box)(({ theme }) => ({
  position: "absolute",
  bottom: -20,
  right: -20,
  backgroundColor: alpha(theme.palette.error.main, 0.9),
  color: "white",
  width: 60,
  height: 60,
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "2rem",
  fontWeight: "bold",
  zIndex: 3,
  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
  animation: `${pulseGlow} 2.5s ease-in-out infinite`,
}));

export type TError = {
  error: Error & { digest?: string };
  reset: () => void;
};

const ErrorBoundary = ({ error, reset }: TError) => {
  const router = useRouter();

  function refreshAndReset() {
    // The use of startTransition is to avoid race conditions between the two state updates
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  console.error("ErrorBoundary", error);

  return (
    <Container>
      <ErrorCard>
        <Ledger>
          <LedgerPage>
            <Dollars>
              <Typography>Income</Typography>
              <Typography>$2,450.00</Typography>
            </Dollars>
            <LedgerLine />
            <Dollars>
              <Typography>Expenses</Typography>
              <Typography>$1,425.00</Typography>
            </Dollars>
            <LedgerLine />
            <Dollars>
              <Typography>Savings</Typography>
              <Typography>$430.00</Typography>
            </Dollars>
            <LedgerLine />
            <Calculation>
              <Typography>Total</Typography>
              <Typography color="error" fontWeight="bold">
                $ERROR
              </Typography>
            </Calculation>
          </LedgerPage>
          <ErrorIcon>!</ErrorIcon>
        </Ledger>

        <Typography variant="h5" mb={2}>
          Something&apos;s Not Adding Up
        </Typography>

        <Typography variant="body1" color="text.secondary" mb={3}>
          We&apos;re experiencing a technical glitch in our system.
        </Typography>

        <Button
          onClick={refreshAndReset}
          variant="contained"
          sx={{
            backgroundColor: "#4f46e5",
            color: "#fff",
            px: 3,
            py: 1.5,
            fontWeight: 600,
            borderRadius: 2,
            "&:hover": {
              backgroundColor: "#4338ca",
              transform: "translateY(-2px)",
            },
            transition: "all 0.2s ease",
          }}
        >
          Try Again
        </Button>
      </ErrorCard>
    </Container>
  );
};

export default ErrorBoundary;
