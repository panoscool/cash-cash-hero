"use client";

import { useQs } from "@/hooks/use-qs";
import { useTransactionsStats } from "@/hooks/use-service";
import { TTransactionDailyTotal } from "@/lib/types/transaction";
import { formatCurrency } from "@/lib/utils/format-number";
import { getColorMode } from "@/lib/utils/get-color-mode";
import { useColorScheme } from "@mui/material";
import { ApexOptions } from "apexcharts";
import dayjs from "dayjs";
import Chart from "react-apexcharts";

type Props = {
  groupId?: string;
  currency?: string;
};

function TotalPerDay({ groupId, currency }: Props) {
  const { query } = useQs();
  const { mode, systemMode } = useColorScheme();
  const { data: transactions = [] } = useTransactionsStats<TTransactionDailyTotal[]>({
    ...query,
    group_id: groupId,
    view: "per_day",
  });

  const series = [
    {
      name: "Expenses",
      data: transactions.map((transaction) => transaction.expenses),
    },
    {
      name: "Incomes",
      data: transactions.map((transaction) => transaction.incomes),
      hidden: true,
    },
  ];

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
        formatter: function (val) {
          return dayjs(val).format("DD MMMM");
        },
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
        formatter: function (val: number) {
          return formatCurrency(val, currency);
        },
      },
    },
    noData: {
      text: "No data available",
    },
  };

  return <Chart type="area" height="240px" series={series} options={options} />;
}

export default TotalPerDay;
