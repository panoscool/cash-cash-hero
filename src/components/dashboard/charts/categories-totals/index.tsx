"use client";

import { useStatistics } from "@/hooks/use-service";
import type { TGroup } from "@/lib/types/group";
import CategoryBarChart from "./category-bar-chart";

type Props = {
  group?: TGroup;
  filters: {
    group_id: string;
    from: string;
    to: string;
  };
};

export default function CategoryTotals({ filters, group }: Props) {
  const { data } = useStatistics(
    {
      group_id: filters.group_id,
      from: filters.from,
      to: filters.to,
      chart: "categories",
    },
    {
      suspense: true,
    },
  );

  return (
    <div>
      <CategoryBarChart data={data} group={group} />
    </div>
  );
}
