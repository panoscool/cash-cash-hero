import "server-only";

import * as Repository from "../repository/category";
import { CategorySchemaType } from "@/lib/schema/category";
import { forbiddenError, notFoundError } from "@/lib/utils/errors/type-error";
import { hasAccess } from "@/lib/utils/user";
import { DEFAULT_CATEGORIES } from "@/constants";

export async function getCategories(userId: string, type?: string) {
  return await Repository.getAllByUserId(userId, type);
}

export async function getCategory(userId: string, id: string) {
  const data = await Repository.getById(id);

  if (!data) {
    throw notFoundError("Category not found");
  }
  if (!hasAccess(userId, [data.user_id])) {
    throw forbiddenError("You are not allowed to update this category");
  }

  return data;
}

export async function createCategory(userId: string, category: CategorySchemaType) {
  return await Repository.create({ ...category, user_id: userId });
}

export async function updateCategory(userId: string, id: string, category: CategorySchemaType) {
  const foundCategory = await Repository.getById(id);

  if (!foundCategory) {
    throw notFoundError("Category not found");
  }

  if (!hasAccess(userId, [foundCategory.user_id])) {
    throw forbiddenError("You are not allowed to update this category");
  }

  return await Repository.updateById(id, category);
}

export async function deleteCategory(userId: string, id: string) {
  const foundCategory = await Repository.getById(id);

  if (!foundCategory) {
    throw notFoundError("Category not found");
  }
  if (!hasAccess(userId, [foundCategory.user_id])) {
    throw forbiddenError("You are not allowed to delete this category");
  }

  return await Repository.deleteById(id);
}

export async function createDefaultCategories(userId: string) {
  const existing = await Repository.getAllByUserId(userId);

  if (existing && existing.length > 0) return;

  const categories = DEFAULT_CATEGORIES.map((cat) => ({
    ...cat,
    user_id: userId,
  }));

  return await Repository.createDefaultCategories(categories);
}

export async function deleteCategoriesByUserId(userId: string) {
  const categories = await Repository.getAllByUserId(userId);

  for (const category of categories) {
    if (!hasAccess(userId, [category.user_id])) {
      throw forbiddenError("You are not allowed to delete these categories");
    }
  }

  return await Repository.deleteCategoriesByUserId(userId);
}
