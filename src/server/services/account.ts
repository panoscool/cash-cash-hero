import "server-only";

import * as Repository from "../repository/account";
import { conflictError } from "@/lib/utils/errors/type-error";
import { createUser, deleteUserById, getMinimalUserByEmail } from "./user";
import { ParsedUser } from "@/lib/schema/auth";
import { toString } from "@/lib/utils/object-transform";

export async function getAccountByUserId(userId: string) {
  return await Repository.getByUserId(userId);
}

export async function linkOrRegisterUserWithProvider(provider: string, oAuthUser: ParsedUser) {
  const { id, email, name, picture } = oAuthUser;

  let user = await getMinimalUserByEmail(email);
  let isNewUser = false;

  if (!user) {
    const createdUsers = await createUser({ email, name, picture });
    user = createdUsers;
    isNewUser = true;
  }

  try {
    // Check if the account already exists and belongs to another user
    const existingAccount = await Repository.getByProviderId(provider, id);

    if (existingAccount && !existingAccount.user_id.equals(user._id)) {
      throw conflictError("This account is already linked to a different user.");
    }

    await Repository.createOrUpdate({
      provider,
      provider_account_id: id,
      user_id: user._id,
      picture,
    });
    return user;
  } catch (error) {
    // rollback if user was just created and account creation failed
    if (isNewUser) {
      await deleteUserById(toString(user._id));
    }
    throw error;
  }
}
