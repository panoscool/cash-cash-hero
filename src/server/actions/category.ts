"use server";

import { getCurrentUser } from "@/lib/auth/current-user";
import { CategorySchema, CategorySchemaType } from "@/lib/schema/category";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import * as CategoryServices from "@/server/services/category";
import { revalidatePath } from "next/cache";

export async function createCategoryAction(values: CategorySchemaType) {
  const { success, data } = CategorySchema.safeParse(values);

  if (!success) {
    return { error: "Invalid fields" };
  }

  const user = await getCurrentUser();

  try {
    if (!user) {
      throw unauthorizedError();
    }

    await CategoryServices.createCategory(user.id, data);

    revalidatePath("/settings");

    return { success: "Category created successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}

export async function updateCategoryAction(id: string, values: CategorySchemaType) {
  const { success, data } = CategorySchema.safeParse(values);

  if (!success) {
    return { error: "Invalid fields" };
  }

  const user = await getCurrentUser();

  try {
    if (!user) {
      throw unauthorizedError();
    }

    await CategoryServices.updateCategory(user.id, id, data);

    revalidatePath("/settings");

    return { success: "Category updated successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}

export async function deleteCategoryAction(id: string) {
  if (!id) {
    return { error: "Category ID is required" };
  }

  const user = await getCurrentUser();

  try {
    if (!user) {
      throw unauthorizedError();
    }

    await CategoryServices.deleteCategory(user.id, id);

    revalidatePath("/settings");

    return { success: "Category deleted successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}
