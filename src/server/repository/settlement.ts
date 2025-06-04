import SettlementModel from "@/server/models/settlement";
import {
  SettlementWithoutId,
  TSettlement,
  TSettlementCreate,
  TSettlementMember,
} from "@/lib/types/settlements";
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

  return await SettlementModel.findOne(query).lean();
}

export async function getByGroupIdAndYear(groupId: string, period?: string) {
  await dbConnect();

  const query: FilterQuery<TSettlement> = {
    group_id: { $eq: groupId },
    ...(period && { period: { $regex: new RegExp(`^${period.replace(/-.*/, "")}`) } }),
  };

  return await SettlementModel.find(query).sort({ period: -1 }).lean();
}

export async function updateById(
  id: string,
  period: string,
  member: TSettlementMember,
  updatedBy: string
) {
  await dbConnect();

  return await SettlementModel.updateOne(
    {
      _id: id,
      period,
      members: {
        $elemMatch: {
          from: member.from,
          to: member.to,
        },
      },
    },
    {
      $set: {
        "members.$.amount": member.amount,
        "members.$.settled": member.settled,
        updated_by: updatedBy,
      },
    }
  );
}

export async function updateMembersByIds(
  id: string,
  memberIds: string[],
  settled: boolean,
  updatedBy: string
) {
  await dbConnect();

  return await SettlementModel.updateOne(
    { _id: id },
    {
      $set: {
        "members.$[elem].settled": settled,
        updated_by: updatedBy,
      },
    },
    {
      arrayFilters: [{ "elem._id": { $in: memberIds } }],
    }
  );
}

export async function updateAllByGroupIdAndPeriod(
  groupId: string,
  period: string,
  members: SettlementWithoutId[]
) {
  await dbConnect();

  return await SettlementModel.updateOne(
    { group_id: groupId, period },
    {
      $set: { members },
      $setOnInsert: {
        group_id: groupId,
        period,
      },
    },
    { upsert: true }
  );
}

export async function deleteByGroupId(groupId: string) {
  await dbConnect();
  return await SettlementModel.deleteMany({ group_id: { $eq: groupId } });
}

export async function deleteAllByGroupId(groupIds: string[]) {
  await dbConnect();
  return await SettlementModel.deleteMany({ group_id: { $in: groupIds } });
}
