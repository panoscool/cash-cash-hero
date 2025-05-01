import { GroupMemberSchemaType } from "@/lib/schema/group";

type ValidationResult = {
  isValid: boolean;
  difference: number;
};

export const validateTotalPercentage = (members: GroupMemberSchemaType[]): ValidationResult => {
  const totalPercentage = members.reduce(
    (acc, member) => acc + (Number(member.expense_split_percentage) || 0),
    0
  );

  const difference = totalPercentage - 100;

  return {
    isValid: difference === 0,
    difference: +Math.abs(difference).toFixed(2),
  };
};
