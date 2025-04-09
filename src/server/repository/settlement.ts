import SettlementModel from "@/server/models/settlement";
import { TSettlementCreate, TSettlementUpdate } from "@/lib/types/settlements";
import dbConnect from "@/config/db-connect";

export async function create(data: TSettlementCreate) {
  await dbConnect();
  return await SettlementModel.create({
    group_id: data.group_id,
    year: data.year,
    periods: data.periods,
    created_by: data.created_by,
    updated_by: null,
  });
}

export async function update(data: TSettlementUpdate) {
  await dbConnect();
  return await SettlementModel.findOneAndUpdate(
    {
      group_id: { $eq: data.group_id },
      year: { $eq: data.year },
      "periods.period": { $eq: data.period }, // Check if the period already exists
    },
    {
      $set: {
        "periods.$.is_settled": data.is_settled, // Update the `is_settled` field for the existing period
        updated_by: data.updated_by,
      },
    },
    {
      new: true,
    }
  );
}

export async function getByGroupIdAndYear(groupId: string, year: string) {
  await dbConnect();
  return await SettlementModel.findOne({
    group_id: { $eq: groupId },
    year: { $eq: year },
  });
}

export async function getByGroupIdAndPeriod(groupId: string, year: string, period: string) {
  await dbConnect();
  return await SettlementModel.findOne({
    group_id: { $eq: groupId },
    year: { $eq: year },
    "periods.period": { $eq: period },
  });
}
