"use client";

import { useAppContext } from "@/context/app-context";
import { useBreakpoint } from "@/hooks/use-breakpoint";
import { styled } from "@mui/material/styles";
import { drawerWidth } from "./sidebar/drawer";

interface MainProps {
  open: boolean;
}

const Main = styled("main", { shouldForwardProp: (prop) => prop !== "open" })<MainProps>(
  ({ theme, open }) => ({
    height: "100%",
    position: "relative",
    marginLeft: 0,
    marginTop: 64,
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    ...(open && {
      marginLeft: `${drawerWidth}px`,
      transition: theme.transitions.create("margin", {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen,
      }),
    }),
  })
);

export function MainContent({ children }: { children: React.ReactNode }) {
  const { drawerOpen } = useAppContext();
  const isDesktop = useBreakpoint({ type: "up", value: "md" });

  return <Main open={isDesktop && drawerOpen}>{children}</Main>;
}
