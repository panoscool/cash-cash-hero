"use client";

import { useStatistics } from "@/hooks/use-service";
import type { TGroup } from "@/lib/types/group";
import SplitBarChart from "./split-bar-chart";

type Props = {
  group?: TGroup;
  filters: {
    group_id: string;
    from: string;
    to: string;
  };
};

export default function UserTotals({ filters, group }: Props) {
  const { data } = useStatistics(
    {
      group_id: filters.group_id,
      from: filters.from,
      to: filters.to,
      chart: "split_analysis",
    },
    {
      suspense: true,
    },
  );

  return (
    <div>
      <SplitBarChart data={data} group={group} />
    </div>
  );
}
