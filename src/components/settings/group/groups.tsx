import { Empty } from "@/components/empty";
import { FormDialog } from "@/components/form-dialog";
import Loading from "@/components/loading";
import { useGroup, useGroups } from "@/hooks/use-service";
import { Card } from "@mui/material";
import { useState } from "react";
import { GroupForm } from "./form";
import { GroupsHeader } from "./groups-header";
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
      <GroupsHeader setDialogOpen={setDialogOpen} />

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
