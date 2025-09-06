"use client";

import { useQS } from "@/hooks/use-qs";
import { useTransactionsStats } from "@/hooks/use-service";
import { TTransactionDailyTotal } from "@/lib/types/transaction";
import { formatCurrency } from "@/lib/utils/format-number";
import { getColorMode } from "@/lib/utils/colors";
import { useColorScheme } from "@mui/material";
import { ApexOptions } from "apexcharts";
import dayjs from "dayjs";
import { TGroup } from "@/lib/types/group";
import { generateSeries } from "@/lib/utils/charts";
import dynamic from "next/dynamic";

const DynamicChart = dynamic(() => import("react-apexcharts"), { ssr: false });

function TotalPerDay({ group }: { group: TGroup }) {
  const { query } = useQS();
  const { mode, systemMode } = useColorScheme();
  const { data: transactions = [] } = useTransactionsStats<TTransactionDailyTotal[]>(
    {
      ...query,
      group_id: group?.id,
      view: "per_day",
    },
    { suspense: true }
  );

  const series = generateSeries(transactions, group?.features, ["expenses", "incomes"]);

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
          return formatCurrency(val, group?.currency);
        },
      },
    },
    noData: {
      text: "No data available",
    },
  };

  return <DynamicChart type="area" height="240px" series={series} options={options} />;
}

export default TotalPerDay;
