import crypto from "crypto";
import { FilterQuery } from "mongoose";
import CategoryModel, { ICategory } from "@/server/models/category";
import { CategorySchemaType } from "@/lib/schema/category";
import { TWithUserId } from "@/lib/types/common";
import dbConnect from "@/config/db-connect";

function GET_BY_ID(id: string) {
  return { _id: { $eq: id } };
}

export async function create(category: TWithUserId<CategorySchemaType>): Promise<ICategory> {
  await dbConnect();
  return await CategoryModel.create({
    _id: crypto.randomUUID(),
    user_id: category.user_id,
    name: category.name,
    type: category.type,
    icon: category.icon,
  });
}

export async function updateById(
  id: string,
  category: Partial<CategorySchemaType>
): Promise<ICategory | null> {
  await dbConnect();
  return await CategoryModel.findOneAndUpdate(GET_BY_ID(id), category);
}

export async function removeById(id: string): Promise<ICategory | null> {
  await dbConnect();
  return await CategoryModel.findOneAndDelete(GET_BY_ID(id));
}

export async function getById(id: string): Promise<ICategory | null> {
  await dbConnect();
  return await CategoryModel.findOne(GET_BY_ID(id));
}

export async function getAll(userId: string, type?: string): Promise<ICategory[]> {
  await dbConnect();
  const query: FilterQuery<ICategory> = { user_id: { $eq: userId } };

  if (type && type !== "all") {
    query.type = { $eq: type };
  }

  return await CategoryModel.find(query);
}
