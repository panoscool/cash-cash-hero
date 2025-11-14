"use client";

import { Card, useColorScheme } from "@mui/material";
import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import type { TAmountAndCount } from "@/lib/types/dashboard";
import type { TGroup } from "@/lib/types/group";
import { generateSeries } from "@/lib/utils/charts";
import { getColorMode } from "@/lib/utils/colors";
import { ChartTitle } from "../comp-styles";

const DynamicChart = dynamic(() => import("react-apexcharts"), { ssr: false });

type Props = {
  data: TAmountAndCount[];
  group: TGroup;
};

function CountAreaChart({ data, group }: Props) {
  const { mode, systemMode } = useColorScheme();

  const series = generateSeries(
    data.map((d) => d.counts),
    group.features,
    ["expenses", "incomes"],
  );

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
  };

  return (
    <Card sx={{ p: 2, mb: 4 }}>
      <ChartTitle
        title="Transactions count"
        subtitle="Count of incomes and expenses over time."
        filters="group, period, date range"
      />
      <DynamicChart
        type="area"
        height={300}
        series={series}
        options={options}
      />
    </Card>
  );
}

export default CountAreaChart;
