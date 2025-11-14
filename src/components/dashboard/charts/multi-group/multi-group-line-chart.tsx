"use client";

import { Card, MenuItem, useColorScheme } from "@mui/material";
import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { useState } from "react";
import { InputSelect } from "@/components/form-fields/input-select";
import { GROUP_FEATURES } from "@/constants";
import type { TAmountPerGroup } from "@/lib/types/dashboard";
import type { TGroup } from "@/lib/types/group";
import { getColorMode } from "@/lib/utils/colors";
import { formatCurrency } from "@/lib/utils/format-number";
import { ChartFilters, ChartTitle } from "../comp-styles";

const DynamicChart = dynamic(() => import("react-apexcharts"), { ssr: false });

type Props = {
  data: TAmountPerGroup[];
  group?: TGroup;
};

type Metric = Exclude<(typeof GROUP_FEATURES)[number], "budget">;

const MultiGroupChart = ({ data = [], group }: Props) => {
  const { mode, systemMode } = useColorScheme();
  const [metric, setMetric] = useState<Metric>("expenses");

  const groupNames = [
    ...new Set(data.flatMap((d) => d.groups.map((g) => g.group_name))),
  ];

  const options: ApexOptions = {
    theme: {
      mode: getColorMode(mode, systemMode),
    },
    chart: {
      background: "var(--background)",
      stacked: true,
      height: 350,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    xaxis: {
      labels: {
        show: true,
      },
    },
    yaxis: {
      labels: {
        formatter: (value) => formatCurrency(value, group?.currency),
      },
    },
    tooltip: {
      shared: true,
      intersect: false,
      y: {
        formatter: (val) => formatCurrency(val, group?.currency),
      },
    },
    noData: {
      text: "No data available",
    },
    series: groupNames.map((groupName) => ({
      name: groupName,
      data: data.map((d) => {
        const group = d.groups.find((g) => g.group_name === groupName);
        return group
          ? { x: d.period, y: group[metric] }
          : { x: d.period, y: 0 };
      }),
    })),
  };

  return (
    <Card sx={{ p: 2, mb: 4 }}>
      <ChartFilters>
        <ChartTitle
          title="Group transactions"
          subtitle="Transactions amount per group over time."
          filters="period, date range"
        />
        <div>
          <InputSelect
            value={metric}
            sx={{ width: 120 }}
            onChange={(e) => setMetric(e.target.value as Metric)}
          >
            {GROUP_FEATURES.map((option) => (
              <MenuItem key={option} value={option}>
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </MenuItem>
            ))}
          </InputSelect>
        </div>
      </ChartFilters>
      <DynamicChart
        type="bar"
        height={350}
        options={options}
        series={options.series}
      />
    </Card>
  );
};

export default MultiGroupChart;
