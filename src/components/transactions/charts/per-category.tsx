"use client";

import { useColorScheme } from "@mui/material";
import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { useQS } from "@/hooks/use-qs";
import { useTransactionsStats } from "@/hooks/use-service";
import type { TGroup } from "@/lib/types/group";
import type { TTransactionCategoryTotal } from "@/lib/types/transaction";
import { getColorMode, stringToColorHEX } from "@/lib/utils/colors";
import { formatCurrency } from "@/lib/utils/format-number";
import { capitalizeFirstLetter } from "@/lib/utils/text-transform";

const DynamicChart = dynamic(() => import("react-apexcharts"), { ssr: false });

function TotalPerCategory({ group }: { group: TGroup }) {
  const { query } = useQS();
  const { mode, systemMode } = useColorScheme();
  const { data: transactions = [] } = useTransactionsStats<
    TTransactionCategoryTotal[]
  >(
    {
      ...query,
      group_id: group?.id,
      view: "per_category",
    },
    { suspense: true },
  );

  const types = [...new Set(transactions.map((t) => t.type))];
  const categories = [...new Set(transactions.map((t) => t.category.name))];

  const series = types.map((type) => ({
    name: type,
    data: categories.map((cat) => {
      const match = transactions.find(
        (t) => t.type === type && t.category.name === cat,
      );
      return match ? match.total : 0;
    }),
  }));

  const options: ApexOptions = {
    labels: transactions.map((transaction) =>
      capitalizeFirstLetter(transaction.category.name),
    ),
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
    stroke: {
      show: true,
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: false,
    },
    colors: transactions.map((transaction) =>
      stringToColorHEX(transaction.category.name),
    ),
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
        formatter: (val: number) => formatCurrency(val, group?.currency),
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

  return (
    <DynamicChart type="bar" height="240px" series={series} options={options} />
  );
}

export default TotalPerCategory;
