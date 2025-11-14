import dayjs from "dayjs";
import type { FullUser } from "@/lib/types/user";
import type { ISettlement } from "@/server/models/settlement";
import type { TSettlement, TSettlementExtended } from "../types/settlements";

export const mapSettlementsForResponse = (
  settlement: ISettlement,
): TSettlement => ({
  id: settlement._id,
  group_id: settlement.group_id,
  period: settlement.period,
  created_at: settlement.created_at.toISOString(),
  updated_at: settlement.updated_at?.toISOString(),
  created_by: settlement.created_by,
  updated_by: settlement.updated_by,
  members: settlement.members.map((member) => ({
    id: member._id,
    from: member.from,
    to: member.to,
    amount: member.amount,
    settled: member.settled,
  })),
});

export function isPeriodSettled(
  settlements: TSettlement[] = [],
  period: string | null,
): boolean {
  const found = settlements.find((s) =>
    dayjs(s.period).isSame(period, "month"),
  );
  return found ? found.members.every((member) => member.settled) : false;
}

export function areMembersSettled(members: TSettlementExtended["members"]) {
  return members.every((member) => member.settled);
}

export function mapUserNameToSettlements(
  settlements: TSettlement[],
  users: FullUser[],
): TSettlementExtended[] {
  const userMap = new Map(users.map((u) => [u.id, u]));

  return settlements.map((settlement) => ({
    ...settlement,
    members: settlement.members.map((m) => {
      const from = userMap.get(m.from)!;
      const to = userMap.get(m.to)!;

      return {
        ...m,
        from_user: {
          user_id: from?.id,
          name: from?.name,
          picture: from?.picture,
          email: from?.email,
        },
        to_user: {
          user_id: to?.id,
          name: to?.name,
          picture: to?.picture,
          email: to?.email,
        },
      };
    }),
  }));
}
