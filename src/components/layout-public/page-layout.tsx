import { Logo } from "@/components/logo";
import ThemeModeSwitcher from "@/components/theme-mode/theme-mode-switcher";
import { Box, Container, Divider, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import Image from "next/image";
import Link from "next/link";
import { MAX_WIDTH } from "../home/common";

export const PageWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  marginTop: "64px",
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

const Footer = styled("footer")(({ theme }) => ({
  paddingTop: theme.spacing(6),
  paddingBottom: theme.spacing(4),
}));

const FooterCols = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: theme.spacing(6),
  margin: "0 auto",
  width: "100%",
  maxWidth: theme.breakpoints.values.lg,
  paddingBottom: theme.spacing(3),
  paddingInline: theme.spacing(3),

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

const links = [
  { href: "/", label: "Home" },
  { href: "/privacy", label: "Privacy" },
];

export const PageFooter = () => {
  return (
    <Box sx={{ bgcolor: "background.paper" }}>
      <Footer>
        <FooterCols>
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
        </FooterCols>

        <Divider />

        <Container maxWidth={MAX_WIDTH} sx={{ display: "flex", gap: 2, paddingBlock: 2 }}>
          {links.map(({ href, label }, index) => (
            <Typography
              key={index}
              color="text.secondary"
              variant="caption"
              component={Link}
              href={href}
              sx={{ textDecoration: "none" }}
            >
              {label}
            </Typography>
          ))}
        </Container>
      </Footer>
    </Box>
  );
};
