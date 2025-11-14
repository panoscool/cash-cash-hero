import type { ClientSession } from "mongoose";
import dbConnect from "@/config/db-connect";
import type { GroupSchemaType } from "@/lib/schema/group";
import type { TWithUserId } from "@/lib/types/common";
import { flattenObject } from "@/lib/utils/flatten-object";
import GroupModel, { type IGroup, type IMember } from "@/server/models/group";

function GET_BY_ID(id: string) {
  return { _id: { $eq: id } };
}

export async function create(group: TWithUserId<GroupSchemaType>) {
  await dbConnect();
  return await GroupModel.create({
    user_id: group.user_id,
    type: group.type,
    name: group.name,
    currency: group.currency,
    description: group.description,
    features: group.features,
    active: group.active,
  });
}

export async function updateById(id: string, group: GroupSchemaType) {
  await dbConnect();
  return await GroupModel.updateOne(GET_BY_ID(id), {
    $set: flattenObject(group),
  });
}

export async function deleteById(id: string) {
  await dbConnect();
  return await GroupModel.deleteOne(GET_BY_ID(id));
}

export async function getById(id: string) {
  await dbConnect();
  return await GroupModel.findOne(GET_BY_ID(id));
}

export async function getAllByUserId(userId: string, active?: boolean) {
  await dbConnect();
  return await GroupModel.find({
    $or: [
      { user_id: { $eq: userId } },
      {
        $and: [
          { members: { $elemMatch: { user_id: userId } } },
          { type: { $eq: "shared" } },
        ],
      },
    ],
    ...(active !== undefined ? { active } : {}),
  });
}

export async function addOrUpdateMembers(id: string, members: IMember[]) {
  await dbConnect();
  return await GroupModel.updateOne(GET_BY_ID(id), {
    $set: { members: members },
  });
}

export async function createDefaultGroup(group: Partial<IGroup>) {
  await dbConnect();
  return await GroupModel.create(group);
}

export async function deleteAllByUserId(
  userId: string,
  session: ClientSession,
) {
  await dbConnect();
  return await GroupModel.deleteMany({ user_id: { $eq: userId } }, { session });
}
