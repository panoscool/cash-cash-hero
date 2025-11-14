"use client";

import { Box, Button } from "@mui/material";
import MuiAppBar from "@mui/material/AppBar";
import { styled } from "@mui/material/styles";
import MuiToolbar from "@mui/material/Toolbar";
import Link from "next/link";
import { links } from "@/components/home/common";
import { Logo } from "@/components/logo";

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

export const AppHeader = () => {
  return (
    <AppBar position="fixed" elevation={0}>
      <Toolbar sx={{ gap: 2 }}>
        <Logo />
        <Box sx={{ flexGrow: 1 }} />
        <Box sx={{ display: "flex", gap: 2 }}>
          {links.map((link) => (
            <Button
              key={link.href}
              variant={link.variant}
              component={Link}
              href={link.href}
            >
              {link.text}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
};
