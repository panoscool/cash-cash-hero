"use client";

import { updateSettlementAction } from "@/server/actions/settlement";
import { useAppContext } from "@/context/app-context";
import { useSettlement } from "@/hooks/use-service";
import { TGroup, TGroupExtended, TMemberExtended } from "@/lib/types/group";
import { TExpense, TTransactionGrouped } from "@/lib/types/transaction";
import { calculateExpensesSplit } from "@/lib/utils/calculate-expenses-split";
import { formatCurrency } from "@/lib/utils/format-number";
import { mapUserNameToSplits } from "@/lib/utils/mappers";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Button,
  Card,
  Grid,
  List,
  ListItem,
  ListItemText,
  ListSubheader,
} from "@mui/material";
import dayjs from "dayjs";
import { useParams, useSearchParams } from "next/navigation";
import { useTransition } from "react";

type Props = {
  transactions: TTransactionGrouped[];
  group?: TGroup | TGroupExtended;
};

type TSplits = { user_id: string; name: string; amount: number };

function SplitComp({ splits, label }: { splits: TSplits[]; label: string }) {
  return (
    <List
      subheader={
        <ListSubheader component="div" id="list-subheader" sx={{ lineHeight: 1 }}>
          {label}
        </ListSubheader>
      }
    >
      {splits.map((split) => (
        <ListItem key={split.user_id}>
          <ListItemText primary={split.name} secondary={formatCurrency(split.amount)} />
        </ListItem>
      ))}
    </List>
  );
}

const formatDate = (date: string | null, fmt: "MMMM YYYY" | "YYYY-MM" | "YYYY") => {
  if (date) {
    return dayjs(date).format(fmt);
  }

  return dayjs().format(fmt);
};

export function ExpensesSplits({ group, transactions }: Props) {
  const { group_id } = useParams<{ group_id: string }>();
  const { enqueueNotification } = useAppContext();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const currentPeriod = searchParams.get("period");

  const { data: settlements, mutate } = useSettlement({
    group_id: group_id,
    year: formatDate(currentPeriod, "YYYY"),
    period: formatDate(currentPeriod, "YYYY-MM"),
  });

  const handleSettle = () => {
    const payload = {
      group_id: group_id,
      year: formatDate(currentPeriod, "YYYY"),
      period: formatDate(currentPeriod, "YYYY-MM"),
      is_settled: !isSettled,
    };

    startTransition(() => {
      updateSettlementAction(payload)
        .then((data) => {
          if (data.success) {
            mutate();
            enqueueNotification({
              message: data.success,
              options: { variant: "success" },
            });
          }
          if (data.error) {
            enqueueNotification({
              message: data.error,
              options: { variant: "error" },
            });
          }
        })
        .catch((error) => {
          console.error(error);
          enqueueNotification({
            message: "An error occurred. Please try again.",
            options: { variant: "error" },
          });
        });
    });
  };

  const expenses = transactions
    .map((transaction) => transaction.transactions)
    .flat()
    .filter(({ type }) => type === "expense");

  const splits = calculateExpensesSplit(expenses as TExpense[]);
  const enrichedSplits = mapUserNameToSplits((group?.members as TMemberExtended[]) || [], splits);

  const payeeSplits = enrichedSplits.filter((split) => split.amount > 0); // The user should receive
  const payerSplits = enrichedSplits.filter((split) => split.amount < 0); // The user should pay
  const isSettled =
    settlements?.periods?.find(({ period }) => period === formatDate(currentPeriod, "YYYY-MM"))
      ?.is_settled || false;

  return (
    <Accordion>
      <AccordionSummary>Expense split</AccordionSummary>
      <AccordionDetails>
        <Alert
          severity={isSettled ? "success" : "info"}
          action={
            <Button variant="outlined" disabled={isPending} onClick={handleSettle}>
              {isSettled ? "Unsettle" : "Settle"}
            </Button>
          }
        >
          The period {formatDate(currentPeriod, "MMMM YYYY")} is{" "}
          {isSettled ? "settled" : "unsettled"}.
        </Alert>

        {expenses.length > 0 && (
          <Grid container spacing={4} component={Card} mt={2} pt={2}>
            <Grid size={6}>
              <SplitComp splits={payeeSplits} label="You are owed" />
            </Grid>
            <Grid size={6}>
              <SplitComp splits={payerSplits} label="You owe" />
            </Grid>
          </Grid>
        )}
      </AccordionDetails>
    </Accordion>
  );
}
