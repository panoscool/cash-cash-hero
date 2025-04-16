"use client";

import { TAmountPerGroup } from "@/lib/types/dashboard";
import { formatCurrency } from "@/lib/utils/format-number";
import { Card, useColorScheme } from "@mui/material";
import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { ChartTitle } from "../chart-title";
import { getColorMode } from "@/lib/utils/get-color-mode";

const DynamicChart = dynamic(() => import("react-apexcharts"), { ssr: false });

type Props = {
  data: TAmountPerGroup[];
  currency?: string;
};

const MultiGroupChart = ({ data, currency }: Props) => {
  const { mode, systemMode } = useColorScheme();

  const groupNames = [...new Set(data.flatMap((d) => d.groups.map((g) => g.group_name)))];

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
        formatter: (value) => formatCurrency(value, currency),
      },
    },
    tooltip: {
      shared: true,
      intersect: false,
      y: {
        formatter: (val) => formatCurrency(val, currency),
      },
    },
    noData: {
      text: "No data available",
    },
    series: groupNames.map((groupName) => ({
      name: groupName,
      data: data.map((d) => {
        const group = d.groups.find((g) => g.group_name === groupName);
        return group ? { x: d.period, y: group.total_amount } : { x: d.period, y: 0 };
      }),
    })),
  };

  return (
    <Card sx={{ p: 2, mb: 4 }}>
      <ChartTitle
        title="Expenses per group"
        subtitle="This chart shows the total expenses per group over time."
        filters="period, date range"
      />
      <DynamicChart type="bar" height={350} options={options} series={options.series} />
    </Card>
  );
};

export default MultiGroupChart;
