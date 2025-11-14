"use client";

import { InfoOutlineRounded } from "@mui/icons-material";
import { LinearProgress, Stack, Tooltip, Typography } from "@mui/material";
import { formatCurrency } from "@/lib/utils/format-number";

type Props = {
  amount: number;
  currency: string;
  used: number;
};

function BudgetTooltip({ amount, currency, used }: Props) {
  return (
    <Tooltip
      title={
        <Stack>
          <Typography variant="caption">
            used: {formatCurrency(used, currency)}
          </Typography>
          <Typography variant="caption">
            remaining: {formatCurrency(amount - used, currency)}
          </Typography>
        </Stack>
      }
    >
      <InfoOutlineRounded
        sx={(theme) => ({ fontSize: theme.typography.caption })}
      />
    </Tooltip>
  );
}

export function BudgetBreakdown({ amount, currency, used }: Props) {
  return (
    <Stack direction="row" alignItems="center" spacing={1}>
      <BudgetTooltip currency={currency} amount={amount} used={used} />
      <LinearProgress
        variant="determinate"
        value={(used / amount) * 100}
        sx={{ flexGrow: 1 }}
      />
      <Typography variant="caption">
        {((used / amount) * 100).toFixed(0)}% used
      </Typography>
    </Stack>
  );
}
