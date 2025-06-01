import { useQs } from "@/hooks/use-qs";
import { DialogType } from "@/lib/types/common";
import { parseFormQuery } from "@/lib/utils/query-params";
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
  form: DialogType;
};

export function FormDialog({ children, form, title, onClose, ...rest }: Props) {
  const router = useRouter();
  const { qs, query } = useQs<{ form?: string }>();

  const handleClose = () => {
    router.replace(qs({ form: undefined }), { scroll: false });
    onClose?.(new MouseEvent("click"), "backdropClick");
  };

  const { fm } = parseFormQuery(query);

  return (
    <Dialog open={fm === form} onClose={handleClose} {...rest}>
      <DialogTitle>{title}</DialogTitle>
      <CloseDialog onClose={handleClose} />
      <DialogContent>{children}</DialogContent>
    </Dialog>
  );
}
