"use client";

import { TAmountAverageAndCount } from "@/lib/types/dashboard";
import { formatCurrency } from "@/lib/utils/format-number";
import { Card, useColorScheme } from "@mui/material";
import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { ChartTitle } from "../chart-title";
import { getColorMode } from "@/lib/utils/colors";
import { TGroup } from "@/lib/types/group";

const DynamicChart = dynamic(() => import("react-apexcharts"), { ssr: false });

type Props = {
  data: TAmountAverageAndCount[];
  group?: TGroup;
};

function AverageAreaChart({ data, group }: Props) {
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
      categories: data.map((c) => c.period),
    },
    yaxis: [
      {
        seriesName: "Average",
        opposite: false,
        title: {
          text: "Average",
        },
        labels: {
          formatter: (value) => formatCurrency(value, group?.currency),
        },
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        tickAmount: 8,
      },
      {
        seriesName: "Count",
        opposite: true,
        title: {
          text: "Count",
        },
        labels: {
          formatter: (value) => {
            return value.toFixed(0);
          },
        },
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        tickAmount: 4,
      },
    ],
    noData: {
      text: "No data available",
    },
    series: [
      {
        name: "Average",
        type: "column",
        data: data.map((d) => d.average),
      },
      {
        name: "Count",
        type: "line",
        data: data.map((d) => d.count),
      },
    ],
  };

  return (
    <Card sx={{ p: 2, mb: 4 }}>
      <ChartTitle
        title="Average expenses"
        subtitle="Average expenses over transactions count."
        filters="group, period, date range"
      />
      <DynamicChart type="area" height={350} series={options.series} options={options} />
    </Card>
  );
}

export default AverageAreaChart;
