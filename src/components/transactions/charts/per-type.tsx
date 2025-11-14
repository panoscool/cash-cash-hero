"use client";

import { useColorScheme } from "@mui/material";
import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { useQS } from "@/hooks/use-qs";
import { useTransactionsStats } from "@/hooks/use-service";
import type { TGroup } from "@/lib/types/group";
import type { TTransactionTotalPerType } from "@/lib/types/transaction";
import { generateSeries } from "@/lib/utils/charts";
import { getColorMode } from "@/lib/utils/colors";
import { formatCurrency } from "@/lib/utils/format-number";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";

const DynamicChart = dynamic(() => import("react-apexcharts"), { ssr: false });

function TotalPerType({ group }: { group: TGroup }) {
  const { query } = useQS();
  const { mode, systemMode } = useColorScheme();
  const { data: transactions = [] } = useTransactionsStats<
    TTransactionTotalPerType[]
  >(
    {
      ...query,
      group_id: group?.id,
      view: "per_type",
    },
    { suspense: true },
  );

  const labels = transactions.flatMap((item) =>
    Object.keys(item).map(capitalizeFirstLetter),
  );
  const series = generateSeries(transactions, group?.features, [
    "expenses",
    "incomes",
    "balance",
  ]);
  const balance = transactions.find((item) => item.balance)?.balance || 0;
  const expenses = transactions.find((item) => item.expenses)?.expenses || 0;
  const hasIncome = transactions.some((item) => item.incomes > 0);

  const chartOptions: ApexOptions = {
    labels: labels,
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
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: false,
    },
    legend: {
      show: false,
    },
    tooltip: {
      fillSeriesColor: false,
    },
    plotOptions: {
      pie: {
        expandOnClick: false,
        donut: {
          labels: {
            show: true,
            name: {
              show: true,
            },
            value: {
              show: true,
            },
            total: {
              show: true,
              showAlways: true,
              label: hasIncome ? "Balance" : "Total",
              formatter: () => {
                // const val = w.globals.seriesTotals.reduce((a: number, b: number) => a + b, 0);
                return formatCurrency(
                  hasIncome ? balance : expenses,
                  group?.currency,
                );
              },
            },
          },
        },
      },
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
      type="donut"
      height={"255px"}
      options={chartOptions}
      series={series.flatMap((s) => s.data)}
    />
  );
}

export default TotalPerType;
