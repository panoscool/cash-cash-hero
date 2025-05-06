import dbConnect from "@/config/db-connect";
import { ParsedUser, RegisterSchemaType } from "@/lib/schema/auth";
import { PasswordSchemaType, UserSchemaType } from "@/lib/schema/user";
import UserModel from "@/server/models/user";
import * as AccountRepository from "@/server/repository/account";
import * as CategoryRepository from "@/server/repository/category";
import * as GroupRepository from "@/server/repository/group";
import * as SettlementRepository from "@/server/repository/settlement";
import * as TransactionRepository from "@/server/repository/transaction";
import * as CloudinaryService from "@/server/services/cloudinary";
import mongoose from "mongoose";

function GET_BY_ID(id: string) {
  return { _id: { $eq: id } };
}

export async function create(user: Partial<ParsedUser> | RegisterSchemaType) {
  await dbConnect();
  return await UserModel.create(user);
}

export async function updateById(id: string, user: UserSchemaType | Partial<PasswordSchemaType>) {
  await dbConnect();
  return await UserModel.updateOne(GET_BY_ID(id), { $set: user });
}

export async function getById(id: string) {
  await dbConnect();
  return await UserModel.findOne(GET_BY_ID(id));
}

export async function getByEmail(email: string) {
  await dbConnect();
  return await UserModel.findOne({ email: { $eq: email } });
}

export async function getAllByIds(userIds: string[]) {
  await dbConnect();
  return await UserModel.find({ _id: { $in: userIds } });
}

export async function getAllByEmails(emails: string[]) {
  await dbConnect();
  return await UserModel.find({ email: { $in: emails } });
}

export async function getMinimalUserByEmail(email: string) {
  await dbConnect();
  return await UserModel.findOne({ email: { $eq: email } }, { _id: 1, role: 1, email: 1 });
}

export async function completeUserSetup(userId: string): Promise<void> {
  await dbConnect();
  await UserModel.updateOne(GET_BY_ID(userId), { setup_complete: true });
}

export async function deleteById(id: string) {
  await dbConnect();
  return await UserModel.deleteOne(GET_BY_ID(id));
}

export async function deleteUserById(userId: string) {
  await dbConnect();

  const session = await mongoose.startSession();
  session.startTransaction();
  let transactionSuccess = false;

  try {
    const groups = await GroupRepository.getAllByUserId(userId);
    const groupIds = groups.map((group) => group.id);

    await SettlementRepository.deleteAllByGroupId(groupIds);
    await TransactionRepository.deleteAllByUserId(userId, session);
    await GroupRepository.deleteAllByUserId(userId, session);
    await CategoryRepository.deleteAllByUserId(userId, session);
    await AccountRepository.deleteAllByUserId(userId, session);
    await UserModel.deleteOne(GET_BY_ID(userId), { session });

    await session.commitTransaction();
    transactionSuccess = true;
  } catch (error) {
    await session.abortTransaction();
    console.error("❌ User deletion failed:", error);
    return { success: false, error };
  } finally {
    session.endSession();
  }

  // External service cleanup after DB transaction
  if (transactionSuccess) {
    try {
      await CloudinaryService.deleteImage(userId);
    } catch (err) {
      console.error("⚠️ Cloudinary cleanup failed.", err);
    }
  }

  return { success: true };
}
