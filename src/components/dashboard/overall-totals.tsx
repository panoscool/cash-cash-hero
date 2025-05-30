"use client";

import { useStatistics } from "@/hooks/use-service";
import { TGroup } from "@/lib/types/group";
import { formatCurrency } from "@/lib/utils/format-number";
import { MoneyOffOutlined, PaymentsOutlined, SavingsOutlined } from "@mui/icons-material";
import { Box, Card, Grid } from "@mui/material";
import Typography from "@mui/material/Typography";
import { cloneElement, JSX } from "react";

type Props = {
  group?: TGroup;
  filters: {
    group_id: string;
    from: string;
    to: string;
  };
};

type GridItemProps = {
  label: string;
  value: number;
  currency?: string;
  icon: JSX.Element;
};

function GridItem({ label, value, currency, icon }: GridItemProps) {
  return (
    <Grid size={{ xs: 12, md: 4 }} component={Card} variant="elevation" p={{ xs: 2, md: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <Typography variant="h5" fontWeight="bold">
            {formatCurrency(value, currency)}
          </Typography>
          <Typography variant="body2">{label}</Typography>
        </div>
        {cloneElement(icon, { fontSize: "large" })}
      </Box>
    </Grid>
  );
}

export function OverallTotals({ filters, group }: Props) {
  const { data } = useStatistics(
    {
      group_id: filters.group_id,
      from: filters.from,
      to: filters.to,
      chart: "user_group_total",
    },
    {
      suspense: true,
    }
  );

  return (
    <Grid container spacing={{ xs: 1, md: 3 }} mb={4}>
      <GridItem
        label="Expenses"
        value={data?.[0]?.expenses}
        currency={group?.currency}
        icon={<MoneyOffOutlined color="error" />}
      />

      <GridItem
        label="Income"
        value={data?.[0]?.incomes}
        currency={group?.currency}
        icon={<PaymentsOutlined color="success" />}
      />

      <GridItem
        label="Balance"
        value={data?.[0]?.incomes > 0 ? data[0]?.balance : 0}
        currency={group?.currency}
        icon={<SavingsOutlined />}
      />
    </Grid>
  );
}
