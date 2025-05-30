import { GroupSchemaType } from "@/lib/schema/group";
import { TGroup, TGroupExtended, TMember, TMemberExtended } from "@/lib/types/group";
import { TUser } from "@/lib/types/user";
import { IGroup } from "@/server/models/group";

export const mapGroupToFormValues = (group: TGroup): GroupSchemaType => ({
  name: group.name,
  type: group.type,
  currency: group.currency,
  active: group.active,
  features: group.features,
  description: group.description || undefined,
});

export const mapGroupForResponse = (group: IGroup): TGroup => ({
  id: group._id,
  user_id: group.user_id,
  name: group.name,
  type: group.type,
  currency: group.currency,
  active: group.active,
  features: group.features,
  description: group.description,
  members:
    group.members?.map((member) => ({
      user_id: member.user_id,
      expense_split_percentage: member.expense_split_percentage,
    })) || null,
  created_at: group.created_at.toISOString(),
  updated_at: group.updated_at?.toISOString(),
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

export function isGroupExtended(group: TGroup | TGroupExtended | null): group is TGroupExtended {
  return Array.isArray(group?.members) && group.members.length > 0;
}

export function isMemberExtended(member?: TMember): member is TMemberExtended {
  return typeof member === "object" && member !== null && "name" in member;
}

export function areMembersExtended(members: TMember[]): members is TMemberExtended[] {
  return members.length > 0 && members.every(isMemberExtended);
}

export function getSplitMembers(members?: TMemberExtended[] | null): TMemberExtended[] {
  if (!members) return [];
  return members.filter((member) => Number(member.expense_split_percentage) > 0);
}

export function hasSplits(members?: TMember[] | TMemberExtended[] | null): boolean {
  if (!Array.isArray(members)) return false;

  return members.filter((member) => Number(member.expense_split_percentage) > 0).length > 1;
}
