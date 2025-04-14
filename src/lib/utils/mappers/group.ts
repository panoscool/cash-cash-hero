import { TGroup, TGroupExtended } from "@/lib/types/group";
import { IGroup } from "@/server/models/group";
import { toString } from "@/lib/utils/object-transform";
import { TUser } from "@/lib/types/user";

export const mapGroupForResponse = (group: IGroup): TGroup => ({
  id: toString(group._id),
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
  created_at: toString(group.created_at),
  updated_at: toString(group.updated_at),
});

export const mapUserDetailsToGroup = (group: TGroup, users: TUser[]): TGroupExtended => {
  const userMap = new Map(users.map((user) => [user.id, user]));

  return {
    ...group,
    members:
      group.members?.map((member) => ({
        ...member,
        name: userMap.get(member.user_id)?.name || "Unknown",
        email: userMap.get(member.user_id)?.email || "",
        picture: userMap.get(member.user_id)?.picture || "",
      })) || null,
  };
};
