import dbConnect from "@/config/db-connect";
import type { TDateRange, TPeriod } from "@/lib/types/common";
import { getDateFormat } from "@/lib/utils/date";
import TransactionModel from "@/server/models/transaction";

export async function getTotalAmountPerCategory(
  groupId: string,
  date: TDateRange,
) {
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
      $lookup: {
        from: "groups",
        localField: "group_id",
        foreignField: "_id",
        as: "group",
      },
    },
    {
      $unwind: "$group",
    },
    {
      $group: {
        _id: {
          category: "$category",
          type: "$type",
        },
        total_amount: { $sum: "$amount" },
        group_type: { $first: "$group.type" },
      },
    },
    {
      $project: {
        _id: 0,
        category: "$_id.category",
        transaction_type: "$_id.type",
        total_amount: { $round: ["$total_amount", 2] },
        group_type: 1,
      },
    },
    {
      $sort: { total_amount: -1 },
    },
  ]);

  return results;
}

export async function getTransactionsAmountAndCount(
  groupId: string,
  date: TDateRange,
  period: TPeriod,
) {
  await dbConnect();
  const dateFormat = getDateFormat(period);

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
        _id: {
          period: { $dateToString: { format: dateFormat, date: "$date" } },
          type: "$type",
        },
        total_amount: { $sum: "$amount" },
        count: { $sum: 1 },
      },
    },
    {
      $group: {
        _id: "$_id.period",
        total_expenses: {
          $sum: {
            $cond: [{ $eq: ["$_id.type", "expense"] }, "$total_amount", 0],
          },
        },
        total_incomes: {
          $sum: {
            $cond: [{ $eq: ["$_id.type", "income"] }, "$total_amount", 0],
          },
        },
        count_expenses: {
          $sum: {
            $cond: [{ $eq: ["$_id.type", "expense"] }, "$count", 0],
          },
        },
        count_incomes: {
          $sum: {
            $cond: [{ $eq: ["$_id.type", "income"] }, "$count", 0],
          },
        },
      },
    },
    {
      $project: {
        _id: 0,
        balance: {
          $round: [{ $subtract: ["$total_incomes", "$total_expenses"] }, 2],
        },
        expenses: {
          $round: ["$total_expenses", 2],
        },
        incomes: {
          $round: ["$total_incomes", 2],
        },
        counts: {
          expenses: "$count_expenses",
          incomes: "$count_incomes",
        },
        date: "$_id",
      },
    },
    {
      $sort: { date: 1 },
    },
  ]);

  return results;
}

export async function getTransactionsAmountAndCountWeek(
  groupId: string,
  date: TDateRange,
) {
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
      $addFields: {
        year: { $isoWeekYear: "$date" },
        week: { $isoWeek: "$date" },
      },
    },
    {
      $group: {
        _id: {
          period: {
            $concat: [{ $toString: "$year" }, "-W", { $toString: "$week" }],
          },
          type: "$type",
        },
        total_amount: { $sum: "$amount" },
        count: { $sum: 1 },
      },
    },
    {
      $group: {
        _id: "$_id.period",
        total_expenses: {
          $sum: {
            $cond: [{ $eq: ["$_id.type", "expense"] }, "$total_amount", 0],
          },
        },
        total_incomes: {
          $sum: {
            $cond: [{ $eq: ["$_id.type", "income"] }, "$total_amount", 0],
          },
        },
        count_expenses: {
          $sum: {
            $cond: [{ $eq: ["$_id.type", "expense"] }, "$count", 0],
          },
        },
        count_incomes: {
          $sum: {
            $cond: [{ $eq: ["$_id.type", "income"] }, "$count", 0],
          },
        },
      },
    },
    {
      $project: {
        _id: 0,
        balance: {
          $round: [{ $subtract: ["$total_incomes", "$total_expenses"] }, 2],
        },
        expenses: {
          $round: ["$total_expenses", 2],
        },
        incomes: {
          $round: ["$total_incomes", 2],
        },
        counts: {
          expenses: "$count_expenses",
          incomes: "$count_incomes",
        },
        date: "$_id",
      },
    },
    {
      $sort: { date: 1 },
    },
  ]);

  return results;
}

