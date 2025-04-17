"use client";

import { useQs } from "@/hooks/use-qs";
import { useTransactionsStats } from "@/hooks/use-service";
import { TTransactionUserTotal } from "@/lib/types/transaction";
import { formatCurrency } from "@/lib/utils/format-number";
import { getColorMode } from "@/lib/utils/get-color-mode";
import { useColorScheme } from "@mui/material";
import { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";

type Props = {
  groupId?: string;
  currency?: string;
};

function TotalPerUser({ groupId, currency }: Props) {
  const { query } = useQs();
  const { mode, systemMode } = useColorScheme();
  const { data: transactions = [] } = useTransactionsStats<TTransactionUserTotal[]>({
    ...query,
    group_id: groupId,
    view: "per_user",
  });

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
                return formatCurrency(val, currency);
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
          return formatCurrency(val, currency);
        },
      },
    },
    noData: {
      text: "No data available",
    },
  };

  return (
    <Chart
      type="donut"
      height={"255px"}
      series={transactions.map((item) => item.total)}
      options={chartOptions}
    />
  );
}

export default TotalPerUser;
