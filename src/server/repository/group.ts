import crypto from "crypto";
import GroupModel, { IGroup, IMember } from "@/server/models/group";
import { GroupSchemaType } from "@/lib/schema/group";
import { TWithUserId } from "@/lib/types/common";
import dbConnect from "@/config/db-connect";

function GET_BY_ID(id: string) {
  return { _id: { $eq: id } };
}

export async function create(group: TWithUserId<GroupSchemaType>): Promise<IGroup> {
  await dbConnect();
  return await GroupModel.create({
    _id: crypto.randomUUID(),
    user_id: group.user_id,
    type: group.type,
    name: group.name,
    currency: group.currency,
    description: group.description,
    is_active: group.is_active,
    members: group.members,
  });
}

export async function updateById(id: string, group: GroupSchemaType): Promise<IGroup | null> {
  await dbConnect();
  return await GroupModel.findOneAndUpdate(GET_BY_ID(id), group);
}

export async function removeById(id: string): Promise<IGroup | null> {
  await dbConnect();
  return await GroupModel.findOneAndDelete(GET_BY_ID(id));
}

export async function getById(id: string): Promise<IGroup | null> {
  await dbConnect();
  return await GroupModel.findOne(GET_BY_ID(id));
}

export async function getAll(userId: string): Promise<IGroup[]> {
  await dbConnect();
  return await GroupModel.find({
    $or: [
      { user_id: { $eq: userId } },
      {
        $and: [{ members: { $elemMatch: { user_id: userId } } }, { type: { $eq: "shared" } }],
      },
    ],
  });
}

export async function addOrUpdateMembers(id: string, members: IMember[]) {
  await dbConnect();
  return await GroupModel.findOneAndUpdate(
    GET_BY_ID(id),
    { $set: { members: members } },
    { new: true }
  );
}
