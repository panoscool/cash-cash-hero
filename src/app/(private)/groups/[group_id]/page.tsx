"use client";

import { Charts } from "@/components/transactions/charts/charts";
import { Transactions } from "@/components/transactions/transactions";
import { useGroup } from "@/hooks/use-service";
import { Container } from "@mui/material";
import { use } from "react";

const GroupPage = ({ params }: { params: Promise<{ group_id: string }> }) => {
  const { group_id } = use(params);
  const { data: group } = useGroup({ groupId: group_id, extended: true });

  return (
    <Container maxWidth="xl">
      <Charts group={group} />

      <Transactions group={group} />
    </Container>
  );
};

export default GroupPage;
