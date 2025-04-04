import { Transactions } from "@/components/transactions/transactions";
import { getGroup } from "@/server/services/group";
import { Container } from "@mui/material";

const GroupPage = async ({ params }: { params: Promise<{ group_id: string }> }) => {
  const { group_id } = await params;
  const group = await getGroup(group_id, "basic");

  return (
    <Container sx={{ pt: 2 }}>
      <Transactions group={group} />
    </Container>
  );
};

export default GroupPage;
