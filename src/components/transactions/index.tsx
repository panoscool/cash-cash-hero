"use client";

import { useQs } from "@/hooks/use-qs";
import { useCategories, useTransactions } from "@/hooks/use-service";
import { TGroup, TMemberExtended } from "@/lib/types/group";
import { Box, Typography } from "@mui/material";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Empty } from "../empty";
import { TransactionsFilters } from "./filters";
import { ListItemCard } from "./list-item-card";
import { ExpensesSplits } from "./expenses-split";
import { getSplitMembers } from "@/lib/utils/form";
import { filterBySearch } from "@/lib/utils/filter-by-search";

export const TransactionsList = ({ group }: { group: TGroup }) => {
  const { query } = useQs();
  const params = useParams<{ group_id: string }>();
  const [search, setSearch] = useState("");
  const { data: categories = [] } = useCategories();
  const { data: transactions = [], isLoading } = useTransactions({
    ...query,
    group_id: params.group_id,
  });

  const filteredTransactions = transactions.filter((transaction) =>
    filterBySearch(transaction.transactions, search, [
      { field: "description", type: "string" },
      { field: "details", type: "string" },
      { field: "category", type: "string" },
      { field: "type", type: "string" },
      { field: "amount", type: "number" },
    ])
  );

  const transactionsCount = filteredTransactions.reduce((acc, transaction) => {
    return acc + transaction.transactions.length;
  }, 0);

  const isSplitEnabled = getSplitMembers(group?.members as TMemberExtended[]).length > 1;

  return (
    <Box pt={1} pb={8}>
      {isSplitEnabled && <ExpensesSplits group={group} transactions={filteredTransactions} />}

      <TransactionsFilters
        search={search}
        setSearch={setSearch}
        group={group}
        categories={categories}
      />

      <Typography noWrap component="div" variant="caption" mb={2}>
        records: {transactionsCount}
      </Typography>

      <Empty loading={isLoading} message="No data available" hasData={!!transactionsCount}>
        {filteredTransactions.map((transactions, index) => (
          <ListItemCard key={index} transactionGroup={transactions} />
        ))}
      </Empty>
    </Box>
  );
};
