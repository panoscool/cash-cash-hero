import dbConnect from "@/config/db-connect";
import BudgetModel from "@/server/models/budget";

export async function create(groupId: string, period: string, amount: number) {
  await dbConnect();
  return await BudgetModel.create({ group_id: groupId, period, amount });
}

export async function updateById(id: string, period: string, amount: number) {
  await dbConnect();
  return await BudgetModel.updateOne({ _id: { $eq: id } }, { $set: { period, amount } });
}

export async function deleteById(id: string) {
  await dbConnect();
  return await BudgetModel.deleteOne({ _id: { $eq: id } });
}

export async function getById(id: string) {
  await dbConnect();
  return await BudgetModel.findOne({ _id: { $eq: id } });
}

export async function getByGroupAndYear(groupId: string, period: string) {
  await dbConnect();
  return await BudgetModel.find({
    group_id: { $eq: groupId },
    period: { $regex: new RegExp(`^${period?.replace(/-.*/, "")}`) },
  }).sort({ period: 1 });
}
