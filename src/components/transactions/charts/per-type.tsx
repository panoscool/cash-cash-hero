"use client";

import { useQs } from "@/hooks/use-qs";
import { useTransactionsStats } from "@/hooks/use-service";
import { TTransactionTotalPerType } from "@/lib/types/transaction";
import { formatCurrency } from "@/lib/utils/format-number";
import { getColorMode } from "@/lib/utils/get-color-mode";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { useColorScheme } from "@mui/material";
import { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";

type Props = {
  groupId?: string;
  currency?: string;
};

function TotalPerType({ groupId, currency }: Props) {
  const { query } = useQs();
  const { mode, systemMode } = useColorScheme();
  const { data: transactions = { incomes: 0, expenses: 0, balance: 0 } } =
    useTransactionsStats<TTransactionTotalPerType>({
      ...query,
      group_id: groupId,
      view: "per_type",
    });

  const labels = Object.keys(transactions).map(capitalizeFirstLetter);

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
              label: "Balance",
              formatter: function () {
                // const val = w.globals.seriesTotals.reduce((a: number, b: number) => a + b, 0);
                return formatCurrency(transactions.balance, currency);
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
      series={[transactions.expenses, transactions.incomes]}
      options={chartOptions}
    />
  );
}

export default TotalPerType;
