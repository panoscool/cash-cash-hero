"use client";

import { Box, Typography } from "@mui/material";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useQS } from "@/hooks/use-qs";
import { useCategories, useTransactions } from "@/hooks/use-service";
import type { TGroup, TGroupExtended } from "@/lib/types/group";
import { normalizeSearch } from "@/lib/utils/filter-by-search";
import { formatCurrency } from "@/lib/utils/format-number";
import { isGroupExtended } from "@/lib/utils/group";
import { filterGroupedTransactions } from "@/lib/utils/transaction";
import { Empty } from "../empty";
import { FormDialog } from "../form-dialog";
import { ExpensesSplits } from "./expenses-split";
import { TransactionsFilters } from "./filters";
import { TransactionForm } from "./form/form";
import { type DialogData, ListItemCard } from "./list-item-card";

type TQuery = {
  period?: string;
  member?: string[];
  category?: string | string[];
  type: string | string[];
};

const TransactionsList = ({
  group,
}: {
  group: TGroup | TGroupExtended | null;
}) => {
  const { query } = useQS<TQuery>();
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

  const filteredTransactions = filterGroupedTransactions(transactions, search, [
    { field: "description", type: "string" },
    { field: "category.name", type: "string" },
    { field: "type", type: "string" },
    { field: "amount", type: "number" },
  ]);

  const { transactionsCount, totalAmount } = filteredTransactions.reduce(
    (acc, group) => {
      for (const trx of group.transactions) {
        acc.transactionsCount += 1;
        acc.totalAmount += trx.amount;
      }
      return acc;
    },
    { transactionsCount: 0, totalAmount: 0 },
  );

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

      <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
        <Typography noWrap component="div" variant="caption" mb={2}>
          records: {transactionsCount}
        </Typography>

        {normalizeSearch(search) && (
          <Typography noWrap component="div" variant="caption" mb={2}>
            total: {formatCurrency(totalAmount, group?.currency)}
          </Typography>
        )}
      </Box>

      <Empty
        showIcon
        loading={isLoading}
        emptyState="No transactions found"
        hasData={!!transactionsCount}
      >
        {filteredTransactions.map((transactions) => (
          <ListItemCard
            key={transaction?.id}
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
        <TransactionForm
          transaction={transaction}
          onClose={() => setTransaction(undefined)}
        />
      </FormDialog>
    </Box>
  );
};

export default TransactionsList;
