import { CloseRounded } from "@mui/icons-material";
import type { DialogProps } from "@mui/material";
import { Dialog, DialogContent, DialogTitle, IconButton } from "@mui/material";
import { useAppContext } from "@/context/app-context";
import { useIsMobile } from "@/hooks/use-breakpoint";

type TFunc =
  | ((event: object, reason: "backdropClick" | "escapeKeyDown") => void)
  | undefined;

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

export function FormDialog({
  children,
  title,
  open,
  onClose,
  ...rest
}: DialogProps) {
  const isMobile = useIsMobile();
  const { setDialogOpen } = useAppContext();

  const handleClose = () => {
    setDialogOpen(false);
    onClose?.(new MouseEvent("click"), "backdropClick");
  };

  return (
    <Dialog fullScreen={isMobile} open={open} {...rest}>
      <DialogTitle>{title}</DialogTitle>
      <CloseDialog onClose={handleClose} />
      <DialogContent sx={{ pt: 1 }}>{children}</DialogContent>
    </Dialog>
  );
}
