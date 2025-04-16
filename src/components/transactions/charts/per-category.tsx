"use client";

import { useQs } from "@/hooks/use-qs";
import { useTransactionsStats } from "@/hooks/use-service";
import { TTransactionCategoryTotal } from "@/lib/types/transaction";
import { formatCurrency } from "@/lib/utils/format-number";
import { getColorMode } from "@/lib/utils/get-color-mode";
import { stringToColorHEX } from "@/lib/utils/string-to-color";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";
import { useColorScheme } from "@mui/material";
import { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";

type Props = {
  groupId?: string;
  currency?: string;
};

function TotalPerCategory({ groupId, currency }: Props) {
  const { query } = useQs();
  const { mode, systemMode } = useColorScheme();
  const { data: transactions = [] } = useTransactionsStats<TTransactionCategoryTotal[]>({
    ...query,
    group_id: groupId,
    view: "per_category",
  });

  const series = [
    {
      name: "Amount",
      data: transactions.map((transaction) => transaction.total),
    },
  ];

  const options: ApexOptions = {
    labels: transactions.map((transaction) => capitalizeFirstLetter(transaction.category.name)),
    theme: {
      mode: getColorMode(mode, systemMode),
    },
    chart: {
      background: "var(--background)",
      foreColor: "var(--text-primary)",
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
    stroke: {
      show: true,
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: false,
    },
    colors: transactions.map((transaction) => stringToColorHEX(transaction.category.name)),
    plotOptions: {
      bar: {
        columnWidth: "90%",
        barHeight: "100%",
        distributed: true,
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
    xaxis: {
      labels: {
        show: true,
      },
      axisBorder: {
        show: true,
      },
      axisTicks: {
        show: false,
      },
    },
    noData: {
      text: "No data available",
    },
  };

  return <Chart type="bar" height="240px" series={series} options={options} />;
}

export default TotalPerCategory;