export async function getTransactionsAmountAndCountQuarter(
  groupId: string,
  date: TDateRange,
) {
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
      $addFields: {
        year: { $year: "$date" },
        quarter: { $ceil: { $divide: [{ $month: "$date" }, 3] } },
      },
    },
    {
      $group: {
        _id: {
          period: {
            $concat: [{ $toString: "$year" }, "-Q", { $toString: "$quarter" }],
          },
          type: "$type",
        },
        total_amount: { $sum: "$amount" },
        count: { $sum: 1 },
      },
    },
    {
      $group: {
        _id: "$_id.period",
        total_expenses: {
          $sum: {
            $cond: [{ $eq: ["$_id.type", "expense"] }, "$total_amount", 0],
          },
        },
        total_incomes: {
          $sum: {
            $cond: [{ $eq: ["$_id.type", "income"] }, "$total_amount", 0],
          },
        },
        count_expenses: {
          $sum: {
            $cond: [{ $eq: ["$_id.type", "expense"] }, "$count", 0],
          },
        },
        count_incomes: {
          $sum: {
            $cond: [{ $eq: ["$_id.type", "income"] }, "$count", 0],
          },
        },
      },
    },
    {
      $project: {
        _id: 0,
        balance: {
          $round: [{ $subtract: ["$total_incomes", "$total_expenses"] }, 2],
        },
        expenses: {
          $round: ["$total_expenses", 2],
        },
        incomes: {
          $round: ["$total_incomes", 2],
        },
        counts: {
          expenses: "$count_expenses",
          incomes: "$count_incomes",
        },
        date: "$_id",
      },
    },
    {
      $sort: { date: 1 },
    },
  ]);

  return results;
}

export async function getTransactionsAverage(
  groupId: string,
  date: TDateRange,
  period: TPeriod,
) {
  await dbConnect();
  const dateFormat = getDateFormat(period);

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
        _id: {
          period: { $dateToString: { format: dateFormat, date: "$date" } },
          type: "$type",
        },
        total_amount: { $sum: "$amount" },
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        period: "$_id.period",
        type: "$_id.type",
        count: 1,
        average: { $round: [{ $divide: ["$total_amount", "$count"] }, 2] },
      },
    },
    {
      $sort: { period: 1, type: 1 },
    },
  ]);

  return results;
}

export async function getTransactionsAverageWeek(
  groupId: string,
  date: TDateRange,
) {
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
      $addFields: {
        year: { $isoWeekYear: "$date" },
        week: { $isoWeek: "$date" },
      },
    },
    {
      $group: {
        _id: {
          period: {
            $concat: [{ $toString: "$year" }, "-W", { $toString: "$week" }],
          },
          type: "$type",
        },
        total_amount: { $sum: "$amount" },
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        period: "$_id.period",
        type: "$_id.type",
        count: 1,
        average: { $round: [{ $divide: ["$total_amount", "$count"] }, 2] },
      },
    },
    {
      $sort: { period: 1, type: 1 },
    },
  ]);

  return results;
}

export async function getTransactionsAverageQuarter(
  groupId: string,
  date: TDateRange,
) {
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
      $addFields: {
        year: { $year: "$date" },
        quarter: { $ceil: { $divide: [{ $month: "$date" }, 3] } },
      },
    },
    {
      $group: {
        _id: {
          period: {
            $concat: [{ $toString: "$year" }, "-Q", { $toString: "$quarter" }],
          },
          type: "$type",
        },
        total_amount: { $sum: "$amount" },
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        period: "$_id.period",
        type: "$_id.type",
        count: 1,
        average: { $round: [{ $divide: ["$total_amount", "$count"] }, 2] },
      },
    },
    {
      $sort: { period: 1, type: 1 },
    },
  ]);

  return results;
}

