import { Card } from "@mui/material";
import { useState } from "react";
import { Empty } from "@/components/empty";
import { FormDialog } from "@/components/form-dialog";
import Loading from "@/components/loading";
import { useGroup, useGroups } from "@/hooks/use-service";
import { BudgetList } from "./budget/budget-list";
import { GroupForm } from "./form";
import type { TEntity } from "./group-actions";
import { GroupsHeader } from "./groups-header";
import GroupsTable from "./groups-table";
import { MembersForm } from "./members/members-form";
import { Settlements } from "./settlements/settlements";

export function Groups() {
  const [dialogOpen, setDialogOpen] = useState<{
    id: string | null;
    entity: TEntity | null;
  }>({
    id: null,
    entity: null,
  });

  const { data: groups, isLoading } = useGroups();
  const { data: group, isLoading: loadingGroup } = useGroup({
    groupId: dialogOpen.id,
    extended: true,
  });

  const handleClose = () => {
    setDialogOpen({ id: null, entity: null });
  };

  const isOpen = (entity: TEntity) => dialogOpen.entity === entity;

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
        {loadingGroup ? (
          <Loading />
        ) : (
          <GroupForm group={group} onClose={handleClose} />
        )}
      </FormDialog>

      <FormDialog
        title="Members"
        open={isOpen("members")}
        onClose={handleClose}
      >
        {loadingGroup ? (
          <Loading />
        ) : (
          <MembersForm group={group} onClose={handleClose} />
        )}
      </FormDialog>

      <FormDialog
        title="Settlements"
        open={isOpen("settlements")}
        onClose={handleClose}
      >
        {loadingGroup ? <Loading /> : <Settlements group={group} />}
      </FormDialog>

      <FormDialog
        fullWidth
        maxWidth="sm"
        title="Budgets"
        open={isOpen("budgets")}
        onClose={handleClose}
      >
        {loadingGroup ? <Loading /> : <BudgetList group={group} />}
      </FormDialog>
    </Card>
  );
}
