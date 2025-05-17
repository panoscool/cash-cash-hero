import dayjs from "dayjs";
import { Split, TSettlement, TSettlementExtended } from "../types/settlements";
import { FullUser } from "../auth/current-user";

export function isPeriodSettled(settlements: TSettlement[] = [], period: string | null): boolean {
  const found = settlements.find((s) => dayjs(s.period).isSame(period, "month"));
  return found ? found.members.every((member) => member.settled) : false;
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

export const getSplitShares = (splits: Split[]) => {
  const receivers = splits.filter((split) => split.amount > 0); // The users should receive money
  const payers = splits.filter((split) => split.amount < 0); // The users should pay money

  return { receivers, payers };
};
