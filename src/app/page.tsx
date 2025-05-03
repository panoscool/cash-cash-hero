"use client";

import { links } from "@/components/home/common";
import FAQSection from "@/components/home/faq";
import { FeaturesSection } from "@/components/home/features";
import { HeroSection1 } from "@/components/home/hero-1";
import { HowItWorksSection } from "@/components/home/how-it-works";
import { Logo } from "@/components/layout/logo";
import ThemeModeSwitcher from "@/components/theme-mode/theme-mode-switcher";
import { Box, Button, Typography } from "@mui/material";
import MuiAppBar from "@mui/material/AppBar";
import MuiToolbar from "@mui/material/Toolbar";
import { styled } from "@mui/material/styles";
import Image from "next/image";
import Link from "next/link";

const BoxContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  "&::before": {
    content: '""',
    display: "block",
    position: "fixed",
    zIndex: -1,
    inset: 0,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundImage: "radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))",
    ...theme.applyStyles("dark", {
      backgroundImage: "radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))",
    }),
  },
}));

const AppBar = styled(MuiAppBar)(({ theme }) => ({
  backdropFilter: "blur(10px)",
  boxShadow: "0 1px 2px rgba(0, 0, 0, 0.1)",
  backgroundColor: "rgba(255, 255, 255, 0.5)",
  ...theme.applyStyles("dark", {
    boxShadow: "0 1px 2px rgba(255, 255, 255, 0.2)",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  }),
}));

const Toolbar = styled(MuiToolbar)(({ theme }) => ({
  margin: "0 auto",
  width: "100%",
  maxWidth: theme.breakpoints.values.lg,
}));

const Footer = styled("footer")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: theme.spacing(6),
  margin: "0 auto",
  width: "100%",
  maxWidth: theme.breakpoints.values.lg,
  paddingBlock: theme.spacing(6),
  paddingInline: theme.spacing(2),

  // Default: center alignment for all columns on small screens
  "& > *": {
    justifySelf: "center",
    alignSelf: "center",
  },

  // Large screens: custom alignment per column
  [theme.breakpoints.up("md")]: {
    gap: theme.spacing(2),

    "& > :first-child": {
      justifySelf: "start",
    },
    "& > :nth-of-type(2)": {
      justifySelf: "center",
    },
    "& > :last-child": {
      justifySelf: "end",
    },
  },
}));

export default function LandingPage() {
  return (
    <BoxContainer>
      <AppBar position="fixed" elevation={0}>
        <Toolbar sx={{ gap: 2 }}>
          <Logo />
          <Box sx={{ flexGrow: 1 }} />
          <Box sx={{ display: "flex", gap: 2 }}>
            {links.map((link) => (
              <Button key={link.href} variant={link.variant} component={Link} href={link.href}>
                {link.text}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>

      <Typography
        sx={{
          marginTop: "64px",
          textAlign: "center",
          backgroundColor: "black",
          color: "white",
          padding: 1,
        }}
      >
        Coming soon! Cash Cash Hero is currently in development. Stay tuned for updates!
      </Typography>

      {/* <Box sx={{ marginTop: "64px" }} /> */}

      <HeroSection1 />

      <FeaturesSection />

      <HowItWorksSection />

      <FAQSection />

      <Box sx={{ bgcolor: "background.paper" }}>
        <Footer>
          <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                flexDirection: { xs: "column", md: "row" },
              }}
            >
              <Logo />
              <div>
                <Typography variant="h6" fontWeight="bold">
                  Cash Cash Hero
                </Typography>
                <Typography color="text.secondary">Take control of your finances.</Typography>
              </div>
            </Box>
          </Box>
          <div>
            <ThemeModeSwitcher type="icons" />
          </div>
          <a href="https://buymeacoffee.com/panoscool" target="_blank">
            <Image
              src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png"
              alt="Buy Me A Coffee"
              width={217}
              height={60}
            />
          </a>
        </Footer>
      </Box>
    </BoxContainer>
  );
}
