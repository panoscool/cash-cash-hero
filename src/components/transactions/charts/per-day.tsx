"use client";

import { useColorScheme } from "@mui/material";
import type { ApexOptions } from "apexcharts";
import dayjs from "dayjs";
import dynamic from "next/dynamic";
import { useQS } from "@/hooks/use-qs";
import { useTransactionsStats } from "@/hooks/use-service";
import type { TGroup } from "@/lib/types/group";
import type { TTransactionDailyTotal } from "@/lib/types/transaction";
import { generateSeries } from "@/lib/utils/charts";
import { getColorMode } from "@/lib/utils/colors";
import { formatCurrency } from "@/lib/utils/format-number";

const DynamicChart = dynamic(() => import("react-apexcharts"), { ssr: false });

function TotalPerDay({ group }: { group: TGroup }) {
  const { query } = useQS();
  const { mode, systemMode } = useColorScheme();
  const { data: transactions = [] } = useTransactionsStats<
    TTransactionDailyTotal[]
  >(
    {
      ...query,
      group_id: group?.id,
      view: "per_day",
    },
    { suspense: true },
  );

  const series = generateSeries(transactions, group?.features, [
    "expenses",
    "incomes",
  ]);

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
        formatter: (val) => dayjs(val).format("DD MMMM"),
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
      categories: transactions.map((transaction) => transaction.date),
    },
    yaxis: {
      labels: {
        show: true,
        formatter: (val: number) => formatCurrency(val, group?.currency),
      },
    },
    noData: {
      text: "No data available",
    },
  };

  return (
    <DynamicChart
      type="area"
      height="240px"
      series={series}
      options={options}
    />
  );
}

export default TotalPerDay;
