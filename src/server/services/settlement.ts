import "server-only";

import * as Repository from "../repository/settlement";
import { TSettlementCreate, TSettlementUpdate } from "@/lib/types/settlements";

export async function getSettlements(groupId: string, year: string) {
  try {
    return await Repository.getByGroupIdAndYear(groupId, year);
  } catch (error) {
    console.error("getSettlements", error);
    throw error;
  }
}

export async function getSettlement(groupId: string, year: string, period: string) {
  try {
    return await Repository.getByGroupIdAndPeriod(groupId, year, period);
  } catch (error) {
    console.error("getSettlement", error);
    throw error;
  }
}

export async function createSettlement(data: TSettlementCreate) {
  try {
    return await Repository.create(data);
  } catch (error) {
    console.error("createSettlement", error);
    throw error;
  }
}

export async function updateSettlement(data: TSettlementUpdate) {
  try {
    return await Repository.update(data);
  } catch (error) {
    console.error("updateSettlement", error);
    throw error;
  }
}
