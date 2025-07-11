"use client";

import { useAppContext } from "@/context/app-context";
import { useBreakpoint } from "@/hooks/use-breakpoint";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import Box from "@mui/material/Box";
import MuiDrawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import { useEffect, useState } from "react";
import { Logo } from "../../logo";

export const drawerWidth = 240;

const Drawer = styled(MuiDrawer)(({}) => ({
  flexShrink: 0,
  whiteSpace: "nowrap",
  width: drawerWidth,
  "& .MuiDrawer-paper": {
    width: drawerWidth,
    boxSizing: "border-box",
  },
}));

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  paddingLeft: theme.spacing(2),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
  justifyContent: "space-between",
}));

const DrawerContent = styled(Box)(({}) => ({
  height: "100%",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",

  "& > ul:first-child": {
    flexGrow: 1,
  },
}));

export function SideDrawer({ children }: { children: React.ReactNode }) {
  const { drawerOpen, toggleDrawer } = useAppContext();
  const isDesktop = useBreakpoint({ type: "up", value: "md" });
  const [variant, setVariant] = useState<"temporary" | "persistent">("temporary");

  useEffect(() => {
    if (isDesktop) {
      setVariant("persistent");
    } else {
      setVariant("temporary");
    }
  }, [isDesktop]);

  return (
    <Drawer
      anchor="left"
      variant={variant}
      open={drawerOpen}
      onClose={(e: React.MouseEvent) => toggleDrawer(e)}
    >
      <DrawerHeader>
        <Logo href="/dashboard" />

        <IconButton aria-label="close drawer" onClick={toggleDrawer}>
          <ChevronLeftIcon />
        </IconButton>
      </DrawerHeader>

      <DrawerContent>{children}</DrawerContent>
    </Drawer>
  );
}
