import AccountModel from "@/server/models/account";

export async function getByUserId(id: string) {
  return await AccountModel.findOne({ userId: { $eq: id } });
}
