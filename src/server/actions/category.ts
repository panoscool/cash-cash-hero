"use server";

import { getCurrentUser } from "@/lib/auth/current-user";
import { requireUser } from "@/lib/data/require-user";
import { CategorySchema, CategorySchemaType } from "@/lib/schema/category";
import { ServerActionResponse } from "@/lib/types/common";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import * as CategoryServices from "@/server/services/category";
import { revalidatePath } from "next/cache";

export async function createCategoryAction(
  values: CategorySchemaType
): Promise<ServerActionResponse> {
  const { success, data } = CategorySchema.safeParse(values);

  if (!success) {
    return { status: "ERROR", message: "Invalid fields" };
  }

  try {
    const user = await requireUser();

    await CategoryServices.createCategory(user.id, data);

    revalidatePath("/settings");

    return { status: "SUCCESS", message: "Category created successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}

export async function updateCategoryAction(
  id: string,
  values: CategorySchemaType
): Promise<ServerActionResponse> {
  const { success, data } = CategorySchema.safeParse(values);

  if (!success) {
    return { status: "ERROR", message: "Invalid fields" };
  }

  try {
    const user = await requireUser();

    await CategoryServices.updateCategory(user.id, id, data);

    revalidatePath("/settings");

    return { status: "SUCCESS", message: "Category updated successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}

export async function deleteCategoryAction(id: string): Promise<ServerActionResponse> {
  if (!id) {
    return { status: "ERROR", message: "Category ID is required" };
  }

  const user = await getCurrentUser();

  try {
    if (!user) {
      throw unauthorizedError();
    }

    await CategoryServices.deleteCategory(user.id, id);

    revalidatePath("/settings");

    return { status: "SUCCESS", message: "Category deleted successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}
