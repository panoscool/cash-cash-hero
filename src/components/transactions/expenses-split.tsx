"use client";

import { useSettlement } from "@/hooks/use-service";
import { TGroupExtended } from "@/lib/types/group";
import { TTransactionGrouped } from "@/lib/types/transaction";
import { getEnrichedSplits } from "@/lib/utils/calculations/calculate-expenses-split";
import { formatCurrency } from "@/lib/utils/format-number";
import { isPeriodSettled } from "@/lib/utils/is-period-settled";
import { getInitials } from "@/lib/utils/text-transform";
import { updateSettlementAction } from "@/server/actions/settlement";
import { ExpandMoreRounded } from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Avatar,
  Button,
  Card,
  Chip,
  Grid,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListSubheader,
  Typography,
} from "@mui/material";
import dayjs from "dayjs";
import { useParams, useSearchParams } from "next/navigation";
import { enqueueSnackbar } from "notistack";
import { useTransition } from "react";

type Props = {
  transactions: TTransactionGrouped[];
  group: TGroupExtended | null;
};

type Splits = {
  user_id: string;
  name: string;
  amount: number;
  picture: string | null;
  last_transaction: string;
};

type SplitProps = {
  splits: Splits[];
  label: string;
  color: "success" | "error";
};

function SplitComp({ splits, label, color }: SplitProps) {
  return (
    <List
      sx={{ p: 3 }}
      subheader={
        <ListSubheader
          component="div"
          id="list-subheader"
          sx={{ display: "flex", alignItems: "center", gap: 1 }}
        >
          <Typography color={color} fontWeight="bold" variant="h6">
            {label}
          </Typography>
          <Chip size="small" color={color} label={`${splits.length} person`} />
        </ListSubheader>
      }
    >
      {splits.map((split) => (
        <ListItem key={split.user_id} component={Card} variant="outlined" sx={{ mt: 3, mb: 1 }}>
          <ListItemAvatar>
            <Avatar src={split?.picture || ""}>{getInitials(split?.name)}</Avatar>
          </ListItemAvatar>
          <ListItemText
            primary={split.name}
            secondary={`Last expense: ${dayjs(split.last_transaction).format("MMMM D")}`}
          />
          <Typography fontWeight="bold">{formatCurrency(split.amount)}</Typography>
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
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const currentPeriod = searchParams.get("period");

  const { data: settlements, mutate } = useSettlement({
    groupId: group_id,
    period: formatDate(currentPeriod, "YYYY-MM"),
  });

  const isSettled = isPeriodSettled(settlements, currentPeriod);

  const handleSettle = () => {
    const payload = {
      group_id: group_id,
      year: formatDate(currentPeriod, "YYYY"),
      period: formatDate(currentPeriod, "YYYY-MM"),
      settled: !isSettled,
    };

    startTransition(() => {
      updateSettlementAction(payload)
        .then((res) => {
          if (res.success) {
            mutate();
            enqueueSnackbar(res.success, { variant: "success" });
          }
          if (res.error) {
            enqueueSnackbar(res.error, { variant: "error" });
          }
        })
        .catch((err) => {
          console.error(err);
          enqueueSnackbar(err.message, { variant: "error" });
        });
    });
  };

  const { expenses, splits } = getEnrichedSplits({
    transactions,
    members: group?.members || [],
  });

  const payeeSplits = splits.filter((split) => split.amount > 0); // The user should receive
  const payerSplits = splits.filter((split) => split.amount < 0); // The user should pay

  return (
    <Accordion>
      <AccordionSummary
        expandIcon={<ExpandMoreRounded />}
        aria-controls="panel1-split-content"
        id="panel1-split-header"
      >
        Expense split
      </AccordionSummary>
      <AccordionDetails>
        <Alert
          severity={isSettled ? "success" : "info"}
          action={
            <Button size="small" variant="outlined" disabled={isPending} onClick={handleSettle}>
              {isSettled ? "Unsettle" : "Settle"}
            </Button>
          }
        >
          The period {formatDate(currentPeriod, "MMMM YYYY")} is{" "}
          {isSettled ? "settled" : "unsettled"}.
        </Alert>

        {expenses.length > 0 && (
          <Grid container spacing={4} mt={2} pt={2}>
            <Grid size={{ xs: 12, md: 6 }} component={Card} variant="outlined">
              <SplitComp splits={payeeSplits} label="You are owed" color="success" />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }} component={Card} variant="outlined">
              <SplitComp splits={payerSplits} label="You owe" color="error" />
            </Grid>
          </Grid>
        )}
      </AccordionDetails>
    </Accordion>
  );
}
