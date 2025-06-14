"use client";

import { useStatistics } from "@/hooks/use-service";
import { TGroup } from "@/lib/types/group";
import { formatCurrency } from "@/lib/utils/format-number";
import TrendingDownIcon from "@mui/icons-material/TrendingDownOutlined";
import TrendingUpIcon from "@mui/icons-material/TrendingUpOutlined";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import SavingsIcon from "@mui/icons-material/SavingsOutlined";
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
};

const iconMap: Record<string, JSX.Element> = {
  expenses: <TrendingDownIcon color="error" />,
  incomes: <TrendingUpIcon color="success" />,
  balance: <AccountBalanceWalletIcon color="info" />,
  budget: <SavingsIcon color="warning" />,
};

const colorMap: Record<string, "error" | "success" | "info" | "warning"> = {
  expenses: "error",
  incomes: "success",
  balance: "info",
  budget: "warning",
};

const capitalize = (str: string) => str.replace(/^\w/, (c) => c.toUpperCase());

function GridItem({ label, value, currency }: GridItemProps) {
  return (
    <Grid size={{ xs: 12, md: 4 }} component={Card} variant="elevation" p={{ xs: 2, md: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <Typography variant="h5" fontWeight="bold">
            {formatCurrency(value, currency)}
          </Typography>
          <Typography variant="body2" color={colorMap[label]}>
            {capitalize(label)}
          </Typography>
        </div>
        {iconMap[label] && cloneElement(iconMap[label], { fontSize: "large" })}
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

  const features = Object.entries(group?.features || {}).filter(([, value]) => value);

  return (
    <Grid container spacing={{ xs: 1, md: 3 }} mb={4}>
      {features.map(([key]) => (
        <GridItem key={key} label={key} value={data?.[0]?.[key] ?? 0} currency={group?.currency} />
      ))}
    </Grid>
  );
}
