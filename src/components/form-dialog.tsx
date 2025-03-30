import { CloseRounded } from "@mui/icons-material";
import { Dialog, DialogContent, DialogTitle, IconButton } from "@mui/material";
import { useRouter, useSearchParams } from "next/navigation";
import type { DialogProps } from "@mui/material";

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

type Props = Partial<DialogProps> & {
  form: "group" | "category" | "transaction";
};

export function FormDialog({ children, form, title, onClose, ...rest }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isDialogOpen = searchParams.get("form") === form;

  const handleClose = () => {
    router.back();
    onClose?.(new MouseEvent("click"), "backdropClick");
  };

  return (
    <Dialog open={isDialogOpen} onClose={handleClose} {...rest}>
      <DialogTitle>{title}</DialogTitle>
      <CloseDialog onClose={handleClose} />
      <DialogContent>{children}</DialogContent>
    </Dialog>
  );
}
