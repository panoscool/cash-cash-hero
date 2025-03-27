import { ICategory } from "@/server/models/category";
import { IGroup } from "@/server/models/group";
import { ITransaction } from "@/server/models/transaction";
import { IUser } from "@/server/models/user";
import { TCategory } from "@/lib/types/category";
import { TGroup, TGroupExtended, TMemberExtended } from "@/lib/types/group";
import { TSplitResult, TTransaction } from "@/lib/types/transaction";
import { TUser } from "@/lib/types/user";

const toString = (data: unknown): string => (data as string).toString();
const toISOString = (date: Date): string => date.toISOString();

export const mapUserForResponse = (user: IUser): TUser => ({
  id: toString(user._id),
  name: user.name,
  email: user.email,
  image: user.image,
  is_oauth: user.is_oauth,
  preferences: user.preferences,
});

export const mapGroupForResponse = (group: IGroup): TGroup => ({
  id: group._id,
  user_id: toString(group.user_id),
  name: group.name,
  type: group.type,
  currency: group.currency,
  is_active: group.is_active,
  description: group.description,
  members:
    group.members?.map((member) => ({
      user_id: toString(member.user_id),
      expense_split_percentage: member.expense_split_percentage,
    })) || null,
  created_at: toISOString(group.created_at),
  updated_at: toISOString(group.updated_at),
});

export const mapCategoryForResponse = (category: ICategory): TCategory => ({
  id: category._id,
  user_id: toString(category.user_id),
  name: category.name,
  type: category.type,
  icon: category.icon,
  created_at: toISOString(category.created_at),
  updated_at: toISOString(category.updated_at),
});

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
  created_at: toISOString(transaction.created_at),
  updated_at: toISOString(transaction.updated_at),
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

export const mapUserDetailsToGroup = (group: TGroup, users: TUser[]): TGroupExtended => {
  const userMap = new Map(users.map((user) => [user.id, user]));

  return {
    ...group,
    members:
      group.members?.map((member) => ({
        ...member,
        name: userMap.get(member.user_id)?.name || "Unknown",
        email: userMap.get(member.user_id)?.email || "",
        image: userMap.get(member.user_id)?.image || "",
      })) || null,
  };
};

export const mapUserNameToSplits = (members: TMemberExtended[], splits: TSplitResult) => {
  const userMap = new Map(members.map((member) => [member.user_id, member]));

  return Object.entries(splits).map(([user_id, amount]) => ({
    user_id,
    name: userMap.get(user_id)?.name || "Unknown",
    email: userMap.get(user_id)?.email || "",
    image: userMap.get(user_id)?.image || "",
    amount,
  }));
};
