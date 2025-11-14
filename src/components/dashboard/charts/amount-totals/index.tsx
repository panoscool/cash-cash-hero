"use client";

import { useStatistics } from "@/hooks/use-service";
import type { TPeriod } from "@/lib/types/common";
import type { TGroup } from "@/lib/types/group";
import LineCountChart from "./amount-area-chart";
import AmountLineChart from "./count-area-chart";

type Props = {
  group: TGroup;
  filters: {
    group_id: string;
    from: string;
    to: string;
    period: TPeriod;
  };
};

export default function AmountAndCount({ filters, group }: Props) {
  const { data } = useStatistics(
    {
      group_id: filters.group_id,
      from: filters.from,
      to: filters.to,
      period: filters.period,
      chart: "amount_count",
    },
    {
      suspense: true,
    },
  );

  return (
    <div>
      <LineCountChart data={data} group={group} />
      <AmountLineChart data={data} group={group} />
    </div>
  );
}
