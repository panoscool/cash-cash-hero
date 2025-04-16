import { TPeriod } from "@/lib/types/common";
import { getTransactionsForGroups } from "@/server/services/dashboard";
import MultiGroupChart from "./multi-group-line-chart";

type Props = {
  currency?: string;
  filters: {
    userId: string;
    from: string;
    to: string;
    period: TPeriod;
  };
};

export default async function MultiGroup({ filters, currency }: Props) {
  const data = await getTransactionsForGroups(
    filters.userId,
    {
      from: filters.from,
      to: filters.to,
    },
    filters.period
  );

  return (
    <div>
      <MultiGroupChart data={data} currency={currency} />
    </div>
  );
}