export async function getTransactionsByType(groupId: string, date: TDateRange) {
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
        _id: "$type",
        total_amount: { $sum: "$amount" },
      },
    },
    {
      $project: {
        _id: 0,
        type: "$_id",
        total_amount: { $round: ["$total_amount", 2] },
      },
    },
    {
      $sort: { total_amount: -1 },
    },
  ]);

  return results;
}

export async function getExpensesSplitAnalysis(
  groupId: string,
  date: TDateRange,
) {
  await dbConnect();
  const results = await TransactionModel.aggregate([
    {
      $match: {
        group_id: { $eq: groupId },
        date: { $gte: date.from, $lte: date.to },
        type: "expense",
      },
    },
    {
      $lookup: {
        from: "groups",
        localField: "group_id",
        foreignField: "_id",
        as: "group",
      },
    },
    {
      $unwind: "$group",
    },
    {
      $match: {
        "group.type": "shared",
      },
    },
    {
      $unwind: "$expense_split",
    },
    {
      $group: {
        _id: "$expense_split.user_id",
        total_amount: {
          $sum: {
            $multiply: [
              "$amount",
              { $divide: ["$expense_split.percentage", 100] },
            ],
          },
        },
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "_id",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $unwind: "$user",
    },
    {
      $project: {
        _id: 0,
        user_id: "$_id",
        user_name: "$user.name",
        total_amount: { $round: ["$total_amount", 2] },
      },
    },
    {
      $sort: { total_amount: -1 },
    },
  ]);

  return results;
}

export async function getTransactionsForGroups(
  userId: string,
  date: TDateRange,
  period: TPeriod,
) {
  await dbConnect();
  const dateFormat = getDateFormat(period);

  const results = await TransactionModel.aggregate([
    {
      $match: {
        date: { $gte: date.from, $lte: date.to },
      },
    },
    {
      $lookup: {
        from: "groups",
        localField: "group_id",
        foreignField: "_id",
        as: "group",
      },
    },
    { $unwind: "$group" },
    {
      $match: {
        $or: [{ "group.user_id": userId }, { "group.members.user_id": userId }],
      },
    },
    {
      $addFields: {
        date: { $toDate: "$date" },
      },
    },
    {
      $group: {
        _id: {
          group_id: "$group_id",
          group_name: "$group.name",
          period: { $dateToString: { format: dateFormat, date: "$date" } },
        },
        total_expenses: {
          $sum: {
            $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0],
          },
        },
        total_incomes: {
          $sum: {
            $cond: [{ $eq: ["$type", "income"] }, "$amount", 0],
          },
        },
      },
    },
    {
      $group: {
        _id: "$_id.period",
        groups: {
          $push: {
            group_id: "$_id.group_id",
            group_name: "$_id.group_name",
            expenses: { $round: ["$total_expenses", 2] },
            incomes: { $round: ["$total_incomes", 2] },
            balance: {
              $round: [{ $subtract: ["$total_incomes", "$total_expenses"] }, 2],
            },
          },
        },
      },
    },
    {
      $project: {
        _id: 0,
        period: "$_id",
        groups: 1,
      },
    },
    { $sort: { period: 1 } },
  ]);

  return results;
}

