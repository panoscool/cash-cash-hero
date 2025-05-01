"use client";

import { useSettlement } from "@/hooks/use-service";
import { TGroupExtended } from "@/lib/types/group";
import { TSettlement } from "@/lib/types/settlements";
import { TTransactionGrouped } from "@/lib/types/transaction";
import { getEnrichedSplits, Split } from "@/lib/utils/calculations/calculate-expenses-split";
import { handleError } from "@/lib/utils/errors/handle-error";
import { formatCurrency } from "@/lib/utils/format-number";
import { getSplitMembers } from "@/lib/utils/group";
import { isPeriodSettled } from "@/lib/utils/settlement";
import { getInitials } from "@/lib/utils/text-transform";
import { updateSettlementsAction } from "@/server/actions/settlement";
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

type SplitProps = {
  splits: Split[];
  label: string;
  color: "success" | "error";
};

function SplitComp({ splits, label, color }: SplitProps) {
  return (
    <List
      sx={{ p: { xs: 1, md: 3 } }}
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
        <ListItem
          key={split.user_id}
          sx={(theme) => ({
            mt: 3,
            mb: 1,
            borderRadius: theme.shape.borderRadius,
            border: `1px solid ${theme.palette.divider}`,
            ...theme.applyStyles("dark", {
              border: `1px solid ${theme.palette.grey[800]}`,
            }),
          })}
        >
          <ListItemAvatar>
            <Avatar sizes="small" src={split?.picture || ""}>
              {getInitials(split?.name)}
            </Avatar>
          </ListItemAvatar>
          <ListItemText
            primary={split.name}
            secondary={`Last expense: ${dayjs(split.last_expense).format("MMMM D")}`}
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

  const currentPeriod = searchParams.get("period") || dayjs().format("YYYY-MM");

  const { data: settlements, mutate } = useSettlement<TSettlement[]>({
    groupId: group_id,
    period: currentPeriod,
  });

  const isSettled = isPeriodSettled(settlements, currentPeriod);

  const handleSettle = () => {
    if (!group) return;

    if (
      !confirm(
        `Are you sure you want to ${isSettled ? "unsettle" : "settle"} the period ${formatDate(currentPeriod, "MMMM YYYY")}?`
      )
    ) {
      return;
    }

    const payload = {
      groupId: group?.id,
      period: currentPeriod,
      settledUserIds: getSplitMembers(group?.members).map((member) => member.user_id),
      unsettle: isSettled,
    };

    startTransition(() => {
      updateSettlementsAction(payload)
        .then((res) => {
          if (res.status === "SUCCESS") {
            mutate();
            enqueueSnackbar(res.message, { variant: "success" });
          }
          if (res.status === "ERROR") {
            enqueueSnackbar(res.message, { variant: "error" });
          }
        })
        .catch((err) => {
          const { message } = handleError(err);
          enqueueSnackbar(message, { variant: "error" });
        });
    });
  };

  const { expenses, splits } = getEnrichedSplits({
    transactions,
    members: group?.members || [],
  });

  const receivers = splits.filter((split) => split.amount > 0); // The users should receive money
  const payers = splits.filter((split) => split.amount < 0); // The users should pay money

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
              <SplitComp splits={receivers} label="You are owed" color="success" />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }} component={Card} variant="outlined">
              <SplitComp splits={payers} label="You owe" color="error" />
            </Grid>
          </Grid>
        )}
      </AccordionDetails>
    </Accordion>
  );
}
