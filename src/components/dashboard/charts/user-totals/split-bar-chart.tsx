"use client";

import { Card, useColorScheme } from "@mui/material";
import dynamic from "next/dynamic";
import type { TSplitAnalysis } from "@/lib/types/dashboard";
import type { TGroup } from "@/lib/types/group";
import { getColorMode } from "@/lib/utils/colors";
import { formatCurrency } from "@/lib/utils/format-number";
import { ChartTitle } from "../comp-styles";

const DynamicChart = dynamic(() => import("react-apexcharts"), { ssr: false });

type Props = {
  data: TSplitAnalysis[];
  group?: TGroup;
};

const SplitBarChart = ({ data, group }: Props) => {
  const { mode, systemMode } = useColorScheme();

  const options = {
    theme: {
      mode: getColorMode(mode, systemMode),
    },
    chart: {
      background: "var(--background)",
      height: 350,
      stacked: true,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    series: [
      {
        name: "Amount",
        data: data.map((d) => d.total_amount),
      },
    ],
    xaxis: {
      categories: data.map((d) => d.user_name),
    },
    yaxis: {
      labels: {
        formatter: (value: number) => formatCurrency(value, group?.currency),
      },
    },
    tooltip: {
      y: {
        formatter: (value: number) => formatCurrency(value, group?.currency),
      },
    },
    noData: {
      text: "No data available",
    },
  };

  return (
    <Card sx={{ p: 2, mb: 4 }}>
      <ChartTitle
        title="User totals"
        subtitle="Total expenses per user."
        filters="group, date range"
      />

      <DynamicChart
        type="bar"
        height={300}
        options={options}
        series={options.series}
      />
    </Card>
  );
};

export default SplitBarChart;
