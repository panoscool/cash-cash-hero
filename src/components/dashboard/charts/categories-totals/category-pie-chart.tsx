"use client";

import { useColorScheme } from "@mui/material";
import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import type { TAmountCategory } from "@/lib/types/dashboard";
import { getColorMode, stringToColorHEX } from "@/lib/utils/colors";
import { formatCurrency } from "@/lib/utils/format-number";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { ChartTitle } from "../comp-styles";

const DynamicChart = dynamic(() => import("react-apexcharts"), { ssr: false });

type Props = {
  data: TAmountCategory[];
  currency?: string;
};

const CategoryPieChart = ({ data, currency }: Props) => {
  const { mode, systemMode } = useColorScheme();

  const options: ApexOptions = {
    theme: {
      mode: getColorMode(mode, systemMode),
    },
    chart: {
      background: "var(--background)",
      height: 350,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    dataLabels: {
      enabled: true,
    },
    legend: {
      show: true,
      position: "bottom",
      formatter: (value) => capitalizeFirstLetter(value),
    },
    tooltip: {
      fillSeriesColor: false,
    },
    yaxis: {
      labels: {
        formatter: (value) => formatCurrency(value, currency),
      },
    },
    noData: {
      text: "No data available",
    },
    colors: data.map((d) => stringToColorHEX(d.category.name)),
    labels: data.map((d) => capitalizeFirstLetter(d.category.name)),
    series: data.map((d) => d.total_amount),
  };

  return (
    <div>
      <ChartTitle
        title="Category totals"
        subtitle="Total expenses per category"
        filters="group, date range"
      />
      <DynamicChart
        type="pie"
        height={280}
        options={options}
        series={options.series}
      />
    </div>
  );
};

export default CategoryPieChart;
