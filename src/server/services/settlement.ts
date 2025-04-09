import "server-only";

import * as Repository from "../repository/settlement";
import { TSettlementCreate, TSettlementUpdate } from "@/lib/types/settlements";

export async function getSettlements(groupId: string, year: string) {
  return await Repository.getByGroupIdAndYear(groupId, year);
}

export async function getSettlement(groupId: string, year: string, period: string) {
  return await Repository.getByGroupIdAndPeriod(groupId, year, period);
}

export async function createSettlement(data: TSettlementCreate) {
  return await Repository.create(data);
}

export async function updateSettlement(data: TSettlementUpdate) {
  return await Repository.update(data);
}
