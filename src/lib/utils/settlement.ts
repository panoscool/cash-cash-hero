import dayjs from "dayjs";
import { TSettlement, TSettlementExtended } from "../types/settlements";
import { FullUser } from "../auth/current-user";

export function isPeriodSettled(settlements: TSettlement[] = [], period: string | null): boolean {
  const found = settlements.find((s) => dayjs(s.period).isSame(period, "month"));
  return found ? found.members.every((member) => member.settled) : false;
}

export const mapUserNameToSettlements = (
  settlements: TSettlement[] = [],
  users: FullUser[]
): TSettlementExtended[] => {
  const userMap = new Map(users.map((user) => [user.id, user]));

  return settlements.map((settlement) => ({
    ...settlement,
    members: settlement.members.map((member) => ({
      ...member,
      name: userMap.get(member.user_id)?.name || "Unknown",
      picture: userMap.get(member.user_id)?.picture || null,
      email: userMap.get(member.user_id)?.email || "",
    })),
  }));
};
