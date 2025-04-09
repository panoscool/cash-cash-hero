"use server";

import { getCurrentUser } from "@/lib/auth/current-user";
import { CategorySchema, CategorySchemaType } from "@/lib/schema/category";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import * as CategoryServices from "@/server/services/category";
import { revalidatePath } from "next/cache";

export async function createCategoryAction(values: CategorySchemaType) {
  const validatedFields = CategorySchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields" };
  }

  const user = await getCurrentUser();

  if (!user) {
    throw unauthorizedError();
  }

  try {
    await CategoryServices.createCategory(user.id, validatedFields.data);

    revalidatePath("/settings");

    return { success: "Category created successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}

export async function updateCategoryAction(id: string, values: CategorySchemaType) {
  const validatedFields = CategorySchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields" };
  }

  const user = await getCurrentUser();

  if (!user) {
    throw unauthorizedError();
  }

  try {
    await CategoryServices.updateCategory(user.id, id, validatedFields.data);

    revalidatePath("/settings");

    return { success: "Category updated successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}

export async function deleteCategoryAction(id: string) {
  const user = await getCurrentUser();

  if (!user) {
    throw unauthorizedError();
  }

  try {
    await CategoryServices.deleteCategory(user.id, id);

    revalidatePath("/settings");

    return { success: "Category deleted successfully" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}
