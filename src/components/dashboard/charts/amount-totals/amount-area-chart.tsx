"use client";

import { TAmountAndCount } from "@/lib/types/dashboard";
import { formatCurrency } from "@/lib/utils/format-number";
import { Card, useColorScheme } from "@mui/material";
import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { ChartTitle } from "../chart-title";
import { getColorMode } from "@/lib/utils/get-color-mode";

const DynamicChart = dynamic(() => import("react-apexcharts"), { ssr: false });

type Props = {
  data: TAmountAndCount[];
  currency?: string;
};

function AmountAreaChart({ data, currency }: Props) {
  const { mode, systemMode } = useColorScheme();

  const hasIncomes = data.some((d) => d.total_incomes > 0);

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
        formatter: (value) => formatCurrency(value, currency),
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
    series: [
      ...(hasIncomes
        ? [
            {
              name: "Balance",
              data: data.map((d) => d.balance),
            },
          ]
        : []),
      {
        name: "Incomes",
        data: data.map((d) => d.total_incomes),
      },
      {
        name: "Expenses",
        data: data.map((d) => d.total_expenses),
      },
    ],
  };

  return (
    <Card sx={{ p: 2, mb: 4 }}>
      <ChartTitle
        title="Amount analysis"
        subtitle="Balance and total of incomes and expenses over time."
        filters="group, period, date range"
      />
      <DynamicChart type="area" height={350} series={options.series} options={options} />
    </Card>
  );
}

export default AmountAreaChart;
