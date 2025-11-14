import { AddRounded } from "@mui/icons-material";
import { Button, Stack, Typography } from "@mui/material";
import type { TEntity } from "./group-actions";

type Props = {
  setDialogOpen: (value: { id: string | null; entity: TEntity | null }) => void;
};

export function GroupsHeader({ setDialogOpen }: Props) {
  return (
    <Stack direction="row" justifyContent="space-between" alignItems="center">
      <div>
        <Typography variant="h5" fontWeight="bold">
          Groups
        </Typography>
        <Typography sx={{ mb: 2 }}>
          Manage your groups, members, and settlement splits.
        </Typography>
      </div>

      <Button
        data-tour="add-group"
        variant="outlined"
        onClick={() => setDialogOpen({ id: null, entity: "group" })}
        startIcon={<AddRounded />}
        sx={{ paddingBlock: "7px" }}
      >
        New
      </Button>
    </Stack>
  );
}
