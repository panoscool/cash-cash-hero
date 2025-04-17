import { getTotalAmountPerCategory } from "@/server/services/dashboard";
import CategoryPieChart from "./category-pie-chart";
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

  const groupType = data[0]?.group_type;

  return (
    <div>
      {groupType === "shared" ? (
        <CategoryPieChart data={data} currency={currency} />
      ) : (
        <CategoryBarChart data={data} currency={currency} />
      )}
    </div>
  );
}
