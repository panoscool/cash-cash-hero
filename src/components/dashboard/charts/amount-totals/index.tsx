import { TPeriod } from "@/lib/types/common";
import { getTransactionCountsPerPeriod } from "@/server/services/dashboard";
import LineCountChart from "./amount-area-chart";
import AmountLineChart from "./count-area-chart";

type Props = {
  filters: {
    groupId: string;
    from: string;
    to: string;
    period: TPeriod;
  };
};

export default async function AmountAndCount({ filters }: Props) {
  const data = await getTransactionCountsPerPeriod(
    filters.groupId,
    { from: filters.from, to: filters.to },
    filters.period
  );

  return (
    <div>
      <AmountLineChart data={data} />
      <LineCountChart data={data} />
    </div>
  );
}
