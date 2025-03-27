import "server-only";

import { mapCategoryForResponse } from "@/lib/utils/mappers";
import * as Repository from "../repository/category";
import { CategorySchemaType } from "@/lib/schema/category";

export async function getCategories(userId: string | undefined, type?: string) {
  if (!userId) return [];

  try {
    const data = await Repository.getAll(userId, type);

    return data.map(mapCategoryForResponse);
  } catch (error) {
    console.error("getCategories", error);
  }
}

export async function getCategory(id: string) {
  try {
    const data = await Repository.getById(id);

    if (!data) return null;

    return mapCategoryForResponse(data);
  } catch (error) {
    console.error("getCategory", error);
  }
}

export async function createCategory(userId: string, category: CategorySchemaType) {
  if (!userId) return { error: "User not found" };

  try {
    const data = await Repository.create({ ...category, user_id: userId });

    return mapCategoryForResponse(data);
  } catch (error) {
    console.error("createCategory", error);
  }
}

export async function updateCategory(id: string, category: CategorySchemaType) {
  try {
    const data = await Repository.updateById(id, category);

    if (!data) return null;

    return mapCategoryForResponse(data);
  } catch (error) {
    console.error("updateCategory", error);
  }
}

export async function deleteCategory(id: string) {
  try {
    await Repository.removeById(id);
  } catch (error) {
    console.error("deleteCategory", error);
  }
}
