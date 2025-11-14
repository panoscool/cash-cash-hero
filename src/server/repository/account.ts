import type { ClientSession } from "mongoose";
import dbConnect from "@/config/db-connect";
import AccountModel, { type IAccount } from "@/server/models/account";

export async function upsert(accountData: Partial<IAccount>) {
  const { provider, provider_account_id, user_id, picture } = accountData;

  await dbConnect();
  return await AccountModel.updateOne(
    {
      provider: { $eq: provider },
      provider_account_id: { $eq: provider_account_id },
    },
    {
      $set: {
        provider,
        provider_account_id,
        user_id,
        picture,
      },
    },
    { upsert: true },
  );
}

export async function getByProviderId(
  provider: string,
  providerAccountId: string,
) {
  await dbConnect();
  return await AccountModel.findOne({
    provider: { $eq: provider },
    provider_account_id: { $eq: providerAccountId },
  });
}

export async function getByUserId(id: string) {
  await dbConnect();
  return await AccountModel.findOne({ user_id: { $eq: id } });
}

export async function deleteByProviderId(
  provider: string,
  providerAccountId: string,
) {
  await dbConnect();
  return await AccountModel.deleteOne({
    provider: { $eq: provider },
    provider_account_id: { $eq: providerAccountId },
  });
}

export async function deleteAllByUserId(
  userId: string,
  session: ClientSession,
) {
  await dbConnect();
  return await AccountModel.deleteMany(
    { user_id: { $eq: userId } },
    { session },
  );
}
