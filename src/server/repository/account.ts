import dbConnect from "@/config/db-connect";
import AccountModel, { IAccount } from "@/server/models/account";

export async function update({ provider, provider_account_id, user_id, picture }: IAccount) {
  await dbConnect();
  return await AccountModel.updateOne(
    { provider, provider_account_id, user_id },
    { provider, provider_account_id, user_id, picture },
    { upsert: true }
  );
}

export async function getByUserId(id: string) {
  await dbConnect();
  return await AccountModel.findOne({ user_id: { $eq: id } });
}
