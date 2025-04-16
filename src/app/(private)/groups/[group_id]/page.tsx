import { Charts } from "@/components/transactions/charts/charts";
import { Transactions } from "@/components/transactions/transactions";
import { mapGroupForResponse } from "@/lib/utils/mappers/group";
import { getGroup } from "@/server/services/group";
import { Container } from "@mui/material";

const GroupPage = async ({ params }: { params: Promise<{ group_id: string }> }) => {
  const { group_id } = await params;
  const group = await getGroup(group_id);

  return (
    <Container maxWidth="xl">
      <Charts group={mapGroupForResponse(group)} />

      <Transactions group={mapGroupForResponse(group)} />
    </Container>
  );
};

export default GroupPage;
