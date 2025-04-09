"use server";

import { comparePasswords, hashPassword } from "@/lib/auth/core/crypto-utils";
import { getCurrentUser } from "@/lib/auth/current-user";
import { PasswordSchema, PasswordSchemaType, UserSchemaType } from "@/lib/schema/user";
import { TPreferences } from "@/lib/types/user";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import * as UserServices from "@/server/services/user";

export async function updateUserNameAction(values: UserSchemaType) {
  try {
    const validatedFields = PasswordSchema.safeParse(values);

    if (!validatedFields.success) {
      return { error: "Invalid fields" };
    }

    const user = await getCurrentUser();

    if (!user) {
      throw unauthorizedError();
    }

    const dbUser = await UserServices.getUserById(user.id);

    if (!dbUser) {
      return { error: "User not found" };
    }

    return { success: "User information updated" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}

export async function updateUserPasswordAction(values: PasswordSchemaType) {
  try {
    const validatedFields = PasswordSchema.safeParse(values);

    if (!validatedFields.success) {
      return { error: "Invalid fields" };
    }

    const user = await getCurrentUser();

    if (!user) {
      return { error: "User not found" };
    }

    const dbUser = await UserServices.getUserById(user.id);

    if (!dbUser) {
      return { error: "User not found" };
    }

    const formValues = validatedFields.data;

    if (formValues.password && formValues.newPassword && dbUser.password) {
      const passwordMatch = await comparePasswords(formValues.password, dbUser.password);

      if (!passwordMatch) {
        return { error: "Invalid password" };
      }

      const hashedPassword = await hashPassword(formValues.newPassword);

      console.log("hashedPassword", hashedPassword);
    }

    console.log("formValues", formValues);

    return { success: "User information updated" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}

export async function updateUserPreferencesAction(preferences: TPreferences) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return { error: "User not found" };
    }

    await UserServices.updateUserPreferences(user.id, preferences);

    return { success: "Preferences updated" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}
