import dbConnect from "@/config/db-connect";
import BudgetModel, { IBudget } from "@/server/models/budget";

export async function listByGroupAndYear(groupId: string, year: string) {
  await dbConnect();
  return await BudgetModel.find({
    group_id: { $eq: groupId },
    period: { $regex: `^${year}-` },
  }).sort({ period: 1 });
}

export async function upsert(groupId: string, period: string, amount: number): Promise<IBudget> {
  await dbConnect();
  const doc = await BudgetModel.findOneAndUpdate(
    { group_id: groupId, period },
    { $set: { amount } },
    { upsert: true, new: true }
  );
  // doc is non-null because new:true with upsert
  return doc!;
}
