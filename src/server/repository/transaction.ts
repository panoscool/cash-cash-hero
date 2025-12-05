import dbConnect from '@/config/db-connect';
import { TransactionSchemaType } from '@/lib/schema/transaction';
import { TQuery, TWithUserId } from '@/lib/types/common';
import { FilterPipeline } from '@/lib/types/mongoose';
import { parseNumber } from '@/lib/utils/format-number';
import TransactionModel from '@/server/models/transaction';
import { ClientSession } from 'mongoose';

function GET_BY_ID(id: string) {
  return { _id: { $eq: id } };
}

export async function create(transaction: TWithUserId<TransactionSchemaType>) {
  await dbConnect();

  return await TransactionModel.create({
    user_id: transaction.user_id,
    group_id: transaction.group_id,
    type: transaction.type,
    currency: transaction.currency,
    amount: parseNumber(transaction.amount),
    date: transaction.date,
    category: transaction.category,
    description: transaction.description,
    expense_split: transaction.expense_split,
    original_amount: parseNumber(transaction.original_amount),
    original_currency: transaction.original_currency,
    exchange_rate: transaction.exchange_rate,
    created_by: transaction.created_by,
    updated_by: transaction.updated_by,
  });
}

export async function updateById(id: string, transaction: TWithUserId<TransactionSchemaType>) {
  await dbConnect();
  return await TransactionModel.updateOne(GET_BY_ID(id), {
    $set: transaction,
    ...(transaction.type === 'income' && {
      $unset: { expense_split: '' },
    }),
  });
}

export async function deleteById(id: string) {
  await dbConnect();
  return await TransactionModel.deleteOne(GET_BY_ID(id));
}

export async function deleteAllByUserIdAndGroupId(userId: string, groupId: string) {
  await dbConnect();
  return await TransactionModel.deleteMany({
    user_id: { $eq: userId },
    group_id: { $eq: groupId },
  });
}

export async function getById(id: string) {
  await dbConnect();
  return await TransactionModel.findOne(GET_BY_ID(id));
}

export async function getAllByUserId(userId: string) {
  await dbConnect();
  const query = { user_id: { $eq: userId } };

  return await TransactionModel.find(query);
}

export async function getAllByGroupId(userId: string, groupId: string) {
  await dbConnect();

  return await TransactionModel.find({ user_id: { $eq: userId }, group_id: { $eq: groupId } });
}

export async function updateCategoryInTransactions(
  groupId: string,
  oldName: string,
  newData: { name: string; icon?: string }
) {
  await dbConnect();
  return await TransactionModel.updateMany(
    { group_id: { $eq: groupId }, 'category.name': { $eq: oldName } },
    { $set: { 'category.name': newData.name, 'category.icon': newData.icon } }
  );
}

export async function deleteAllByUserId(userId: string, session: ClientSession) {
  return await TransactionModel.deleteMany({ user_id: { $eq: userId } }, { session });
}

export async function getGroupedTransactions(groupId: string, params: TQuery) {
  await dbConnect();
  const { member, category, type, from, to } = params;

  const query: FilterPipeline = {
    group_id: { $eq: groupId },
    date: { $gte: from, $lte: to },
  };

  if (member) {
    if (Array.isArray(member)) {
      query.user_id = { $in: member };
    } else {
      query.user_id = { $eq: member };
    }
  }

  if (category) {
    query['category.name'] = Array.isArray(category) ? { $in: category } : { $eq: category };
  }

  if (type) {
    query.type = Array.isArray(type) ? { $in: type } : { $eq: type };
  }

  return await TransactionModel.aggregate([
    {
      $match: query,
    },
    {
      $group: {
        _id: '$date', // group by raw stored date string
        expenses: {
          $sum: { $cond: [{ $eq: ['$type', 'expense'] }, { $round: ['$amount', 2] }, 0] },
        },
        incomes: {
          $sum: { $cond: [{ $eq: ['$type', 'income'] }, { $round: ['$amount', 2] }, 0] },
        },
        transactions: { $push: '$$ROOT' },
      },
    },
    {
      $project: {
        _id: 0,
        date: '$_id', // just return the original stored string
        expenses: 1,
        incomes: 1,
        balance: { $round: [{ $subtract: ['$incomes', '$expenses'] }, 2] },
        transactions: 1,
      },
    },
    {
      $sort: { date: -1 },
    },
  ]);
}

export async function getExpensesByGroupIdAndPeriod(
  groupId: string,
  period: string // format: "YYYY-MM"
) {
  await dbConnect();
  return await TransactionModel.find(
    {
      group_id: { $eq: groupId },
      type: { $eq: 'expense' },
      date: { $regex: `^${period}` },
    },
    {
      user_id: 1,
      amount: 1,
      expense_split: 1,
    }
  );
}

// Aggregations

