"use server";

import { sendVerificationTokenEmail } from "@/server/services/mail";
import { UserSchema, UserSchemaType } from "@/lib/schema/user";
import * as UserServices from "@/server/services/user";
import { generateVerificationToken } from "@/server/services/verification-token";
import { TPreferences } from "@/lib/types/user";
import { comparePasswords, hashPassword } from "@/lib/auth/core/crypto-utils";
import { getCurrentUser } from "@/lib/auth/current-user";

export async function updateUserAction(values: UserSchemaType) {
  try {
    const validatedFields = UserSchema.safeParse(values);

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

    if (dbUser.is_oauth) {
      formValues.email = undefined;
      formValues.password = undefined;
      formValues.newPassword = undefined;
    }

    if (formValues.email && formValues.email !== dbUser.email) {
      const existingUser = await UserServices.getUserByEmail(formValues.email);

      if (existingUser && existingUser.id !== dbUser.id) {
        return { error: "Email already in use" };
      }

      const verificationToken = await generateVerificationToken(formValues.email);

      await sendVerificationTokenEmail(verificationToken.email, verificationToken.token);

      return { success: "Confirmation email sent" };
    }

    if (formValues.password && formValues.newPassword && dbUser.password) {
      const passwordMatch = await comparePasswords(formValues.password, dbUser.password);

      if (!passwordMatch) {
        return { error: "Invalid password" };
      }

      const hashedPassword = await hashPassword(formValues.newPassword);

      formValues.password = hashedPassword;
      formValues.newPassword = undefined;
    }

    await UserServices.updateUser(user.id, {
      ...formValues,
    });

    return { success: "User information updated" };
  } catch (error) {
    throw error;
  }
}

export async function updateUserPreferences(preferences: TPreferences) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return { error: "User not found" };
    }

    await UserServices.updateUserPreferences(user.id, preferences);

    return { success: "Preferences updated" };
  } catch (error) {
    throw error;
  }
}
