import { getTotalAmountPerCategory } from "@/server/services/dashboard";
import CategoryBarChart from "./category-bar-chart";

type Props = {
  currency?: string;
  filters: {
    groupId: string;
    from: string;
    to: string;
  };
};

export default async function CategoryTotals({ filters, currency }: Props) {
  const data = await getTotalAmountPerCategory(filters.groupId, {
    from: filters.from,
    to: filters.to,
  });

  return (
    <div>
      <CategoryBarChart data={data} currency={currency} />
    </div>
  );
}
