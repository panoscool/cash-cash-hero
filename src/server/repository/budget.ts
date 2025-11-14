import dbConnect from "@/config/db-connect";
import type { TDateRange } from "@/lib/types/common";
import BudgetModel from "@/server/models/budget";

export async function create(groupId: string, period: string, amount: number) {
  await dbConnect();
  return await BudgetModel.create({ group_id: groupId, period, amount });
}

export async function updateById(id: string, period: string, amount: number) {
  await dbConnect();
  return await BudgetModel.updateOne(
    { _id: { $eq: id } },
    { $set: { period, amount } },
  );
}

export async function deleteById(id: string) {
  await dbConnect();
  return await BudgetModel.deleteOne({ _id: { $eq: id } });
}

export async function getById(id: string) {
  await dbConnect();
  return await BudgetModel.findOne({ _id: { $eq: id } });
}

export async function getByGroupAndPeriod(groupId: string, period: string) {
  await dbConnect();
  return await BudgetModel.find({
    group_id: { $eq: groupId },
    period: { $eq: period },
  });
}

export async function getByGroupAndYear(groupId: string, period: string) {
  await dbConnect();
  return await BudgetModel.find({
    group_id: { $eq: groupId },
    period: { $regex: new RegExp(`^${period?.replace(/-.*/, "")}`) },
  }).sort({ period: 1 });
}

// TODO: probably this is not required
export async function getByGroupAndPeriodRange(
  groupId: string,
  date: TDateRange,
) {
  await dbConnect();
  const result = await BudgetModel.aggregate([
    {
      $match: { group_id: groupId, period: { $gte: date.from, $lte: date.to } },
    },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);

  return result[0]?.total ?? 0;
}
