"use client";

import { TPeriod } from "@/lib/types/common";
import MultiGroupChart from "./multi-group-line-chart";
import { TGroup } from "@/lib/types/group";
import { useStatistics } from "@/hooks/use-service";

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
    }
  );

  return (
    <div>
      <MultiGroupChart data={data} group={group} />
    </div>
  );
}
