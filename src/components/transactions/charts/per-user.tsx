"use client";

import { useQS } from "@/hooks/use-qs";
import { useTransactionsStats } from "@/hooks/use-service";
import { TTransactionUserTotal } from "@/lib/types/transaction";
import { formatCurrency } from "@/lib/utils/format-number";
import { getColorMode } from "@/lib/utils/colors";
import { useColorScheme } from "@mui/material";
import { ApexOptions } from "apexcharts";
import { TGroup } from "@/lib/types/group";
import dynamic from "next/dynamic";

const DynamicChart = dynamic(() => import("react-apexcharts"), { ssr: false });

function TotalPerUser({ group }: { group: TGroup }) {
  const { query } = useQS();
  const { mode, systemMode } = useColorScheme();
  const { data: transactions = [] } = useTransactionsStats<TTransactionUserTotal[]>(
    {
      ...query,
      group_id: group?.id,
      view: "per_user",
    },
    { suspense: true }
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
              formatter: function (w) {
                const val = w.globals.seriesTotals.reduce((a: number, b: number) => a + b, 0);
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
        formatter: function (val: number) {
          return formatCurrency(val, group?.currency);
        },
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
