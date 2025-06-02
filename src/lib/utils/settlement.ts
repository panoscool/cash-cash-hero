import dayjs from "dayjs";
import { FullUser } from "../auth/current-user";
import { TSettlement, TSettlementExtended } from "../types/settlements";

export function isPeriodSettled(settlements: TSettlement[] = [], period: string | null): boolean {
  const found = settlements.find((s) => dayjs(s.period).isSame(period, "month"));
  return found ? found.members.every((member) => member.settled) : false;
}

export function areMembersSettled(members: TSettlementExtended["members"]) {
  return members.every((member) => member.settled);
}

export function mapUserNameToSettlements(
  settlements: TSettlement[],
  users: FullUser[]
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
