import { Empty } from "@/components/empty";
import { FormDialog } from "@/components/form-dialog";
import Loading from "@/components/loading";
import { useGroup, useGroups } from "@/hooks/use-service";
import { AddRounded } from "@mui/icons-material";
import { Button, Card, Stack, Typography } from "@mui/material";
import { useState } from "react";
import { GroupForm } from "./form";
import GroupsTable from "./groups-table";
import { MembersForm } from "./members/members-form";
import { Settlements } from "./settlements/settlements";

export function Groups() {
  const [dialogOpen, setDialogOpen] = useState<{ id: string | null; form: string | null }>({
    id: null,
    form: null,
  });

  const { data: groups, isLoading } = useGroups();
  const { data: group, isLoading: loadingGroup } = useGroup({
    groupId: dialogOpen.id,
    extended: true,
  });

  const handleClose = () => {
    setDialogOpen({ id: null, form: null });
  };

  const isOpen = (form: string) => dialogOpen.form === form;

  return (
    <Card variant="outlined" sx={{ py: 4, px: 2, mb: 2 }}>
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
          variant="outlined"
          onClick={() => setDialogOpen({ id: null, form: "group" })}
          startIcon={<AddRounded />}
          sx={{ paddingBlock: "7px" }}
        >
          New
        </Button>
      </Stack>

      <Empty
        showIcon
        loading={isLoading}
        emptyState="No groups found"
        hasData={!!groups?.length}
        sx={{ mt: 2 }}
      >
        <GroupsTable groups={groups} setDialogOpen={setDialogOpen} />
      </Empty>

      <FormDialog
        open={isOpen("group")}
        onClose={handleClose}
        title={dialogOpen.id ? "Edit group" : "Create group"}
      >
        {loadingGroup ? <Loading /> : <GroupForm group={group} onClose={handleClose} />}
      </FormDialog>

      <FormDialog open={isOpen("members")} title="Members" onClose={handleClose}>
        {loadingGroup ? <Loading /> : <MembersForm group={group} onClose={handleClose} />}
      </FormDialog>

      <FormDialog open={isOpen("settlements")} title="Settlements" onClose={handleClose}>
        {loadingGroup ? <Loading /> : <Settlements group={group} />}
      </FormDialog>
    </Card>
  );
}
