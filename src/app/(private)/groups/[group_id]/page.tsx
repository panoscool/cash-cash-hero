"use client";

import { Charts } from "@/components/transactions/charts/charts";
import { useGroup } from "@/hooks/use-service";
import { Container } from "@mui/material";
import dynamic from "next/dynamic";
import { use } from "react";

const Transactions = dynamic(() => import("@/components/transactions/transactions"), {
  ssr: false,
});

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
