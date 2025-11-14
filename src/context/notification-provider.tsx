"use client";

import { CloseRounded } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import { closeSnackbar, SnackbarProvider } from "notistack";

export const NotificationProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <SnackbarProvider
      maxSnack={2}
      preventDuplicate
      autoHideDuration={2500}
      disableWindowBlurListener
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      action={(snackbarId) => (
        <IconButton color="inherit" onClick={() => closeSnackbar(snackbarId)}>
          <CloseRounded />
        </IconButton>
      )}
    >
      {children}
    </SnackbarProvider>
  );
};
