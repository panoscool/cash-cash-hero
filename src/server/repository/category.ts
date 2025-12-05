import dbConnect from "@/config/db-connect";
import { CategorySchemaType } from "@/lib/schema/category";
import { TWithUserId } from "@/lib/types/common";
import { FilterQuery } from "@/lib/types/mongoose";
import CategoryModel, { ICategory } from "@/server/models/category";
import { ClientSession } from "mongoose";

function GET_BY_ID(id: string) {
  return { _id: { $eq: id } };
}

export async function create(category: TWithUserId<CategorySchemaType>) {
  await dbConnect();
  return await CategoryModel.create({
    user_id: category.user_id,
    name: category.name,
    type: category.type,
    icon: category.icon,
  });
}

export async function updateById(id: string, category: Partial<CategorySchemaType>) {
  await dbConnect();
  return await CategoryModel.updateOne(GET_BY_ID(id), { $set: category });
}

export async function deleteById(id: string) {
  await dbConnect();
  return await CategoryModel.deleteOne(GET_BY_ID(id));
}

export async function getById(id: string) {
  await dbConnect();
  return await CategoryModel.findOne(GET_BY_ID(id));
}

export async function getAllByUserId(userId: string, type?: string) {
  await dbConnect();
  const query: FilterQuery<ICategory> = { user_id: { $eq: userId } };

  if (type && type !== "all") {
    query.type = { $eq: type };
  }

  return await CategoryModel.find(query);
}

export async function createDefaultCategories(categories: { name: string; icon: string }[]) {
  await dbConnect();
  return await CategoryModel.insertMany(categories);
}

export async function deleteAllByUserId(userId: string, session: ClientSession) {
  await dbConnect();
  return await CategoryModel.deleteMany({ user_id: userId }, { session });
}
