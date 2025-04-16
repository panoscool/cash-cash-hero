import { TPeriod } from "@/lib/types/common";
import { getTransactionsAverage } from "@/server/services/dashboard";
import AverageLineChart from "./average-area-chart";

type Props = {
  currency?: string;
  filters: {
    groupId: string;
    from: string;
    to: string;
    period: TPeriod;
  };
};

export default async function AverageCount({ filters, currency }: Props) {
  const data = await getTransactionsAverage(
    filters.groupId,
    { from: filters.from, to: filters.to },
    filters.period
  );

  return (
    <div>
      <AverageLineChart data={data} currency={currency} />
    </div>
  );
}
