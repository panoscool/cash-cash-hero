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
  gridSize: number;
  currency?: string;
};

type FeatureConfig = {
  icon: JSX.Element;
  color: "error" | "success" | "info" | "warning";
};

export const FEATURE_CONFIG: Record<string, FeatureConfig> = {
  expenses: {
    icon: <TrendingDownIcon />,
    color: "error",
  },
  incomes: {
    icon: <TrendingUpIcon />,
    color: "success",
  },
  balance: {
    icon: <AccountBalanceWalletIcon />,
    color: "info",
  },
  budget: {
    icon: <SavingsIcon />,
    color: "warning",
  },
};

const capitalize = (str: string) => str.replace(/^\w/, (c) => c.toUpperCase());

function GridItem({ label, value, currency, gridSize }: GridItemProps) {
  const config = FEATURE_CONFIG[label];

  return (
    <Grid size={{ xs: 12, md: gridSize }} component={Card} variant="elevation" p={{ xs: 2, md: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <Typography variant="h5" fontWeight="bold">
            {formatCurrency(value, currency)}
          </Typography>
          <Typography variant="body2" color={config.color}>
            {capitalize(label)}
          </Typography>
        </div>
        {config.icon && cloneElement(config.icon, { fontSize: "large", color: config.color })}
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

  const enabledFeatures = Object.entries(group?.features || {}).filter(([, value]) => value);
  const featureCount = enabledFeatures.length;

  // Calculate md grid size
  const mdGridSize = featureCount > 0 ? Math.floor(12 / featureCount) : 12;
  // Clamp to avoid weird sizing
  const safeMdGridSize = Math.max(3, Math.min(mdGridSize, 6));

  return (
    <Grid container spacing={{ xs: 1, md: 3 }} mb={4}>
      {enabledFeatures.map(([key]) => (
        <GridItem
          key={key}
          label={key}
          value={data?.[0]?.[key] ?? 0}
          currency={group?.currency}
          gridSize={safeMdGridSize}
        />
      ))}
    </Grid>
  );
}
