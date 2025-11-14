"use client";

import { Card, MenuItem, useColorScheme } from "@mui/material";
import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { useState } from "react";
import { InputSelect } from "@/components/form-fields/input-select";
import { GROUP_FEATURES } from "@/constants";
import type { TAmountCategory } from "@/lib/types/dashboard";
import type { TGroup } from "@/lib/types/group";
import { getColorMode, stringToColorHEX } from "@/lib/utils/colors";
import { formatCurrency } from "@/lib/utils/format-number";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { ChartFilters, ChartTitle } from "../comp-styles";

const DynamicChart = dynamic(() => import("react-apexcharts"), { ssr: false });

type Props = {
  data: TAmountCategory[];
  group?: TGroup;
};

type Metric = Exclude<(typeof GROUP_FEATURES)[number], "budget" | "balance">;

function CategoryBarChart({ data, group }: Props) {
  const { mode, systemMode } = useColorScheme();
  const [metric, setMetric] = useState<Metric>("expenses");

  const filteredData = data.filter((t) => `${t.transaction_type}s` === metric);

  const series = [
    {
      name: "Amount",
      data: filteredData.map((cat) => cat.total_amount),
    },
  ];

  const options: ApexOptions = {
    labels: filteredData.map((cat) => capitalizeFirstLetter(cat.category.name)),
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
    stroke: {
      show: true,
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: false,
    },
    colors: filteredData.map((cat) => stringToColorHEX(cat.category.name)),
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
        formatter: (val: number) => formatCurrency(val, group?.currency),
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
      <ChartFilters>
        <ChartTitle
          title="Category totals"
          subtitle="Total expenses per category."
          filters="group, date range"
        />
        <div>
          <InputSelect
            value={metric}
            sx={{ width: 120 }}
            onChange={(e) => setMetric(e.target.value as Metric)}
          >
            {GROUP_FEATURES.filter(
              (opt) => !["budget", "balance"].includes(opt),
            ).map((option) => (
              <MenuItem key={option} value={option}>
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </MenuItem>
            ))}
          </InputSelect>
        </div>
      </ChartFilters>
      <DynamicChart type="bar" height={350} series={series} options={options} />
    </Card>
  );
}

export default CategoryBarChart;
