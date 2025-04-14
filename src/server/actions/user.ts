"use server";

import { comparePasswords, hashPassword } from "@/lib/auth/core/crypto-utils";
import { getCurrentUser } from "@/lib/auth/current-user";
import { PasswordSchema, PasswordSchemaType, UserSchema, UserSchemaType } from "@/lib/schema/user";
import { handleError } from "@/lib/utils/errors/handle-error";
import { unauthorizedError } from "@/lib/utils/errors/type-error";
import * as UserServices from "@/server/services/user";

export async function updateUserNameAction(values: UserSchemaType) {
  try {
    const { success, data } = UserSchema.safeParse(values);

    if (!success) {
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

    await UserServices.updateUser(user.id, { name: data.name });

    return { success: "User information updated" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}

export async function updateUserPasswordAction(values: PasswordSchemaType) {
  try {
    const { success, data } = PasswordSchema.safeParse(values);

    if (!success) {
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

    if (!(data.password && data.newPassword && dbUser.password)) {
      return { error: "Invalid fields" };
    }

    const passwordMatch = await comparePasswords(data.password, dbUser.password);

    if (!passwordMatch) {
      return { error: "Invalid password" };
    }

    const hashedPassword = await hashPassword(data.newPassword);

    await UserServices.updateUser(user.id, { password: hashedPassword });

    return { success: "User information updated" };
  } catch (err) {
    const { error } = handleError(err);
    return { error: error.message, status: error.status };
  }
}
