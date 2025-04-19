import { Charts } from "@/components/transactions/charts/charts";
import { Transactions } from "@/components/transactions/transactions";
import { getGroupExtended } from "@/server/services/group";
import { Container } from "@mui/material";

const GroupPage = async ({ params }: { params: Promise<{ group_id: string }> }) => {
  const { group_id } = await params;
  const group = await getGroupExtended(group_id);

  return (
    <Container maxWidth="xl">
      <Charts group={group} />

      <Transactions group={group} />
    </Container>
  );
};

export default GroupPage;
