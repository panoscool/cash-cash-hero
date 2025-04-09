import TransactionModel, { ITransaction, ITransactionGrouped } from "@/server/models/transaction";
import { TransactionSchemaType } from "@/lib/schema/transaction";
import { TDateRange, TQuery, TWithUserId } from "@/lib/types/common";
import crypto from "crypto";
import { FilterQuery, Types } from "mongoose";
import {
  ETransactionType,
  TTransactionCategoryTotal,
  TTransactionDailyTotal,
  TTransactionTotalPerType,
  TTransactionUserTotal,
} from "../../lib/types/transaction";
import dbConnect from "@/config/db-connect";

function GET_BY_ID(id: string) {
  return { _id: { $eq: id } };
}

export async function create(
  transaction: TWithUserId<TransactionSchemaType>
): Promise<ITransaction> {
  await dbConnect();
  return await TransactionModel.create({
    _id: crypto.randomUUID(),
    user_id: transaction.user_id,
    group_id: transaction.group_id,
    type: transaction.type,
    date: transaction.date,
    category: transaction.category,
    amount: transaction.amount,
    // currency: transaction.currency,
    description: transaction.description,
    details: transaction.details,
    expense_split: transaction.expense_split,
    created_by: transaction.created_by,
  });
}

export async function updateById(
  id: string,
  transaction: TWithUserId<TransactionSchemaType>
): Promise<ITransaction | null> {
  await dbConnect();
  return await TransactionModel.findOneAndUpdate(
    GET_BY_ID(id),
    {
      group_id: transaction.group_id,
      type: transaction.type,
      date: transaction.date,
      category: transaction.category,
      amount: transaction.amount,
      // currency: transaction.currency,
      description: transaction.description,
      details: transaction.details,
      expense_split: transaction.expense_split,
      updated_by: transaction.updated_by,
    },
    {
      $unset: { expense_split: transaction.type === "income" ? "" : null },
    }
  );
}

export async function removeById(id: string): Promise<ITransaction | null> {
  await dbConnect();
  return await TransactionModel.findOneAndDelete(GET_BY_ID(id));
}

export async function getById(id: string): Promise<ITransaction | null> {
  await dbConnect();
  return await TransactionModel.findOne(GET_BY_ID(id));
}

export async function getAllByUserId(userId: string): Promise<ITransaction[]> {
  await dbConnect();
  const query = { user_id: { $eq: userId } };

  return await TransactionModel.find(query);
}

export async function getAllByGroupId(groupId: string): Promise<ITransaction[]> {
  await dbConnect();
  const query = { group_id: { $eq: groupId } };

  return await TransactionModel.find(query);
}

export async function getGroupedTransactions(
  groupId: string,
  params: TQuery
): Promise<ITransactionGrouped[]> {
  await dbConnect();
  const { member, category, type, from, to } = params;

  const query: FilterQuery<ITransaction> = {
    group_id: { $eq: groupId },
    date: { $gte: from, $lte: to },
  };

  if (member) {
    if (Array.isArray(member)) {
      query.user_id = { $in: member.map((id) => Types.ObjectId.createFromHexString(id)) };
    } else {
      query.user_id = { $eq: Types.ObjectId.createFromHexString(member) };
    }
  }

  if (category) {
    query.category = Array.isArray(category) ? { $in: category } : { $eq: category };
  }

  if (type) {
    query.type = Array.isArray(type) ? { $in: type } : { $eq: type };
  }

  return await TransactionModel.aggregate([
    {
      $match: query,
    },
    {
      $addFields: {
        date: { $toDate: "$date" },
      },
    },
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
        expenses: {
          $sum: { $cond: [{ $eq: ["$type", "expense"] }, { $round: ["$amount", 2] }, 0] },
        },
        incomes: { $sum: { $cond: [{ $eq: ["$type", "income"] }, { $round: ["$amount", 2] }, 0] } },
        transactions: { $push: "$$ROOT" },
      },
    },
    {
      $project: {
        _id: 0,
        date: "$_id",
        expenses: 1,
        incomes: 1,
        balance: { $round: [{ $subtract: ["$incomes", "$expenses"] }, 2] },
        transactions: 1,
      },
    },
    {
      $sort: { date: 1 },
    },
  ]);
}

// Aggregations

export async function getTotalAmountPerDayAndPeriod(
  groupId: string,
  date: TDateRange
): Promise<TTransactionDailyTotal[]> {
  await dbConnect();
  return await TransactionModel.aggregate([
    {
      $match: {
        group_id: { $eq: groupId },
        date: { $gte: date.from, $lte: date.to },
      },
    },
    {
      $addFields: {
        date: { $toDate: "$date" },
      },
    },
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
        expenses: {
          $sum: {
            $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0],
          },
        },
        incomes: {
          $sum: {
            $cond: [{ $eq: ["$type", "income"] }, "$amount", 0],
          },
        },
      },
    },
    {
      $project: {
        _id: 0,
        date: "$_id",
        expenses: { $round: ["$expenses", 2] },
        incomes: { $round: ["$incomes", 2] },
      },
    },
    {
      $sort: { date: 1 },
    },
  ]);
}

export async function getTotalAmountPerCategoryAndPeriod(
  groupId: string,
  type: ETransactionType,
  date: TDateRange
): Promise<TTransactionCategoryTotal[]> {
  await dbConnect();
  return await TransactionModel.aggregate([
    {
      $match: {
        group_id: { $eq: groupId },
        date: { $gte: date.from, $lte: date.to },
        type: { $eq: type },
      },
    },
    {
      $addFields: {
        date: { $toDate: "$date" },
      },
    },
    {
      $group: {
        _id: "$category",
        total: { $sum: { $round: ["$amount", 2] } },
      },
    },
    {
      $project: {
        _id: 0,
        category: "$_id",
        total: 1,
      },
    },
    {
      $sort: { category: 1 },
    },
  ]);
}

export async function getTotalAmountPerTypeAndPeriod(
  groupId: string,
  date: TDateRange
): Promise<TTransactionTotalPerType> {
  await dbConnect();
  const results = await TransactionModel.aggregate([
    {
      $match: {
        group_id: { $eq: groupId },
        date: { $gte: date.from, $lte: date.to },
      },
    },
    {
      $addFields: {
        date: { $toDate: "$date" },
      },
    },
    {
      $group: {
        _id: null,
        expenses: {
          $sum: {
            $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0],
          },
        },
        incomes: {
          $sum: {
            $cond: [{ $eq: ["$type", "income"] }, "$amount", 0],
          },
        },
      },
    },
    {
      $project: {
        _id: 0,
        expenses: { $round: ["$expenses", 2] },
        incomes: { $round: ["$incomes", 2] },
        balance: { $round: [{ $subtract: ["$incomes", "$expenses"] }, 2] },
      },
    },
  ]);

  return results[0] || { expenses: 0, incomes: 0, balance: 0 };
}

export async function getTotalAmountPerUserAndPeriod(
  groupId: string,
  date: TDateRange
): Promise<TTransactionUserTotal[]> {
  await dbConnect();
  return await TransactionModel.aggregate([
    {
      $match: {
        group_id: { $eq: groupId },
        date: { $gte: date.from, $lte: date.to },
      },
    },
    {
      $addFields: {
        date: { $toDate: "$date" },
      },
    },
    {
      $group: {
        _id: "$user_id",
        total: { $sum: { $round: ["$amount", 2] } },
      },
    },
    {
      $project: {
        _id: 0,
        user_id: "$_id",
        total: 1,
      },
    },
  ]);
}
