import { CloseRounded, SaveRounded } from "@mui/icons-material";
import { Button, IconButton, Stack, Tooltip } from "@mui/material";
import { useIsMobile } from "@/hooks/use-breakpoint";

type Props = {
  isPending: boolean;
  onClose: () => void;
};

export const FormActions = ({ isPending, onClose }: Props) => {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <Stack direction="row" spacing={1}>
        <Button fullWidth type="button" variant="outlined" onClick={onClose}>
          Cancel
        </Button>
        <Button
          fullWidth
          type="submit"
          variant="contained"
          disabled={isPending}
        >
          Save
        </Button>
      </Stack>
    );
  }

  return (
    <Stack direction="row" spacing={1}>
      <IconButton
        type="button"
        onClick={onClose}
        aria-label="Cancel"
        edge="start"
      >
        <Tooltip title="Cancel">
          <CloseRounded />
        </Tooltip>
      </IconButton>
      <IconButton
        type="submit"
        aria-label="Save"
        edge="start"
        disabled={isPending}
      >
        <Tooltip title="Save">
          <SaveRounded />
        </Tooltip>
      </IconButton>
    </Stack>
  );
};
