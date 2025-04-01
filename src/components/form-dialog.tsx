import { useQs } from "@/hooks/use-qs";
import { getFormAndId } from "@/lib/utils/query-params";
import { CloseRounded } from "@mui/icons-material";
import type { DialogProps } from "@mui/material";
import { Dialog, DialogContent, DialogTitle, IconButton } from "@mui/material";
import { useRouter } from "next/navigation";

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
  form: "group" | "category" | "transaction" | "members" | "settlements";
};

export function FormDialog({ children, form, title, onClose, ...rest }: Props) {
  const router = useRouter();
  const { query, qs } = useQs();

  const handleClose = () => {
    router.push(qs({ form: undefined }), { scroll: false });
    onClose?.(new MouseEvent("click"), "backdropClick");
  };

  const { fm } = getFormAndId(query);

  return (
    <Dialog open={fm === form} onClose={handleClose} {...rest}>
      <DialogTitle>{title}</DialogTitle>
      <CloseDialog onClose={handleClose} />
      <DialogContent>{children}</DialogContent>
    </Dialog>
  );
}
