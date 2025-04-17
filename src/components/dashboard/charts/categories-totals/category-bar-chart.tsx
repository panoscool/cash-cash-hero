"use client";

import { TAmountCategory } from "@/lib/types/dashboard";
import { formatCurrency } from "@/lib/utils/format-number";
import { getColorMode } from "@/lib/utils/get-color-mode";
import { stringToColorHEX } from "@/lib/utils/string-to-color";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { useColorScheme } from "@mui/material";
import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { ChartTitle } from "../chart-title";

const DynamicChart = dynamic(() => import("react-apexcharts"), { ssr: false });

type Props = {
  data: TAmountCategory[];
  currency?: string;
};

function CategoryBarChart({ data, currency }: Props) {
  const { mode, systemMode } = useColorScheme();

  const series = [
    {
      name: "Amount",
      data: data.map((cat) => cat.total_amount),
    },
  ];

  const options: ApexOptions = {
    labels: data.map((cat) => capitalizeFirstLetter(cat.category.name)),
    theme: {
      mode: getColorMode(mode, systemMode),
    },
    chart: {
      background: "var(--background)",
      foreColor: "var(--text-primary)",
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
    stroke: {
      show: true,
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: false,
    },
    colors: data.map((cat) => stringToColorHEX(cat.category.name)),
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
        formatter: function (val: number) {
          return formatCurrency(val, currency);
        },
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
    <div>
      <ChartTitle
        title="Category totals"
        subtitle="Total expenses per category"
        filters="group, date range"
      />
      <DynamicChart type="bar" height="240px" series={series} options={options} />;
    </div>
  );
}

export default CategoryBarChart;
