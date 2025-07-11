import { useAppContext } from "@/context/app-context";
import { useBreakpoint } from "@/hooks/use-breakpoint";
import { CloseRounded } from "@mui/icons-material";
import type { DialogProps } from "@mui/material";
import { Dialog, DialogContent, DialogTitle, IconButton } from "@mui/material";

type TFunc = ((event: object, reason: "backdropClick" | "escapeKeyDown") => void) | undefined;

export const CloseDialog = ({ onClose }: { onClose: TFunc }) => {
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

export function FormDialog({ children, title, open, onClose, ...rest }: DialogProps) {
  const { setDialogOpen } = useAppContext();
  const isMobile = useBreakpoint({ type: "down", value: "sm" });

  const handleClose = () => {
    setDialogOpen(false);
    onClose?.(new MouseEvent("click"), "backdropClick");
  };

  return (
    <Dialog fullScreen={isMobile} open={open} onClose={handleClose} {...rest}>
      <DialogTitle>{title}</DialogTitle>
      <CloseDialog onClose={handleClose} />
      <DialogContent>{children}</DialogContent>
    </Dialog>
  );
}
