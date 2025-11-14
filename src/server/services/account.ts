import "server-only";

import type { ParsedUser } from "@/lib/schema/auth";
import { conflictError } from "@/lib/utils/errors/type-error";
import * as Repository from "../repository/account";
import * as UserService from "./user";

export async function getAccountByUserId(userId: string) {
  return await Repository.getByUserId(userId);
}

export async function linkOrRegisterUserWithProvider(
  provider: string,
  oAuthUser: ParsedUser,
) {
  const { id, email, name, picture } = oAuthUser;

  let isNewUser = false;
  let user: Awaited<
    ReturnType<typeof UserService.getMinimalUserByEmail>
  > | null = null;

  try {
    user = await UserService.getMinimalUserByEmail(email);

    if (!user) {
      // If the user doesn't exist, create a new one and assign it to the user variable
      user = await UserService.createUser({ email, name, picture });
      isNewUser = true;
    }

    // Check if the account already exists and belongs to another user
    const existingAccount = await Repository.getByProviderId(provider, id);

    if (existingAccount && existingAccount.user_id !== user._id) {
      throw conflictError(
        "This account is already linked to a different user.",
      );
    }

    // Update user picture if it is not set
    if (!user.picture) {
      UserService.updateUser(user._id, { picture });
    }

    await Repository.upsert({
      provider,
      provider_account_id: id,
      user_id: user._id,
      picture,
    });

    // non-critical post-setup step
    await UserService.completeUserSetupIfMissing(user._id);

    return user;
  } catch (error) {
    // rollback if user was just created and account creation failed
    if (isNewUser && user) {
      // remove the provider account link
      await Repository.deleteByProviderId(provider, id);
      // delete the user
      await UserService.deleteUserById(user._id);
    }

    throw error;
  }
}
