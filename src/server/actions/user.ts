"use server";

import { comparePasswords, hashPassword } from "@/lib/auth/core/crypto-utils";
import { requireUser } from "@/lib/data/require-user";
import { PasswordSchema, PasswordSchemaType, UserSchema, UserSchemaType } from "@/lib/schema/user";
import { ServerActionResponse } from "@/lib/types/common";
import { handleError } from "@/lib/utils/errors/handle-error";
import * as UserServices from "@/server/services/user";

export async function updateUserNameAction(values: UserSchemaType): Promise<ServerActionResponse> {
  const { success, data } = UserSchema.safeParse(values);

  if (!success) {
    return { status: "ERROR", message: "Invalid fields" };
  }

  try {
    const user = await requireUser();
    const dbUser = await UserServices.getUserById(user.id);

    if (!dbUser) {
      return { status: "ERROR", message: "User not found" };
    }

    await UserServices.updateUser(user.id, { name: data.name });

    return { status: "SUCCESS", message: "User information updated" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}

export async function updateUserPasswordAction(
  values: PasswordSchemaType
): Promise<ServerActionResponse> {
  const { success, data } = PasswordSchema.safeParse(values);

  if (!success) {
    return { status: "ERROR", message: "Invalid fields" };
  }

  try {
    const user = await requireUser();
    const dbUser = await UserServices.getUserById(user.id);

    if (!dbUser) {
      return { status: "ERROR", message: "User not found" };
    }

    if (!(data.password && data.newPassword && dbUser.password)) {
      return { status: "ERROR", message: "Invalid fields" };
    }

    const passwordMatch = await comparePasswords(data.password, dbUser.password);

    if (!passwordMatch) {
      return { status: "ERROR", message: "Invalid password" };
    }

    const hashedPassword = await hashPassword(data.newPassword);

    await UserServices.updateUser(user.id, { password: hashedPassword });

    return { status: "SUCCESS", message: "User information updated" };
  } catch (err) {
    const { message } = handleError(err);
    return { status: "ERROR", message };
  }
}
