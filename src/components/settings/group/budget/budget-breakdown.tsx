"use client";

import { formatCurrency } from "@/lib/utils/format-number";
import { InfoOutlineRounded } from "@mui/icons-material";
import { LinearProgress, Stack, Tooltip, Typography } from "@mui/material";

function BudgetTooltip() {
  return (
    <Tooltip
      title={
        <Stack>
          <Typography variant="caption">
            remaining: {formatCurrency(10000 - 1000, "AED")}
          </Typography>
          <Typography variant="caption">used: {formatCurrency(1000, "AED")}</Typography>
        </Stack>
      }
    >
      <InfoOutlineRounded sx={(theme) => ({ fontSize: theme.typography.caption })} />
    </Tooltip>
  );
}

export function BudgetBreakdown() {
  return (
    <Stack direction="row" alignItems="center" spacing={1}>
      <BudgetTooltip />
      <LinearProgress variant="determinate" value={10} sx={{ flexGrow: 1 }} />
      <Typography variant="caption">10% used</Typography>
    </Stack>
  );
}
