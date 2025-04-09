import "server-only";

import * as Repository from "../repository/account";

export async function getAccountByUserId(userId: string) {
  return await Repository.getByUserId(userId);
}
