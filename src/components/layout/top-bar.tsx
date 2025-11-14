"use client";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import MenuIcon from "@mui/icons-material/Menu";
import MuiAppBar, {
  type AppBarProps as MuiAppBarProps,
} from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import Toolbar from "@mui/material/Toolbar";
import { sendGAEvent } from "@next/third-parties/google";
import { useAppContext } from "@/context/app-context";
import { Logo } from "../logo";
import { drawerWidth } from "./sidebar/drawer";

interface AppBarProps extends MuiAppBarProps {
  open?: boolean;
}

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})<AppBarProps>(({ theme, open }) => ({
  backdropFilter: "blur(10px)",
  boxShadow: "0 1px 2px rgba(0, 0, 0, 0.1)",
  backgroundColor: "rgba(255, 255, 255, 0.5)",
  ...theme.applyStyles("dark", {
    boxShadow: "0 1px 2px rgba(255, 255, 255, 0.2)",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  }),
  transition: theme.transitions.create(["margin", "width"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    width: `calc(100% - ${drawerWidth}px)`,
    marginLeft: `${drawerWidth}px`,
    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

export function TopBar() {
  const { drawerOpen, toggleDrawer, setDialogOpen } = useAppContext();

  return (
    <AppBar position="fixed" open={drawerOpen} elevation={0}>
      <Toolbar>
        <IconButton
          edge="start"
          aria-label="open drawer"
          onClick={toggleDrawer}
          sx={{ mr: 2, ...(drawerOpen && { display: "none" }) }}
        >
          <MenuIcon />
        </IconButton>

        {!drawerOpen && <Logo href="/dashboard" />}
        <Box flexGrow={1} />

        <Button
          data-tour="add-transaction"
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={() => {
            setDialogOpen(true);
            sendGAEvent("event", "create_transaction", "top-bar");
          }}
        >
          Create
        </Button>
      </Toolbar>
    </AppBar>
  );
}
