import { FormDialog } from "@/components/form-dialog";
import { useQs } from "@/hooks/use-qs";
import { useGroup, useGroups } from "@/hooks/use-service";
import { parseFormQuery } from "@/lib/utils/query-params";
import { AddRounded } from "@mui/icons-material";
import { Button, Card, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { GroupForm } from "./form";
import GroupsTable from "./groups-table";
import { MembersForm } from "./members/members-form";
import Loading from "@/components/loading";
import { Settlements } from "./settlements/settlements";
import { Empty } from "@/components/empty";

export function Groups() {
  const { qs, query } = useQs<{ form?: string }>();
  const groupId = parseFormQuery(query).id;

  const { data: groups, isLoading } = useGroups();
  const { data: group, isLoading: loadingGroup } = useGroup({ groupId, extended: true });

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
          component={Link}
          href={qs({ form: "group" })}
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
        <GroupsTable groups={groups} />
      </Empty>

      <FormDialog form="group" title={groupId ? "Edit group" : "Create group"}>
        {loadingGroup ? <Loading /> : <GroupForm group={group} />}
      </FormDialog>

      <FormDialog title="Members" form="members">
        {loadingGroup ? <Loading /> : <MembersForm group={group} />}
      </FormDialog>

      <FormDialog title="Settlements" form="settlements">
        {loadingGroup ? <Loading /> : <Settlements group={group} />}
      </FormDialog>
    </Card>
  );
}
