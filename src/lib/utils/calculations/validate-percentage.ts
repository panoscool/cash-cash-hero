import type { GroupMemberSchemaType } from "@/lib/schema/group";

type ValidationResult = {
  isValid: boolean;
  difference: number;
};

export const validateTotalPercentage = (
  members: GroupMemberSchemaType[],
  tolerance = 0.01,
): ValidationResult => {
  const totalPercentage = members.reduce(
    (acc, { expense_split_percentage }) =>
      acc + (Number(expense_split_percentage) || 0),
    0,
  );

  const difference = totalPercentage - 100;
  const absDiff = +Math.abs(difference).toFixed(2);

  return {
    isValid: Math.abs(difference) <= tolerance,
    difference: absDiff,
  };
};
