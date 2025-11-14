"use client";

import { useColorScheme } from "@mui/material";
import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { useQS } from "@/hooks/use-qs";
import { useTransactionsStats } from "@/hooks/use-service";
import type { TGroup } from "@/lib/types/group";
import type { TTransactionUserTotal } from "@/lib/types/transaction";
import { getColorMode } from "@/lib/utils/colors";
import { formatCurrency } from "@/lib/utils/format-number";

const DynamicChart = dynamic(() => import("react-apexcharts"), { ssr: false });

function TotalPerUser({ group }: { group: TGroup }) {
  const { query } = useQS();
  const { mode, systemMode } = useColorScheme();
  const { data: transactions = [] } = useTransactionsStats<
    TTransactionUserTotal[]
  >(
    {
      ...query,
      group_id: group?.id,
      view: "per_user",
    },
    { suspense: true },
  );

  const chartOptions: ApexOptions = {
    labels: transactions.map((item) => item.name),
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
              label: "Total",
              formatter: (w) => {
                const val = w.globals.seriesTotals.reduce(
                  (a: number, b: number) => a + b,
                  0,
                );
                return formatCurrency(val, group?.currency);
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
      series={transactions.map((item) => item.total)}
      options={chartOptions}
    />
  );
}

export default TotalPerUser;
