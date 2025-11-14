"use server";

import { cookies } from "next/headers";
import { comparePasswords, hashPassword } from "@/lib/auth/core/crypto-utils";
import { removeUserSession } from "@/lib/auth/core/session/create-remove-session";
import { requireUser } from "@/lib/data/require-user";
import {
  PasswordSchema,
  type PasswordSchemaType,
  UserSchema,
  type UserSchemaType,
} from "@/lib/schema/user";
import type { ServerActionResponse } from "@/lib/types/common";
import { handleError } from "@/lib/utils/errors/handle-error";
import * as UserService from "@/server/services/user";

export async function updateUserNameAction(
  values: UserSchemaType,
): Promise<ServerActionResponse> {
  const { success, data } = UserSchema.safeParse(values);

  if (!success) {
    return { status: "ERROR", message: "Invalid fields" };
  }

  try {
    const user = await requireUser();
    const dbUser = await UserService.getUserById(user.id);

    if (!dbUser) {
      return { status: "ERROR", message: "User not found" };
    }

    await UserService.updateUser(user.id, { name: data.name });

    return { status: "SUCCESS", message: "User information updated" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}

export async function updateUserPasswordAction(
  values: PasswordSchemaType,
): Promise<ServerActionResponse> {
  const { success, data } = PasswordSchema.safeParse(values);

  if (!success) {
    return { status: "ERROR", message: "Invalid fields" };
  }

  try {
    const user = await requireUser();
    const dbUser = await UserService.getUserById(user.id);

    if (!dbUser) {
      return { status: "ERROR", message: "User not found" };
    }

    if (dbUser.password) {
      if (!data.password) {
        return { status: "ERROR", message: "Current password is required" };
      }

      const passwordMatch = await comparePasswords(
        data.password,
        dbUser.password,
      );

      if (!passwordMatch) {
        return { status: "ERROR", message: "Invalid current password" };
      }

      if (data.password === data.newPassword) {
        return {
          status: "ERROR",
          message: "New password must be different from the old password",
        };
      }
    }

    const hashedPassword = await hashPassword(data.newPassword);

    await UserService.updateUser(user.id, { password: hashedPassword });

    return { status: "SUCCESS", message: "Password updated successfully" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}

export async function deleteUserAction(
  email: string,
): Promise<ServerActionResponse> {
  try {
    const user = await requireUser();
    const dbUser = await UserService.getUserById(user.id);

    if (!dbUser) {
      return { status: "ERROR", message: "User not found" };
    }

    if (dbUser.email !== email) {
      return { status: "ERROR", message: "Deletion failed, try again." };
    }

    await UserService.deleteUser(user.id);
    await removeUserSession(await cookies());

    return { status: "SUCCESS", message: "User deleted" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}
