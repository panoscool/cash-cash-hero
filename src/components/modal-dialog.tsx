"use client";

import { CloseRounded } from "@mui/icons-material";
import { Dialog, DialogContent, DialogProps, DialogTitle, IconButton } from "@mui/material";

type TFunc = ((event: object, reason: "backdropClick" | "escapeKeyDown") => void) | undefined;

export const ModalClose = ({ onClose }: { onClose: TFunc }) => {
  return (
    <IconButton
      aria-label="close"
      onClick={() => onClose?.(new MouseEvent("click"), "backdropClick")}
      sx={(theme) => ({
        position: "absolute",
        right: 8,
        top: 8,
        color: theme.palette.grey[500],
      })}
    >
      <CloseRounded />
    </IconButton>
  );
};

export const ModalDialog = ({ children, open, title, onClose, ...rest }: DialogProps) => {
  return (
    <Dialog open={open} onClose={onClose} {...rest}>
      <DialogTitle sx={{ pb: 0 }}>{title}</DialogTitle>
      <ModalClose onClose={onClose} />
      <DialogContent>{children}</DialogContent>
    </Dialog>
  );
};
