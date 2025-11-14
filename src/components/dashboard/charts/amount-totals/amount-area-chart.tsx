"use client";

import { Card, useColorScheme } from "@mui/material";
import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import type { TAmountAndCount } from "@/lib/types/dashboard";
import type { TGroup } from "@/lib/types/group";
import { generateSeries } from "@/lib/utils/charts";
import { getColorMode } from "@/lib/utils/colors";
import { formatCurrency } from "@/lib/utils/format-number";
import { ChartTitle } from "../comp-styles";

const DynamicChart = dynamic(() => import("react-apexcharts"), { ssr: false });

type Props = {
  data: TAmountAndCount[];
  group: TGroup;
};

function AmountAreaChart({ data, group }: Props) {
  const { mode, systemMode } = useColorScheme();

  const series = generateSeries(data, group.features, [
    "balance",
    "incomes",
    "expenses",
  ]);

  const options: ApexOptions = {
    labels: data.map((l) => l.date),
    theme: {
      mode: getColorMode(mode, systemMode),
    },
    chart: {
      background: "var(--background)",
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
      stacked: true,
    },
    grid: {
      show: true,
    },
    stroke: {
      show: true,
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: true,
    },
    plotOptions: {
      bar: {
        columnWidth: "90%",
        barHeight: "100%",
        distributed: true,
      },
    },
    yaxis: {
      labels: {
        show: true,
        formatter: (value) => formatCurrency(value, group?.currency),
      },
    },
    xaxis: {
      labels: {
        show: true,
      },
      axisBorder: {
        show: true,
      },
      axisTicks: {
        show: false,
      },
    },
    noData: {
      text: "No data available",
    },
  };

  return (
    <Card sx={{ p: 2, mb: 4 }}>
      <ChartTitle
        title="Amount analysis"
        subtitle="Balance and total of incomes and expenses over time."
        filters="group, period, date range"
      />
      <DynamicChart
        type="area"
        height={350}
        series={series}
        options={options}
      />
    </Card>
  );
}

export default AmountAreaChart;
