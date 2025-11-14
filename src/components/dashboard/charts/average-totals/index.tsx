"use client";

import { useStatistics } from "@/hooks/use-service";
import type { TPeriod } from "@/lib/types/common";
import type { TGroup } from "@/lib/types/group";
import AverageLineChart from "./average-area-chart";

type Props = {
  group?: TGroup;
  filters: {
    group_id: string;
    from: string;
    to: string;
    period: TPeriod;
  };
};

export default function AverageCount({ filters, group }: Props) {
  const { data } = useStatistics(
    {
      group_id: filters.group_id,
      from: filters.from,
      to: filters.to,
      period: filters.period,
      chart: "average",
    },
    {
      suspense: true,
    },
  );

  return (
    <div>
      <AverageLineChart data={data} group={group} />
    </div>
  );
}