export async function getTransactionsForGroupsWeek(
  userId: string,
  date: TDateRange,
) {
  await dbConnect();
  const results = await TransactionModel.aggregate([
    {
      $match: {
        date: { $gte: date.from, $lte: date.to },
      },
    },
    {
      $lookup: {
        from: "groups",
        localField: "group_id",
        foreignField: "_id",
        as: "group",
      },
    },
    { $unwind: "$group" },
    {
      $match: {
        $or: [{ "group.user_id": userId }, { "group.members.user_id": userId }],
      },
    },
    {
      $addFields: {
        date: { $toDate: "$date" },
      },
    },
    {
      $addFields: {
        year: { $isoWeekYear: "$date" },
        week: { $isoWeek: "$date" },
      },
    },
    {
      $group: {
        _id: {
          year: "$year",
          week: "$week",
          group_id: "$group_id",
          group_name: "$group.name",
        },
        total_expenses: {
          $sum: {
            $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0],
          },
        },
        total_incomes: {
          $sum: {
            $cond: [{ $eq: ["$type", "income"] }, "$amount", 0],
          },
        },
      },
    },
    {
      $group: {
        _id: {
          year: "$_id.year",
          week: "$_id.week",
        },
        groups: {
          $push: {
            group_id: "$_id.group_id",
            group_name: "$_id.group_name",
            expenses: { $round: ["$total_expenses", 2] },
            incomes: { $round: ["$total_incomes", 2] },
            balance: {
              $round: [{ $subtract: ["$total_incomes", "$total_expenses"] }, 2],
            },
          },
        },
      },
    },
    {
      $project: {
        _id: 0,
        period: {
          $concat: [
            { $toString: "$_id.year" },
            "-W",
            {
              $cond: [
                { $lt: ["$_id.week", 10] },
                { $concat: ["0", { $toString: "$_id.week" }] },
                { $toString: "$_id.week" },
              ],
            },
          ],
        },
        groups: 1,
      },
    },
    {
      $sort: { period: 1 },
    },
  ]);

  return results;
}

export async function getTransactionsForGroupsQuarter(
  userId: string,
  date: TDateRange,
) {
  await dbConnect();
  const results = await TransactionModel.aggregate([
    {
      $match: {
        date: { $gte: date.from, $lte: date.to },
      },
    },
    {
      $lookup: {
        from: "groups",
        localField: "group_id",
        foreignField: "_id",
        as: "group",
      },
    },
    { $unwind: "$group" },
    {
      $match: {
        $or: [{ "group.user_id": userId }, { "group.members.user_id": userId }],
      },
    },
    {
      $addFields: {
        date: { $toDate: "$date" },
      },
    },
    {
      $addFields: {
        year: { $year: "$date" },
        quarter: { $ceil: { $divide: [{ $month: "$date" }, 3] } },
      },
    },
    {
      $group: {
        _id: {
          group_id: "$group_id",
          group_name: "$group.name",
          period: {
            $concat: [
              { $toString: { $year: "$date" } },
              "-Q",
              { $toString: { $ceil: { $divide: [{ $month: "$date" }, 3] } } },
            ],
          },
        },
        total_expenses: {
          $sum: {
            $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0],
          },
        },
        total_incomes: {
          $sum: {
            $cond: [{ $eq: ["$type", "income"] }, "$amount", 0],
          },
        },
      },
    },
    {
      $group: {
        _id: "$_id.period",
        groups: {
          $push: {
            group_id: "$_id.group_id",
            group_name: "$_id.group_name",
            expenses: { $round: ["$total_expenses", 2] },
            incomes: { $round: ["$total_incomes", 2] },
            balance: {
              $round: [{ $subtract: ["$total_incomes", "$total_expenses"] }, 2],
            },
          },
        },
      },
    },
    {
      $project: {
        _id: 0,
        period: "$_id",
        groups: 1,
      },
    },
    {
      $sort: { period: 1 },
    },
  ]);

  return results;
}

export async function getTotalsPerUserAndGroup(
  userId: string,
  groupId: string,
  date: TDateRange,
) {
  await dbConnect();
  const results = await TransactionModel.aggregate([
    {
      $match: {
        group_id: { $eq: groupId },
        user_id: { $eq: userId },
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
        balance: {
          $round: [{ $subtract: ["$incomes", "$expenses"] }, 2],
        },
      },
    },
  ]);

  return results;
}
