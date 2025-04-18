import dayjs from "dayjs";
import { TSettlement } from "../types/settlements";

export function isPeriodSettled(settlements: TSettlement[], period: string | null): boolean {
  return settlements?.find((s) => dayjs(s.period).isSame(period, "month"))?.settled ?? false;
}
