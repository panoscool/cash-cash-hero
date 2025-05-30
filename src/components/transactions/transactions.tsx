"use client";

import { useQs } from "@/hooks/use-qs";
import { useCategories, useTransactions } from "@/hooks/use-service";
import { TGroup, TGroupExtended } from "@/lib/types/group";
import { filterBySearch } from "@/lib/utils/filter-by-search";
import { Box, Typography } from "@mui/material";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Empty } from "../empty";
import { ExpensesSplits } from "./expenses-split";
import { TransactionsFilters } from "./filters";
import { ListItemCard } from "./list-item-card";
import { isGroupExtended } from "@/lib/utils/group";

type TQuery = {
  period?: string;
  member?: string[];
  category?: string | string[];
  type: string | string[];
};

export const Transactions = ({ group }: { group: TGroup | TGroupExtended | null }) => {
  const { query } = useQs<TQuery>();
  const params = useParams<{ group_id: string }>();
  const [search, setSearch] = useState("");
  const { data: categories = [] } = useCategories();
  const { data: transactions = [], isLoading } = useTransactions({
    period: query.period,
    member: query.member,
    category: query.category,
    type: query.type,
    group_id: params.group_id,
  });

  const filteredTransactions = transactions.filter(
    (transaction) =>
      filterBySearch(transaction.transactions, search, [
        { field: "description", type: "string" },
        { field: "category.name", type: "string" },
        { field: "type", type: "string" },
        { field: "amount", type: "number" },
      ]).length > 0
  );

  const transactionsCount = filteredTransactions.reduce((acc, transaction) => {
    return acc + transaction.transactions.length;
  }, 0);

  return (
    <Box>
      {group && isGroupExtended(group) && transactionsCount > 0 && (
        <ExpensesSplits group={group} transactions={filteredTransactions} />
      )}

      <TransactionsFilters
        search={search}
        setSearch={setSearch}
        group={group}
        categories={categories}
      />

      <Typography noWrap component="div" variant="caption" mb={2}>
        records: {transactionsCount}
      </Typography>

      <Empty
        showIcon
        loading={isLoading}
        emptyState="No transactions found"
        hasData={!!transactionsCount}
      >
        {filteredTransactions.map((transactions, index) => (
          <ListItemCard key={index} transactionGroup={transactions} group={group} />
        ))}
      </Empty>
    </Box>
  );
};
