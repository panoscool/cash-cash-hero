import { Charts } from "@/components/transactions/charts/charts";
import { Transactions } from "@/components/transactions/transactions";
import { getCurrentUser } from "@/lib/auth/current-user";
import { getGroupExtended } from "@/server/services/group";
import { Container } from "@mui/material";

const GroupPage = async ({ params }: { params: Promise<{ group_id: string }> }) => {
  const { group_id } = await params;
  const user = await getCurrentUser({ withRedirect: true });

  if (!user) return null;

  const group = await getGroupExtended(user.id, group_id);

  return (
    <Container maxWidth="xl">
      <Charts group={group} />

      <Transactions group={group} />
    </Container>
  );
};

export default GroupPage;
