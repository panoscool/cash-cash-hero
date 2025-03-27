import "server-only";

import * as Repository from "../repository/account";

export async function getAccountByUserId(userId: string) {
  try {
    const account = await Repository.getByUserId(userId);

    return account;
  } catch (error) {
    console.error("getAccountByUserId", error);
  }
}
