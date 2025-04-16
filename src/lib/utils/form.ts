import { CategorySchemaType } from "@/lib/schema/category";
import { GroupSchemaType } from "@/lib/schema/group";
import { TransactionSchemaType } from "@/lib/schema/transaction";
import { TCategory } from "@/lib/types/category";
import { TGroup, TMemberExtended } from "@/lib/types/group";
import { TTransaction } from "@/lib/types/transaction";

export const mapGroupToFormValues = (group: TGroup): GroupSchemaType => ({
  name: group.name,
  type: group.type,
  currency: group.currency,
  is_active: group.is_active,
  description: group.description || undefined,
});

export const mapCategoryToFormValues = (category: TCategory): CategorySchemaType => ({
  name: category.name,
  type: category.type,
  icon: category.icon,
});

export const mapTransactionToFormValues = (transaction: TTransaction): TransactionSchemaType => ({
  user_id: transaction.user_id,
  date: transaction.date,
  group_id: transaction.group_id,
  type: transaction.type,
  category: transaction.category,
  amount: `${transaction.amount}`,
  currency: transaction.currency,
  description: transaction.description,
  original_amount: transaction.original_amount ? `${transaction.original_amount}` : undefined,
  original_currency: transaction.original_currency,
});

export const getSplitMembers = (members?: TMemberExtended[] | null): TMemberExtended[] => {
  if (!members) return [];

  return members.filter((member) => member.expense_split_percentage > 0);
};
