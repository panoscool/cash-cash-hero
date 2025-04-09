import { TCategory } from "@/lib/types/category";
import { TMemberExtended } from "@/lib/types/group";
import { TSplitResult, TTransaction } from "@/lib/types/transaction";
import { TUser } from "@/lib/types/user";
import { ITransaction } from "@/server/models/transaction";
import { toString } from "@/lib/utils/object-transform";

export const mapTransactionForResponse = (transaction: ITransaction): TTransaction => ({
  id: transaction._id,
  user_id: toString(transaction.user_id),
  group_id: transaction.group_id,
  type: transaction.type,
  category: transaction.category,
  date: transaction.date,
  amount: transaction.amount,
  details: transaction.details,
  description: transaction.description,
  expense_split:
    transaction.expense_split?.map((split) => ({
      user_id: toString(split.user_id),
      percentage: split.percentage,
    })) || null,
  created_by: toString(transaction.created_by),
  updated_by: transaction.updated_by ? toString(transaction.updated_by) : transaction.updated_by,
  created_at: toString(transaction.created_at),
  updated_at: toString(transaction.updated_at),
});

export const mapCategoryIconToTransaction = (
  transactions: TTransaction[],
  categories: TCategory[]
) => {
  const categoryIcons = new Map(categories.map((category) => [category.name, category.icon]));

  return transactions.map((transaction) => {
    return {
      ...transaction,
      icon: categoryIcons.get(transaction.category) || "🔍",
    };
  });
};

export const mapUserNameToTransaction = (
  transactions: { user_id: string; total: number }[],
  users: TUser[]
) => {
  const userNames = new Map(users.map((user) => [user.id, user.name]));

  return transactions.map((transaction) => {
    return {
      ...transaction,
      name: userNames.get(transaction.user_id) || "Unknown",
    };
  });
};

export const mapUserNameToSplits = (members: TMemberExtended[], splits: TSplitResult) => {
  const userMap = new Map(members.map((member) => [member.user_id, member]));

  return Object.entries(splits).map(([user_id, amount]) => ({
    user_id,
    name: userMap.get(user_id)?.name || "Unknown",
    email: userMap.get(user_id)?.email || "",
    picture: userMap.get(user_id)?.picture || "",
    amount,
  }));
};