export async function getTotalAmountPerDayAndPeriod(groupId: string, params: TQuery) {
  await dbConnect();
  const { member, category, type, from, to } = params;

  const query: FilterPipeline = {
    group_id: { $eq: groupId },
    date: { $gte: from, $lte: to },
  };

  if (member) {
    if (Array.isArray(member)) {
      query.user_id = { $in: member };
    } else {
      query.user_id = { $eq: member };
    }
  }

  if (category) {
    query['category.name'] = Array.isArray(category) ? { $in: category } : { $eq: category };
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
        date: { $toDate: '$date' },
      },
    },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
        expenses: {
          $sum: {
            $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0],
          },
        },
        incomes: {
          $sum: {
            $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0],
          },
        },
      },
    },
    {
      $project: {
        _id: 0,
        date: '$_id',
        expenses: { $round: ['$expenses', 2] },
        incomes: { $round: ['$incomes', 2] },
      },
    },
    {
      $sort: { date: 1 },
    },
  ]);
}

export async function getTotalAmountPerCategoryAndPeriod(groupId: string, params: TQuery) {
  await dbConnect();
  const { member, category, type, from, to } = params;

  const query: FilterPipeline = {
    group_id: { $eq: groupId },
    date: { $gte: from, $lte: to },
  };

  if (member) {
    if (Array.isArray(member)) {
      query.user_id = { $in: member };
    } else {
      query.user_id = { $eq: member };
    }
  }

  if (category) {
    query['category.name'] = Array.isArray(category) ? { $in: category } : { $eq: category };
  }

  if (type) {
    query.type = Array.isArray(type) ? { $in: type } : { $eq: type };
  }

  return await TransactionModel.aggregate([
    { $match: query },
    { $addFields: { date: { $toDate: '$date' } } },
    {
      $facet: {
        expenses: [
          { $match: { type: 'expense' } },
          {
            $group: {
              _id: '$category',
              total: { $sum: { $round: ['$amount', 2] } },
            },
          },
          {
            $project: {
              _id: 0,
              category: '$_id',
              total: 1,
              type: { $literal: 'expense' },
            },
          },
        ],
        incomes: [
          { $match: { type: 'income' } },
          {
            $group: {
              _id: '$category',
              total: { $sum: { $round: ['$amount', 2] } },
            },
          },
          {
            $project: {
              _id: 0,
              category: '$_id',
              total: 1,
              type: { $literal: 'income' },
            },
          },
        ],
      },
    },
    {
      $project: {
        data: { $concatArrays: ['$expenses', '$incomes'] },
      },
    },
    { $unwind: '$data' },
    {
      $replaceRoot: { newRoot: '$data' },
    },
  ]);
}

export async function getTotalAmountPerTypeAndPeriod(groupId: string, params: TQuery) {
  await dbConnect();
  const { member, category, type, from, to } = params;

  const query: FilterPipeline = {
    group_id: { $eq: groupId },
    date: { $gte: from, $lte: to },
  };

  if (member) {
    if (Array.isArray(member)) {
      query.user_id = { $in: member };
    } else {
      query.user_id = { $eq: member };
    }
  }

  if (category) {
    query['category.name'] = Array.isArray(category) ? { $in: category } : { $eq: category };
  }

  if (type) {
    query.type = Array.isArray(type) ? { $in: type } : { $eq: type };
  }

  return await TransactionModel.aggregate([
    {
      $match: query,
    },
    {
      $addFields: { date: { $toDate: '$date' } },
    },
    {
      $group: {
        _id: null,
        expenses: {
          $sum: {
            $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0],
          },
        },
        incomes: {
          $sum: {
            $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0],
          },
        },
      },
    },
    {
      $project: {
        _id: 0,
        expenses: { $round: ['$expenses', 2] },
        incomes: { $round: ['$incomes', 2] },
        balance: { $round: [{ $subtract: ['$incomes', '$expenses'] }, 2] },
      },
    },
  ]);
}

export async function getTotalAmountPerUserAndPeriod(groupId: string, params: TQuery) {
  await dbConnect();
  const { member, category, type, from, to } = params;

  const query: FilterPipeline = {
    group_id: { $eq: groupId },
    date: { $gte: from, $lte: to },
  };

  if (member) {
    if (Array.isArray(member)) {
      query.user_id = { $in: member };
    } else {
      query.user_id = { $eq: member };
    }
  }

  if (category) {
    query['category.name'] = Array.isArray(category) ? { $in: category } : { $eq: category };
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
        date: { $toDate: '$date' },
      },
    },
    {
      $group: {
        _id: '$user_id',
        total: { $sum: { $round: ['$amount', 2] } },
      },
    },
    {
      $project: {
        _id: 0,
        user_id: '$_id',
        total: 1,
      },
    },
  ]);
}
