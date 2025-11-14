"use client";

import { Card, MenuItem, useColorScheme } from "@mui/material";
import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { useState } from "react";
import { InputSelect } from "@/components/form-fields/input-select";
import { GROUP_FEATURES } from "@/constants";
import type { TAmountAverageAndCount } from "@/lib/types/dashboard";
import type { TGroup } from "@/lib/types/group";
import { getColorMode } from "@/lib/utils/colors";
import { formatCurrency } from "@/lib/utils/format-number";
import { ChartFilters, ChartTitle } from "../comp-styles";

const DynamicChart = dynamic(() => import("react-apexcharts"), { ssr: false });

type Props = {
  data: TAmountAverageAndCount[];
  group?: TGroup;
};

type Metric = Exclude<(typeof GROUP_FEATURES)[number], "budget" | "balance">;

function AverageAreaChart({ data, group }: Props) {
  const { mode, systemMode } = useColorScheme();
  const [metric, setMetric] = useState<Metric>("expenses");

  const filteredData = data.filter((t) => `${t.type}s` === metric);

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
        data: filteredData.map((d) => d.average),
      },
      {
        name: "Count",
        type: "line",
        data: filteredData.map((d) => d.count),
      },
    ],
  };

  return (
    <Card sx={{ p: 2, mb: 4 }}>
      <ChartFilters>
        <ChartTitle
          title="Average expenses"
          subtitle="Average expenses over transactions count."
          filters="group, period, date range"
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
      <DynamicChart
        type="area"
        height={350}
        series={options.series}
        options={options}
      />
    </Card>
  );
}

export default AverageAreaChart;
