"use client";

import { useQs } from "@/hooks/use-qs";
import { useTransactionsStats } from "@/hooks/use-service";
import { TTransactionTotalPerType } from "@/lib/types/transaction";
import { formatCurrency } from "@/lib/utils/format-number";
import { getColorMode } from "@/lib/utils/colors";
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
  const { data: transactions = [] } = useTransactionsStats<TTransactionTotalPerType[]>({
    ...query,
    group_id: groupId,
    view: "per_type",
  });

  const labels = transactions.flatMap((item) => Object.keys(item).map(capitalizeFirstLetter));
  const series = transactions.flatMap(({ expenses, incomes }) => [expenses, incomes]);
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
              formatter: function () {
                // const val = w.globals.seriesTotals.reduce((a: number, b: number) => a + b, 0);
                return formatCurrency(hasIncome ? balance : expenses, currency);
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

  return <Chart type="donut" height={"255px"} series={series} options={chartOptions} />;
}

export default TotalPerType;
