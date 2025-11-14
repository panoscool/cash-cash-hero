"use client";

import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import * as Sentry from "@sentry/nextjs";
import dayjs from "dayjs";
import localeData from "dayjs/plugin/localeData";
import { createContext, useContext, useEffect, useState } from "react";
import { SWRConfig } from "swr";
import type { FullUser } from "@/lib/types/user";
import { localGet, localSet } from "@/lib/utils/browser/local-storage";
import "dayjs/locale/en-gb";

dayjs.extend(localeData);
dayjs.locale("en-gb");

type TAppProvider = {
  children: React.ReactNode;
  user: FullUser;
};

type TAppContext = {
  user: FullUser;
  drawerOpen: boolean;
  toggleDrawer: (
    event: React.KeyboardEvent | React.MouseEvent,
    open?: boolean,
  ) => void;
  dialogOpen: boolean;
  setDialogOpen: (open: boolean) => void;
};

const INIT_STATE = {
  user: {} as FullUser,
  drawerOpen: false,
  toggleDrawer: () => {},
  dialogOpen: false,
  setDialogOpen: () => {},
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
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [dialogOpen, setDialogOpen] = useState<boolean>(false);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_BASE_URL!}/api/auth/session`, {
      method: "POST",
    }).catch(Sentry.captureException);

    if (typeof drawerState === "boolean") {
      setDrawerOpen(drawerState);
    }
  }, []);

  const toggleDrawer = (
    event: React.KeyboardEvent | React.MouseEvent,
    open?: boolean,
  ) => {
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

  const values = {
    user,
    drawerOpen,
    toggleDrawer,
    dialogOpen,
    setDialogOpen,
  };

  return (
    <AppContext.Provider value={values}>
      <SWRConfig
        value={{
          revalidateOnFocus: false,
          shouldRetryOnError: false,
        }}
      >
        <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="en-gb">
          {children}
        </LocalizationProvider>
      </SWRConfig>
    </AppContext.Provider>
  );
};
