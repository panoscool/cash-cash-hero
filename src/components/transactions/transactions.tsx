"use client";

import { useQs } from "@/hooks/use-qs";
import { useCategories, useTransactions } from "@/hooks/use-service";
import { TGroup, TGroupExtended } from "@/lib/types/group";
import { filterBySearch } from "@/lib/utils/filter-by-search";
import { isGroupExtended } from "@/lib/utils/group";
import { Box, Typography } from "@mui/material";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Empty } from "../empty";
import { FormDialog } from "../form-dialog";
import { ExpensesSplits } from "./expenses-split";
import { TransactionsFilters } from "./filters";
import { TransactionForm } from "./form";
import { DialogData, ListItemCard } from "./list-item-card";

type TQuery = {
  period?: string;
  member?: string[];
  category?: string | string[];
  type: string | string[];
};

const Transactions = ({ group }: { group: TGroup | TGroupExtended | null }) => {
  const { query } = useQs<TQuery>();
  const params = useParams<{ group_id: string }>();
  const [search, setSearch] = useState("");
  const [transaction, setTransaction] = useState<DialogData>();
  const { data: categories = [] } = useCategories();
  const { data: transactions = [], isLoading } = useTransactions({
    period: query.period,
    member: query.member,
    category: query.category,
    type: query.type,
    group_id: params.group_id,
  });

  const filteredTransactions = transactions.filter(
    (trx) =>
      filterBySearch(trx.transactions, search, [
        { field: "description", type: "string" },
        { field: "category.name", type: "string" },
        { field: "type", type: "string" },
        { field: "amount", type: "number" },
      ]).length > 0
  );

  const transactionsCount = filteredTransactions.reduce((acc, trx) => {
    return acc + trx.transactions.length;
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
          <ListItemCard
            key={index}
            transactionGroup={transactions}
            group={group}
            setTransaction={setTransaction}
          />
        ))}
      </Empty>

      <FormDialog
        open={!!transaction}
        title="Edit transaction"
        onClose={() => setTransaction(undefined)}
      >
        <TransactionForm transaction={transaction} onClose={() => setTransaction(undefined)} />
      </FormDialog>
    </Box>
  );
};

export default Transactions;
