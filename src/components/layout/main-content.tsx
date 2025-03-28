"use client";

import { useAppContext } from "@/context/app-context";
import useIsDesktop from "@/hooks/use-is-desktop";
import { useNotification } from "@/hooks/use-notification";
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
  useNotification();
  const isDesktop = useIsDesktop();
  const { drawerOpen } = useAppContext();

  return <Main open={isDesktop && drawerOpen}>{children}</Main>;
}
