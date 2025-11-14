"use client";

import { useStatistics } from "@/hooks/use-service";
import type { TPeriod } from "@/lib/types/common";
import type { TGroup } from "@/lib/types/group";
import MultiGroupChart from "./multi-group-line-chart";

type Props = {
  group?: TGroup;
  filters: {
    group_id: string;
    from: string;
    to: string;
    period: TPeriod;
  };
};

export default function MultiGroup({ filters, group }: Props) {
  const { data } = useStatistics(
    {
      group_id: filters.group_id,
      from: filters.from,
      to: filters.to,
      period: filters.period,
      chart: "multi_group",
    },
    {
      suspense: true,
    },
  );

  return (
    <div>
      <MultiGroupChart data={data} group={group} />
    </div>
  );
}
