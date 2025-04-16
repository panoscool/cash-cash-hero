import { getExpensesSplitAnalysis } from "@/server/services/dashboard";
import SplitBarChart from "./split-bar-chart";

type Props = {
  currency?: string;
  filters: {
    groupId: string;
    from: string;
    to: string;
  };
};

export default async function UserTotals({ filters, currency }: Props) {
  const data = await getExpensesSplitAnalysis(filters.groupId, {
    from: filters.from,
    to: filters.to,
  });

  return (
    <div>
      <SplitBarChart data={data} currency={currency} />
    </div>
  );
}
