"use client";

import { InfoOutlined } from "@mui/icons-material";
import DataUsageIcon from "@mui/icons-material/DataUsage";
import SavingsIcon from "@mui/icons-material/SavingsOutlined";
import SignalCellularAltIcon from "@mui/icons-material/SignalCellularAlt";
import { Box, Card, Grid, Stack, Tooltip } from "@mui/material";
import Typography from "@mui/material/Typography";
import { cloneElement, type JSX } from "react";
import { useStatistics } from "@/hooks/use-service";
import type { TGroup } from "@/lib/types/group";
import { formatCurrency } from "@/lib/utils/format-number";

type Props = {
  group?: TGroup;
  filters: {
    group_id: string;
    from: string;
    to: string;
  };
};

type FeatureDefinition = {
  key: "total" | "spent" | "remaining";
  icon: JSX.Element;
  color: "error" | "success" | "info" | "warning";
};

const BUDGET_BREAKDOWN: FeatureDefinition[] = [
  {
    key: "total",
    icon: <SavingsIcon />,
    color: "info",
  },
  {
    key: "remaining",
    icon: <SignalCellularAltIcon />,
    color: "warning",
  },
  {
    key: "spent",
    icon: <DataUsageIcon />,
    color: "error",
  },
];

const capitalize = (str: string) => str.replace(/^\w/, (c) => c.toUpperCase());

type GridItemProps = {
  feature: FeatureDefinition;
  value: number;
  currency?: string;
};

function GridItem({ feature, value, currency }: GridItemProps) {
  const { key, icon, color } = feature;

  return (
    <Grid
      size={{ xs: 12, md: 4 }}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        padding: { xs: 1, md: 2 },
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <Typography variant="h5" fontWeight="bold">
            {formatCurrency(value, currency)}
          </Typography>
          <Typography variant="body2" color={color}>
            {capitalize(key)}
          </Typography>
        </div>
        {icon && cloneElement(icon, { fontSize: "large", color: color })}
      </Box>
    </Grid>
  );
}

export function Budget({ filters, group }: Props) {
  const { data } = useStatistics(
    {
      group_id: filters.group_id,
      from: filters.from,
      to: filters.to,
      chart: "user_group_total",
    },
    {
      suspense: true,
    },
  );

  return (
    <Card sx={{ mb: 4, p: { xs: 2, md: 3 } }}>
      <Stack direction="row" alignItems="center" gap={1} sx={{ mb: 2 }}>
        <Typography color="text.secondary" fontWeight="bold">
          Budget
        </Typography>

        <Tooltip
          title={
            <Stack>
              <Typography gutterBottom variant="caption">
                Budget overview for the selected group and time period.
              </Typography>
            </Stack>
          }
        >
          <InfoOutlined fontSize="small" />
        </Tooltip>
      </Stack>

      <Grid container spacing={{ xs: 1, md: 3 }}>
        {BUDGET_BREAKDOWN.map(({ key, icon, color }) => (
          <GridItem
            key={key}
            feature={{ key, icon, color }}
            value={data?.[0]?.[key] ?? 0}
            currency={group?.currency}
          />
        ))}
      </Grid>
    </Card>
  );
}
