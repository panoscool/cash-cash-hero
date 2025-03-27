"use server";

import { getCurrentUser } from "@/lib/auth/current-user";
import { CategorySchema, CategorySchemaType } from "@/lib/schema/category";
import * as CategoryServices from "@/server/services/category";
import { revalidatePath } from "next/cache";

export async function createCategoryAction(values: CategorySchemaType) {
  try {
    const validatedFields = CategorySchema.safeParse(values);

    if (!validatedFields.success) {
      return { error: "Invalid fields" };
    }

    const user = await getCurrentUser();

    if (!user) {
      return { error: "User not found" };
    }

    await CategoryServices.createCategory(user.id, validatedFields.data);

    revalidatePath("/settings");

    return { success: "Category created successfully" };
  } catch (error) {
    throw error;
  }
}

export async function updateCategoryAction(id: string, values: CategorySchemaType) {
  try {
    const validatedFields = CategorySchema.safeParse(values);

    if (!validatedFields.success) {
      return { error: "Invalid fields" };
    }

    const user = await getCurrentUser();

    if (!user) {
      return { error: "User not found" };
    }

    const category = await CategoryServices.getCategory(id);

    if (!category) {
      return { error: "Category not found" };
    }

    if (category.user_id !== user.id) {
      return { error: "You are not allowed to update this category" };
    }

    await CategoryServices.updateCategory(id, validatedFields.data);

    revalidatePath("/settings");

    return { success: "Category updated successfully" };
  } catch (error) {
    throw error;
  }
}

export async function deleteCategoryAction(id: string) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return { error: "User not found" };
    }

    const category = await CategoryServices.getCategory(id);

    if (!category) {
      return { error: "Category not found" };
    }

    if (category.user_id !== user.id) {
      return { error: "You are not allowed to delete this category" };
    }

    await CategoryServices.deleteCategory(id);

    revalidatePath("/settings");

    return { success: "Category deleted successfully" };
  } catch (error) {
    throw error;
  }
}
