"use client";

import { FullUser } from "@/lib/auth/current-user";
import { TNotification, TSnackbar } from "@/lib/types/common";
import { localGet, localSet } from "@/lib/utils/browser/local-storage";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import IconButton from "@mui/material/IconButton";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { SnackbarKey, SnackbarProvider } from "notistack";
import { createContext, useContext, useEffect, useRef, useState } from "react";

type TAppProvider = {
  children: React.ReactNode;
  user: FullUser;
};

type TAppContext = {
  user: FullUser;
  notifications: TNotification[];
  drawerOpen: boolean;
  enqueueNotification: (notification: TSnackbar) => void;
  removeNotification: (key: SnackbarKey) => void;
  toggleDrawer: (event: React.KeyboardEvent | React.MouseEvent, open?: boolean) => void;
};

const INIT_STATE = {
  user: { id: "", name: "", email: "", picture: "" },
  notifications: [],
  drawerOpen: false,
  toggleDrawer: () => {},
  enqueueNotification: () => {},
  removeNotification: () => {},
};

export const AppContext = createContext<TAppContext>(INIT_STATE);

export const useAppContext = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used within an AppContextProvider");
  }

  return context;
};

const drawerState = localGet("drawer-state");

export const AppContextProvider = ({ children, user }: TAppProvider) => {
  const notistackRef = useRef<SnackbarProvider | null>(null);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<TNotification[]>([]);

  useEffect(() => {
    if (typeof drawerState === "boolean") {
      setDrawerOpen(drawerState);
    }
  }, []);

  const toggleDrawer = (event: React.KeyboardEvent | React.MouseEvent, open?: boolean) => {
    if (
      event.type === "keydown" &&
      ((event as React.KeyboardEvent).key === "Tab" ||
        (event as React.KeyboardEvent).key === "Shift")
    ) {
      return;
    }

    const isOpen = typeof open === "boolean" ? open : !drawerOpen;

    setDrawerOpen(isOpen);
    localSet("drawer-state", isOpen);
  };

  const dismissNotification = (key: SnackbarKey) => () => {
    if (notistackRef.current) {
      notistackRef.current.closeSnackbar(key);
    }
  };

  const enqueueNotification = (notification: TSnackbar) => {
    setNotifications((prev) => [
      ...prev,
      { ...notification, options: { ...notification.options, key: new Date().getTime() } },
    ]);
  };

  const removeNotification = (key: SnackbarKey) => {
    setNotifications((prev) => prev.filter((notification) => notification.options.key !== key));
  };

  const values = {
    user,
    drawerOpen,
    toggleDrawer,
    notifications,
    enqueueNotification,
    removeNotification,
  };

  return (
    <AppContext.Provider value={values}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <SnackbarProvider
          ref={notistackRef}
          maxSnack={2}
          preventDuplicate
          autoHideDuration={2500}
          disableWindowBlurListener
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          action={(key) => (
            <IconButton color="inherit" onClick={dismissNotification(key)}>
              <CloseRoundedIcon />
            </IconButton>
          )}
        >
          {children}
        </SnackbarProvider>
      </LocalizationProvider>
    </AppContext.Provider>
  );
};
