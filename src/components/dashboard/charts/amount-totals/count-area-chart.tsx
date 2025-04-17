"use client";

import { TAmountAndCount } from "@/lib/types/dashboard";
import { Card, useColorScheme } from "@mui/material";
import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { ChartTitle } from "../chart-title";
import { getColorMode } from "@/lib/utils/get-color-mode";

const DynamicChart = dynamic(() => import("react-apexcharts"), { ssr: false });

type Props = {
  data: TAmountAndCount[];
};

function CountAreaChart({ data }: Props) {
  const { mode, systemMode } = useColorScheme();

  const options: ApexOptions = {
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
    },
    grid: {
      show: true,
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
    },
    legend: {
      show: true,
    },
    xaxis: {
      labels: {
        show: true,
      },
      axisBorder: {
        show: true,
      },
      axisTicks: {
        show: true,
      },
      tooltip: {
        enabled: false,
      },
      categories: data.map((c) => c.date),
    },
    yaxis: {
      labels: {
        show: true,
      },
      tickAmount: 4,
    },
    noData: {
      text: "No data available",
    },
    series: [
      {
        name: "Expenses",
        data: data.map((d) => d.count_expenses),
      },
      {
        name: "Incomes",
        data: data.map((d) => d.count_incomes),
        hidden: true,
      },
    ],
  };

  return (
    <Card sx={{ p: 2, mb: 4 }}>
      <ChartTitle
        title="Transactions count"
        subtitle="This chart shows the count of incomes and expenses over time."
        filters="group, period, date range"
      />
      <DynamicChart type="area" height={300} series={options.series} options={options} />
    </Card>
  );
}

export default CountAreaChart;
