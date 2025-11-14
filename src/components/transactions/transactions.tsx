"use client";

import { Container } from "@mui/material";
import dynamic from "next/dynamic";
import { use } from "react";
import { Charts } from "@/components/transactions/charts/charts";
import { useGroup } from "@/hooks/use-service";
import { GroupHeader } from "./group-header";

const TransactionsList = dynamic(
  () => import("@/components/transactions/transactions-list"),
  {
    ssr: false,
  },
);

const Transactions = ({
  params,
}: {
  params: Promise<{ group_id: string }>;
}) => {
  const { group_id } = use(params);
  const { data: group, isLoading } = useGroup({
    groupId: group_id,
    extended: true,
  });

  return (
    <Container>
      <GroupHeader loading={isLoading} group={group} />
      <Charts group={group} />
      <TransactionsList group={group} />
    </Container>
  );
};

export default Transactions;
