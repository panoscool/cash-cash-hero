import { Box, Container, Divider, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/logo";
import ThemeModeSwitcher from "@/components/theme-mode/theme-mode-switcher";
import { generateListIndex } from "@/lib/utils/list-index";
import { MAX_WIDTH } from "../home/common";

const Footer = styled("footer")(({ theme }) => ({
  paddingTop: theme.spacing(6),
  paddingBottom: theme.spacing(4),
}));

const FooterL1 = styled(Box)(({ theme }) => ({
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

const FooterL2 = styled(Container)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: theme.spacing(2),
  paddingBlock: theme.spacing(2),
}));

const FooterLinks = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
}));

const links = [
  { href: "/", label: "Home" },
  { href: "/privacy", label: "Privacy" },
];

export const PageFooter = () => {
  return (
    <Box sx={{ bgcolor: "background.paper" }}>
      <Footer>
        <FooterL1>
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
                <Typography color="text.secondary">
                  Take control of your finances.
                </Typography>
              </div>
            </Box>
          </Box>
          <div>
            <ThemeModeSwitcher type="icons" />
          </div>
          <a
            href="https://buymeacoffee.com/panoscool"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png"
              alt="Buy Me A Coffee"
              width={217}
              height={60}
            />
          </a>
        </FooterL1>

        <Divider />

        <FooterL2 maxWidth={MAX_WIDTH}>
          <FooterLinks>
            {links.map(({ href, label }) => (
              <Typography
                key={generateListIndex(label)}
                color="text.secondary"
                variant="caption"
                component={Link}
                href={href}
                sx={{ textDecoration: "none" }}
              >
                {label}
              </Typography>
            ))}
          </FooterLinks>

          <Typography variant="caption" color="text.secondary">
            &copy; {new Date().getFullYear()} Cash Cash Hero
          </Typography>
        </FooterL2>
      </Footer>
    </Box>
  );
};
