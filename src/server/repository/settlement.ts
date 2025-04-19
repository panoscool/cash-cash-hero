import SettlementModel from "@/server/models/settlement";
import { TSettlement, TSettlementCreate, TSettlementUpdate } from "@/lib/types/settlements";
import dbConnect from "@/config/db-connect";
import { FilterQuery } from "mongoose";

export async function create(data: TSettlementCreate) {
  await dbConnect();
  return await SettlementModel.create({
    group_id: data.group_id,
    period: data.period,
    settled: data.settled,
    created_by: data.created_by,
  });
}

export async function updateById(id: string, data: TSettlementUpdate) {
  await dbConnect();
  return await SettlementModel.updateOne({ _id: { $eq: id } }, { $set: data });
}

export async function getById(id: string) {
  await dbConnect();
  return await SettlementModel.findOne({ _id: { $eq: id } });
}

export async function getByGroupIdAndPeriod(groupId: string, period: string) {
  await dbConnect();

  const query: FilterQuery<TSettlement> = {
    group_id: { $eq: groupId },
    period: { $eq: period },
  };

  return await SettlementModel.findOne(query);
}

export async function getByGroupIdAndYear(groupId: string, period?: string) {
  await dbConnect();

  const query: FilterQuery<TSettlement> = {
    group_id: { $eq: groupId },
    ...(period && { period: { $regex: new RegExp(`^${period.replace(/-.*/, "")}`) } }),
  };

  return await SettlementModel.find(query).sort({ period: -1 });
}
